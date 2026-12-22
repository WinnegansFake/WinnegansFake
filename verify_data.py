#!/usr/bin/env python3
"""
verify_data.py

Verifies local data/ files against the committed SHA-256 *checksums*
(plain checksums, not signatures: a match shows byte-identity with the
pinned edition, not provenance):

  1. data_sigs/SHA256SUMS.txt and metadata/SHA256SUMS.txt must agree
     entry-for-entry (they are two copies of the same list; divergence
     is an error, previously they silently disagreed).
  2. Every SHA256SUMS entry present on disk must hash to its pin.
     Entries cover all four works (Finnegans Wake, Ulysses,
     Neuromancer, Inferno pg1001.epub) plus data/Makefile.
  3. data_sigs/data_manifest.json (1047-entry extracted Finnegans Wake
     tree) is actually verified: internal consistency, agreement with
     SHA256SUMS/metadata pins where they overlap, and the checksum of
     every manifest file present on disk. Previously this file was
     never read by any verifier.
  4. metadata/*.json checksum pins must agree with SHA256SUMS.

Missing files are NOT verified and fail the run by default (exit 1),
because the EPUBs/extracted tree are gitignored local downloads.
Pass --allow-missing for a partial check that verifies everything
present and loudly reports what was not verified.
"""

import argparse
import hashlib
import json
import re
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent
CHECKSUMS_FILE = REPO_ROOT / "data_sigs" / "SHA256SUMS.txt"
METADATA_CHECKSUMS_FILE = REPO_ROOT / "metadata" / "SHA256SUMS.txt"
MANIFEST_FILE = REPO_ROOT / "data_sigs" / "data_manifest.json"
DATA_DIR = REPO_ROOT / "data"

SHA256_RE = re.compile(r"^[0-9a-f]{64}$")


def sha256_file(filepath: Path) -> str:
    h = hashlib.sha256()
    with open(filepath, "rb") as f:
        while chunk := f.read(65536):
            h.update(chunk)
    return h.hexdigest()


def parse_sums(path: Path, errors: list) -> dict:
    entries = {}
    if not path.exists():
        errors.append(f"checksums file not found: {path}")
        return entries
    for lineno, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip():
            continue
        parts = line.split("  ", 1)
        if len(parts) != 2 or not SHA256_RE.match(parts[0].strip()):
            errors.append(f"{path}:{lineno}: malformed checksum line: {line!r}")
            continue
        digest, rel_path = parts[0].strip(), parts[1].strip()
        if rel_path in entries:
            errors.append(f"{path}:{lineno}: duplicate entry for {rel_path}")
        entries[rel_path] = digest
    return entries


