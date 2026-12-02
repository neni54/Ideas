#!/usr/bin/env bash
# SIDEYE sitcom direction: content checks + iPhone end-to-end checks (fake AI voice upstream, no real API).
set -euo pipefail
cd "$(dirname "$0")/.."
npx --yes tsx --tsconfig tsconfig.json tests/gang.test.ts
[ "${SKIP_BUILD:-}" = 1 ] || npm run build >/dev/null
TMP=$(mktemp -d)
trap 'kill $(jobs -p) 2>/dev/null || true; rm -rf "$TMP"' EXIT
ffmpeg -loglevel error -f lavfi -i "sine=frequency=330:duration=1" -ac 1 -b:a 48k "$TMP/tone.mp3"
: > "$TMP/log.jsonl"
MOCK_PORT=19997 node tests/mock-upstream.mjs "$TMP/log.jsonl" "$TMP/tone.mp3" >/dev/null &
env -u OPENAI_API_KEY -u ANTHROPIC_API_KEY PORT=18798 OPENAI_API_KEY=test ANTHROPIC_API_KEY=test \
  OPENAI_BASE_URL=http://localhost:19997/v1 ANTHROPIC_API_BASE=http://localhost:19997 TTS_CACHE_DIR="$TMP/cache" node server/index.mjs >/dev/null &
for _ in $(seq 50); do curl -sf localhost:18798/api/status >/dev/null && break; sleep 0.2; done
BASE=http://localhost:18798 OUT="${OUT:-.}" node tests/gang.e2e.mjs
