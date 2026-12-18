#!/bin/zsh
# Builds the Safari Xcode project from the extension folder. Needs Xcode (not just the command-line tools).
set -e
here="${0:A:h}"
cd "$here/.."
node build.js >/dev/null 2>&1 || true            # refresh extension/wayback.js if node is installed
xcrun safari-web-extension-converter extension \
  --project-location "$here" \
  --app-name Delorean \
  --bundle-identifier org.linglab.Delorean \
  --swift --force --no-open
echo "Project: $here/Delorean/Delorean.xcodeproj"
