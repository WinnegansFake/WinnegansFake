.PHONY: all

# Expected SHA-256 of the archive.org EPUBs, committed in
# metadata/finnegans-wake.json / metadata/ulysses.json and
# data_sigs/SHA256SUMS.txt. Downloads are verified against these before
# extraction; a mismatch (corrupt or mutated upstream file) fails the build
# instead of being silently hashed as "verified" by generate_signatures.py.
FINNEGANS_WAKE_SHA256 := 93f80a2bd54e7c804b7cd0e88553315e3ebdba449a8a08dc83cd3a8c0e00e773
ULYSSES_SHA256 := 06872aca1d98b412c284c3c8b22afdb09757ec9c702523e3ee75941de5d2010e

all: finneganswake00joycuoft.epub ulysses00joyc_1.epub

finneganswake00joycuoft.epub:
	@if command -v curl > /dev/null; then \
		curl -fSL --retry 3 --connect-timeout 10 -o $@ "https://archive.org/download/finneganswake00joycuoft/finneganswake00joycuoft.epub"; \
	elif command -v wget > /dev/null; then \
		wget -O $@ "https://archive.org/download/finneganswake00joycuoft/finneganswake00joycuoft.epub"; \
	else \
		echo "Error: Neither curl nor wget available."; exit 1; \
	fi
	@echo "$(FINNEGANS_WAKE_SHA256)  $@" | sha256sum -c - || { echo "Error: $@ failed SHA-256 verification; refusing to extract."; rm -f $@; exit 1; }
	@if command -v unzip > /dev/null; then \
		unzip -q -o $@; \
	fi

ulysses00joyc_1.epub:
	@if command -v curl > /dev/null; then \
		curl -fSL --retry 3 --connect-timeout 10 -o $@ "https://archive.org/download/ulysses00joyc_1/ulysses00joyc_1.epub"; \
	elif command -v wget > /dev/null; then \
		wget -O $@ "https://archive.org/download/ulysses00joyc_1/ulysses00joyc_1.epub"; \
	else \
		echo "Error: Neither curl nor wget available."; exit 1; \
	fi
	@echo "$(ULYSSES_SHA256)  $@" | sha256sum -c - || { echo "Error: $@ failed SHA-256 verification; refusing to extract."; rm -f $@; exit 1; }
	@if command -v unzip > /dev/null; then \
		unzip -q -o $@; \
	fi
