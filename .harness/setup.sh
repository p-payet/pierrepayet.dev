#!/usr/bin/env bash
# Prepares a fresh worktree: installs the dependencies exactly as the lockfile has them.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
pnpm install --frozen-lockfile
