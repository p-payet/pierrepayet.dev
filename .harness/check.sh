#!/usr/bin/env bash
# The project's check: lint, then build, then the tests. It stops at the first failure.
# The order matters: the tests read the pages that the build prerenders.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
pnpm lint
pnpm build
pnpm test
