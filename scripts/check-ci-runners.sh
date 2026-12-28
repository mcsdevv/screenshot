#!/bin/sh
# Fail when .github/workflows/ci.yml asks for macos-15 again.
# Since the 2026-12-26 move from macos-14, the standard macos-15 pool queued
# jobs past ~15 minutes until GitHub cancelled them (main runs 52176100674
# and 52309533744: Lint never assigned a runner). macos-latest has capacity.
set -eu
cd "$(dirname "$0")/.."
if grep -Eq '^[[:space:]]*runs-on:[[:space:]]*macos-15([[:space:]]|$)' .github/workflows/ci.yml; then
  echo "ci.yml requests macos-15, whose queue exceeds the ~15m queued-job cancellation" >&2
  exit 1
fi
