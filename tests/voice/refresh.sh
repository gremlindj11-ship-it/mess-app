#!/bin/sh
# Read-aloud recordings, both steps in one: after a story's words change, run this from the repo's root and commit app/assets/voice/.
#   sh tests/voice/refresh.sh          records the live stories whose lines changed or that have none (roughly half the
#                                      recording's own length to make on a 4-core machine; it saves as it goes, so it can be stopped)
#   sh tests/voice/refresh.sh "Gout"   records only the stories named
#   sh tests/voice/refresh.sh --drop   no time to record: takes the out-of-date recordings away, so those stories are read in one
#                                      voice (the device's) from start to end instead of switching half way
# tests/voice-recorded.test.js fails while any recording is out of date. Needs node with Playwright; python3 and ffmpeg to record.
# The model (Kokoro-82M, Apache-2.0, 350 MB) is downloaded once into $MESS_VOICE_MODEL, or /tmp/mess-voice.
set -e
cd "$(dirname "$0")/../.."
L=$(mktemp); PORT=8815; M=${MESS_VOICE_MODEL:-/tmp/mess-voice}
node tests/serve.mjs app $PORT >/dev/null 2>&1 & S=$!; trap 'kill $S 2>/dev/null; rm -f "$L"' EXIT; sleep 1
NODE_PATH=${NODE_PATH:-$(npm root -g)} MESS_URL=http://localhost:$PORT OUT="$L" node tests/voice/lines.cjs
if [ "$1" = --drop ]; then exec python3 tests/voice/render.py "$L" --drop; fi
python3 -c 'import kokoro_onnx, soundfile' 2>/dev/null || pip install -q kokoro-onnx soundfile
mkdir -p "$M"; for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s "$M/$f" ] || { curl -fL --retry 3 -o "$M/$f.part" "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f" && mv "$M/$f.part" "$M/$f"; }; done
python3 tests/voice/render.py "$L" "$M" "$@"