def metadata_pins(errors: list) -> dict:
    """Canonical EPUB pins recorded in metadata/*.json, keyed by data/ path."""
    pins = {}
    sources = [
        ("metadata/finnegans-wake.json", "data/finneganswake00joycuoft.epub",
         lambda d: d.get("checksums", {}).get("sha256")),
        ("metadata/ulysses.json", "data/ulysses00joyc_1.epub",
         lambda d: d.get("checksums", {}).get("sha256")),
        ("metadata/inferno.json", "data/pg1001.epub",
         lambda d: d.get("epub", {}).get("checksums", {}).get("sha256")),
        ("metadata/neuromancer.json", "data/neuromancer.epub",
         lambda d: d.get("epub", {}).get("sha256") or d.get("checksums", {}).get("sha256")
         or d.get("sha256")),
    ]
    for rel, data_path, getter in sources:
        path = REPO_ROOT / rel
        if not path.exists():
            errors.append(f"metadata file not found: {rel}")
            continue
        try:
            digest = getter(json.loads(path.read_text(encoding="utf-8")))
        except Exception as e:  # noqa: BLE001 - report, don't crash
            errors.append(f"{rel}: could not read checksum pin: {e}")
            continue
        if digest:
            pins[data_path] = (rel, digest)
    return pins


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--allow-missing",
        action="store_true",
        help="verify everything present and report missing files as "
             "not-verified instead of failing",
    )
    args = parser.parse_args()

    errors = []
    mismatches = []
    missing = []
    verified = 0

    # 1. The two SHA256SUMS copies must agree.
    sums = parse_sums(CHECKSUMS_FILE, errors)
    metadata_sums = parse_sums(METADATA_CHECKSUMS_FILE, errors)
    if sums != metadata_sums:
        only_a = sorted(set(sums) - set(metadata_sums))
        only_b = sorted(set(metadata_sums) - set(sums))
        differing = sorted(
            p for p in set(sums) & set(metadata_sums) if sums[p] != metadata_sums[p]
        )
        errors.append(
            "data_sigs/SHA256SUMS.txt and metadata/SHA256SUMS.txt diverge "
            f"(only in data_sigs: {only_a}; only in metadata: {only_b}; "
            f"differing checksums: {differing}). Regenerate with "
            "generate_signatures.py."
        )

    # 2. metadata/*.json pins must agree with SHA256SUMS.
    for data_path, (rel, digest) in metadata_pins(errors).items():
        if sums.get(data_path) != digest:
            errors.append(
                f"{rel} pin for {data_path} ({digest[:12]}…) disagrees with "
                f"SHA256SUMS ({str(sums.get(data_path))[:12]}…)"
            )

    # 3. Verify SHA256SUMS entries present on disk.
    print(f"Verifying {len(sums)} SHA256SUMS entries (all works)...")
    for rel_path, expected in sorted(sums.items()):
        full_path = REPO_ROOT / rel_path
        if not full_path.exists():
            missing.append(rel_path)
            continue
        actual = sha256_file(full_path)
        if actual != expected:
            mismatches.append((rel_path, expected, actual))
        else:
            verified += 1

    # 4. Verify the manifest: consistency, overlap agreement, and the
    #    checksum of every listed file present on disk.
    if not MANIFEST_FILE.exists():
        errors.append(f"manifest not found: {MANIFEST_FILE}")
        manifest_files = []
    else:
        try:
            manifest = json.loads(MANIFEST_FILE.read_text(encoding="utf-8"))
        except Exception as e:  # noqa: BLE001
            errors.append(f"{MANIFEST_FILE}: invalid JSON: {e}")
            manifest = {}
        manifest_files = manifest.get("files", [])
        if manifest.get("total_files") != len(manifest_files):
            errors.append(
                f"manifest total_files={manifest.get('total_files')} but "
                f"{len(manifest_files)} file entries present"
            )
        seen = set()
        for entry in manifest_files:
            path = entry.get("path", "")
            if path in seen:
                errors.append(f"manifest: duplicate entry for {path}")
            seen.add(path)
            if not SHA256_RE.match(str(entry.get("sha256", ""))):
                errors.append(f"manifest: malformed sha256 for {path}")
            # Overlap with SHA256SUMS (data/Makefile, FW epub) must agree.
            sums_key = f"data/{path}"
            if sums_key in sums and sums[sums_key] != entry.get("sha256"):
                errors.append(
                    f"manifest entry {path} ({str(entry.get('sha256'))[:12]}…) "
                    f"disagrees with SHA256SUMS ({sums[sums_key][:12]}…); "
                    "manifest is stale, regenerate it with the extracted "
                    "tree present"
                )
        for name, digest in (manifest.get("canonical_epub_sha256") or {}).items():
            if sums.get(f"data/{name}") != digest:
                errors.append(
                    f"manifest canonical_epub_sha256[{name}] disagrees with SHA256SUMS"
                )
        print(f"Verifying {len(manifest_files)} manifest entries...")
        manifest_missing = 0
        for entry in manifest_files:
            full_path = DATA_DIR / entry.get("path", "")
            if not full_path.exists():
                manifest_missing += 1
                continue
            if full_path.stat().st_size != entry.get("size_bytes"):
                mismatches.append(
                    (f"data/{entry['path']} (size)", str(entry.get("size_bytes")),
                     str(full_path.stat().st_size))
                )
                continue
            actual = sha256_file(full_path)
            if actual != entry.get("sha256"):
                mismatches.append((f"data/{entry['path']}", entry["sha256"], actual))
            else:
                verified += 1
        if manifest_missing:
            missing.append(
                f"{manifest_missing} manifest file(s) under data/ "
                "(extracted Finnegans Wake tree not present)"
            )

    if errors:
        print(f"\n❌ {len(errors)} consistency error(s):")
        for e in errors:
            print(f"   - {e}")
    if mismatches:
        print(f"\n❌ {len(mismatches)} checksum mismatch(es):")
        for p, exp, act in mismatches[:20]:
            print(f"   - {p}: expected {exp[:12]}..., got {act[:12]}...")
        if len(mismatches) > 20:
            print(f"   ... and {len(mismatches) - 20} more.")
    if missing:
        print(f"\n⚠️  Not verified (missing locally): {len(missing)} item(s):")
        for m in missing:
            print(f"   - {m}")

    failed = bool(errors or mismatches) or (bool(missing) and not args.allow_missing)
    if failed:
        if missing and not args.allow_missing and not errors and not mismatches:
            print(
                "\n❌ Verification incomplete: download the missing EPUBs / "
                "extract the Wake tree, or rerun with --allow-missing for a "
                "partial check."
            )
        sys.exit(1)
    if missing:
        print(
            f"\n⚠️  PARTIAL: {verified} file(s) verified against their "
            "SHA-256 checksums; the items above were NOT verified."
        )
    else:
        print(
            f"\n✅ All {verified} files verified against their SHA-256 "
            "checksums (checksums, not signatures)."
        )
    sys.exit(0)


if __name__ == "__main__":
    main()
