#!/usr/bin/env bash
# One-time setup per machine: Python packages, the Kokoro voice model, and the brand font.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; CACHE="$HERE/.cache"; mkdir -p "$CACHE"
# python3 -m pip, not pip: in the cloud sandbox `pip` belongs to Python 3.13 while `python3` is 3.11 (2026-11-29)
python3 -m pip install -q kokoro-onnx soundfile numpy pillow cairosvg onnx librosa --break-system-packages 2>/dev/null || python3 -m pip install -q kokoro-onnx soundfile numpy pillow cairosvg onnx librosa
# The sandbox's system Pillow is built for another Python and breaks `from PIL import Image`; pip counts it as installed,
# so force our own copy (cloud test, 2026-11-29). Harmless where Pillow is already fine.
python3 -c "from PIL import Image" 2>/dev/null || python3 -m pip install -q --ignore-installed pillow --break-system-packages 2>/dev/null || python3 -m pip install -q --ignore-installed pillow
command -v ffmpeg >/dev/null || { echo "ffmpeg is required"; exit 1; }
REL=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -s "$CACHE/kokoro.onnx" ] || curl -sSL -o "$CACHE/kokoro.onnx" "$REL/kokoro-v1.0.onnx"
[ -s "$CACHE/voices.bin" ]  || curl -sSL -o "$CACHE/voices.bin"  "$REL/voices-v1.0.bin"
# Same model with its per-phoneme durations exposed as an output, for lip-sync in story Reels
[ -s "$CACHE/kokoro-timed.onnx" ] || python3 "$HERE/expose_durations.py" "$CACHE/kokoro.onnx" "$CACHE/kokoro-timed.onnx"
if [ ! -d "$CACHE/fonts/anton/package" ]; then          # display font for hooks and big numbers (2026-11-28)
  mkdir -p "$CACHE/fonts/anton" && (cd "$CACHE/fonts/anton" && npm pack -q @fontsource/anton >/dev/null && tar xzf ./*.tgz)
fi
if [ ! -d "$CACHE/fonts/package" ]; then
  mkdir -p "$CACHE/fonts" && (cd "$CACHE/fonts" && npm pack -q @fontsource/plus-jakarta-sans >/dev/null && tar xzf ./*.tgz)
fi
# Remotion: every Reel is built here (Srini, 2026-11-29). Node 18+ is required.
if [ -f "$HERE/../remotion/package-lock.json" ]; then
  (cd "$HERE/../remotion" && { [ -d node_modules ] || npm ci --no-audit --no-fund; })
  # The cloud sandbox can't download Remotion's browser; remotion.config.ts then uses Playwright's copy in /opt/pw-browsers.
  if ls /opt/pw-browsers/chromium_headless_shell*/chrome-headless-shell-linux64/chrome-headless-shell >/dev/null 2>&1; then
    echo "remotion: using the preinstalled Playwright chrome-headless-shell"
  else
    (cd "$HERE/../remotion" && npx remotion browser ensure)
  fi
fi
echo "setup ok"
