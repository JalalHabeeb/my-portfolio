#!/bin/sh
# Renders cv/cv.html to public/CV.pdf with headless Chrome.
# Usage: npm run cv   (set CHROME=/path/to/chrome if it isn't found)
set -e

cd "$(dirname "$0")"

if [ -z "$CHROME" ]; then
  for c in google-chrome google-chrome-stable chromium chromium-browser \
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"; do
    if command -v "$c" >/dev/null 2>&1 || [ -x "$c" ]; then
      CHROME="$c"
      break
    fi
  done
fi

if [ -z "$CHROME" ]; then
  echo "Chrome or Chromium not found; set CHROME=/path/to/chrome" >&2
  exit 1
fi

"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --print-to-pdf="$PWD/../public/CV.pdf" "file://$PWD/cv.html"
