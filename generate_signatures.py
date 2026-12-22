#!/usr/bin/env python3
"""
generate_signatures.py  (filename kept: package.json scripts and docs
reference it; the contents are checksums, not signatures)

Regenerates the SHA-256 *checksum* files:
  - data_sigs/SHA256SUMS.txt   (canonical copy)
  - metadata/SHA256SUMS.txt    (identical copy; verify_data.py fails if
                                the two diverge)
  - data_sigs/data_manifest.json (only when the extracted Finnegans Wake
                                tree is present under data/; otherwise
                                left untouched rather than truncated)

These are plain SHA-256 checksums. They are NOT cryptographic
signatures: a matching checksum shows a file is byte-identical to the
pinned edition, and proves nothing about who produced it.

Regenerating must never bless a download that differs from the committed
pins below: if a canonical EPUB is present locally and its checksum does
not match the pin, this script refuses to run.
"""

import hashlib
import json
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent
DATA_DIR = REPO_ROOT / "data"
SIGS_DIR = REPO_ROOT / "data_sigs"
OUTPUT_CHECKSUMS = SIGS_DIR / "SHA256SUMS.txt"
METADATA_CHECKSUMS = REPO_ROOT / "metadata" / "SHA256SUMS.txt"
OUTPUT_MANIFEST = SIGS_DIR / "data_manifest.json"

# Committed canonical EPUB checksum pins (also in metadata/*.json and
# packages/core/src/works.ts; verify_data.py cross-checks them).
# Inferno pin is the Project Gutenberg #1001 EPUB *without* images
# (pg1001.epub); the with-images variant is a different file.
EXPECTED_EPUB_SHA256 = {
    "finneganswake00joycuoft.epub":
        "93f80a2bd54e7c804b7cd0e88553315e3ebdba449a8a08dc83cd3a8c0e00e773",
    "ulysses00joyc_1.epub":
        "06872aca1d98b412c284c3c8b22afdb09757ec9c702523e3ee75941de5d2010e",
    "neuromancer.epub":
        "d9126751d244b5299f683f527904eeb3883a3fb1e66eab4a3ee524bdbe98944f",
    "pg1001.epub":
        "156b6cde8c5289203e0acd1529def8570ed56a7e054dae6d6d676004bd9adaac",
}


def sha256_file(filepath: Path) -> str:
    h = hashlib.sha256()
    with open(filepath, "rb") as f:
        while chunk := f.read(65536):
            h.update(chunk)
    return h.hexdigest()


def main():
    # Refuse to regenerate over a present-but-unverified download.
    for name, expected in EXPECTED_EPUB_SHA256.items():
        epub = DATA_DIR / name
        if epub.exists() and sha256_file(epub) != expected:
            raise SystemExit(
                f"ERROR: {epub} does not match the committed expected "
                f"SHA-256 checksum ({expected}); refusing to regenerate "
                "checksums over an unverified download."
            )

    SIGS_DIR.mkdir(parents=True, exist_ok=True)

    # SHA256SUMS is deterministic: the committed EPUB pins plus the live
    # checksum of data/Makefile (the one tracked file under data/).
    # It therefore covers all four works whether or not every EPUB is
    # downloaded locally; verify_data.py reports missing files as
    # not-verified instead of silently dropping their entries.
    entries = {f"data/{name}": digest for name, digest in EXPECTED_EPUB_SHA256.items()}
    makefile = DATA_DIR / "Makefile"
    if makefile.exists():
        entries["data/Makefile"] = sha256_file(makefile)

    checksum_text = "".join(
        f"{entries[path]}  {path}\n" for path in sorted(entries)
    )
    OUTPUT_CHECKSUMS.write_text(checksum_text, encoding="utf-8")
    METADATA_CHECKSUMS.write_text(checksum_text, encoding="utf-8")
    print(
        f"Wrote {len(entries)} SHA-256 checksums to "
        f"{OUTPUT_CHECKSUMS} and {METADATA_CHECKSUMS} (identical copies)."
    )

    # Manifest: hashes of the extracted Finnegans Wake tree under data/
    # (EPUB/, META-INF/, mimetype) plus Makefile and the EPUB itself.
    # Only regenerate when that extracted tree is actually present;
    # otherwise keep the committed manifest instead of replacing 1000+
    # entries with whatever happens to be on this disk.
    extracted_present = (DATA_DIR / "EPUB").is_dir() and (DATA_DIR / "mimetype").exists()
    if not extracted_present:
        print(
            "Extracted Finnegans Wake tree (data/EPUB/, data/mimetype) "
            f"not present; leaving {OUTPUT_MANIFEST} untouched."
        )
        return

    def in_manifest(p: Path) -> bool:
        if not p.is_file() or p.name.startswith("."):
            return False
        if p.name == "local_page_index.json":
            return False
        # Only the FW extraction belongs in this manifest; other works'
        # EPUBs are covered by the SHA256SUMS pins above.
        if p.parent == DATA_DIR and p.name in EXPECTED_EPUB_SHA256:
            return p.name == "finneganswake00joycuoft.epub"
        return True

    manifest_files = sorted(
        [p for p in DATA_DIR.rglob("*") if in_manifest(p)],
        key=lambda p: str(p.relative_to(DATA_DIR)),
    )
    manifest_entries = [
        {
            "path": str(p.relative_to(DATA_DIR)),
            "sha256": sha256_file(p),
            "size_bytes": p.stat().st_size,
        }
        for p in manifest_files
    ]
    OUTPUT_MANIFEST.write_text(
        json.dumps(
            {
                "total_files": len(manifest_entries),
                "generated_from": "data/",
                "checksum_note": (
                    "Plain SHA-256 checksums, not signatures: a match shows "
                    "byte-identity with the pinned edition, not provenance."
                ),
                "canonical_epub_sha256": EXPECTED_EPUB_SHA256,
                "files": manifest_entries,
            },
            indent=2,
        )
        + "\n",
        encoding="utf-8",
    )
    print(f"Wrote {OUTPUT_MANIFEST} with {len(manifest_entries)} checksums.")


if __name__ == "__main__":
    main()
