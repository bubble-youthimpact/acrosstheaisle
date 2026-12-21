export PATH="$PATH:$HOME/.maestro/bin"
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb shell dumpsys package com.google.android.webview | grep versionName | head -1
cd shots
maestro test ../.maestro/flow.yaml || echo "FLOW FAILED"
echo "UPDATES DOWNLOADED:"; adb shell run-as com.acrosstheaisle.app find . -name index.html | grep -v cache
adb logcat -d | grep -E "FATAL|AndroidRuntime: |CapgoUpdater|Capacitor/Console" | grep -v "D AndroidRuntime" | tail -40
