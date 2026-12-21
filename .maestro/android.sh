export PATH="$PATH:$HOME/.maestro/bin"
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb shell dumpsys package com.google.android.webview | grep versionName | head -1
adb shell settings put global hide_error_dialogs 1
sleep 30
cd shots
maestro test ../.maestro/flow.yaml || echo "FLOW FAILED"
echo "UPDATES DOWNLOADED:"; adb shell run-as com.acrosstheaisle.app find . -name index.html | grep -v cache
adb logcat -d | grep -E "FATAL|AndroidRuntime: |CapgoUpdater|Capacitor/Console" | grep -v "D AndroidRuntime" | tail -40
mkdir -p "$GITHUB_WORKSPACE/shots"; find ~/.maestro/tests "$PWD" -name "*.png" -exec cp {} "$GITHUB_WORKSPACE/shots/" \; 2>/dev/null
cd "$GITHUB_WORKSPACE/shots"; pip install -q pillow --break-system-packages; python3 - <<'P'
import glob,base64,io
from PIL import Image
for f in sorted(glob.glob("*.png")):
    i=Image.open(f).convert("RGB"); i.thumbnail((700,700)); b=io.BytesIO(); i.save(b,"JPEG",quality=55); print(f"IMG|{f}|{base64.b64encode(b.getvalue()).decode()}")
P
