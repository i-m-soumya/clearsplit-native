# 📱 Android Device Installation Guide

## Quick Start (Windows)

### Option 1: Batch Script (Recommended for Windows)
```bash
install-android.bat
```
This script will:
- ✅ Check for connected devices
- ✅ Build the app
- ✅ Install on device
- ✅ Launch the app automatically

### Option 2: NPM Script
```bash
npm run install:android:win
```

---

## Quick Start (macOS/Linux)

### Option 1: Bash Script
```bash
bash install-android.sh
```

### Option 2: NPM Script
```bash
npm run install:android
```

---

## Prerequisites

### 1. Android SDK Platform Tools (ADB)
**Windows:**
- Download from: https://developer.android.com/tools/releases/platform-tools
- Extract to a folder
- Add to PATH or use full path

**macOS:**
```bash
brew install android-platform-tools
```

**Linux (Ubuntu):**
```bash
sudo apt-get install android-tools-adb
```

### 2. USB Debugging Enabled
1. Connect Android device via USB
2. Open **Settings** → **About Phone**
3. Tap **Build Number** 7 times to unlock Developer Options
4. Go to **Settings** → **Developer Options**
5. Enable **USB Debugging**
6. Confirm the USB debugging prompt on device

### 3. Project Setup
```bash
npm install
npm install @react-navigation/native @react-navigation/native-stack
npm install react-native-safe-area-context react-native-screens
npm install @react-native-async-storage/async-storage
```

---

## Manual Installation Steps

If scripts don't work, follow these steps:

### Step 1: Check Devices
```bash
adb devices
```
You should see your device listed as:
```
FH4B42CXR3C        device
```

### Step 2: Start Metro (Terminal 1)
```bash
npm start
```

### Step 3: Build & Install (Terminal 2)
**Windows:**
```bash
cd android
gradlew.bat installDebug
cd ..
```

**macOS/Linux:**
```bash
cd android
./gradlew installDebug
cd ..
```

### Step 4: Launch App
```bash
adb shell am start -n "com.clearsplit/com.clearsplit.MainActivity"
```

---

## Troubleshooting

### ❌ "No devices found"
```bash
# Check ADB is installed and in PATH
adb --version

# Restart ADB server
adb kill-server
adb start-server

# Check device is visible
adb devices

# Reconnect device and try again
```

### ❌ "Permission denied" (macOS/Linux)
```bash
# Make scripts executable
chmod +x install-android.sh

# Then run
bash install-android.sh
```

### ❌ "Gradle build failed"
```bash
# Clear build cache
cd android
./gradlew clean
cd ..

# Then retry
npm run install:android
```

### ❌ "Resource not found" on first install
- Build takes time on first run (2-5 minutes)
- Wait for completion before device action
- Check terminal for build status

### ❌ "Port 8081 already in use"
```bash
# Kill process on port 8081
# Windows
netstat -ano | findstr :8081
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:8081 | xargs kill -9
```

---

## Debug Mode Installation

### Install and keep Metro running
```bash
npm start
# Keep this terminal open, then in another terminal:
npm run android
```

### Install without Metro
```bash
cd android
./gradlew installDebug
cd ..
```

### Install release build (for testing)
```bash
npm run build:android
```
Then from `android/app/build/outputs/apk/release/`:
```bash
adb install -r app-release.apk
```

---

## Uninstall & Reinstall

### Remove previous build
```bash
adb uninstall com.clearsplit
```

### Install fresh
```bash
npm run install:android
```

---

## View Logs

### Real-time app logs
```bash
adb logcat | grep -i clearsplit
```

### All logs
```bash
adb logcat
```

### Clear logs
```bash
adb logcat -c
```

---

## App Package Information

- **Package Name**: `com.clearsplit`
- **Activity**: `.MainActivity`
- **Full Name**: `com.clearsplit.MainActivity`

---

## NPM Scripts Reference

| Script | Description | Platform |
|--------|-------------|----------|
| `npm run install:android` | Build & install on device | macOS/Linux |
| `npm run install:android:win` | Build & install on device | Windows |
| `npm run build:android` | Build release APK | macOS/Linux |
| `npm run build:android:win` | Build release APK | Windows |
| `npm run android` | React Native quick install | Any |
| `npm start` | Start Metro bundler | Any |

---

## What the Script Does

### install-android.sh / install-android.bat

1. ✅ Checks ADB installation
2. ✅ Lists connected devices
3. ✅ Verifies at least one device is connected
4. ✅ Starts Metro bundler (background)
5. ✅ Builds release APK
6. ✅ Installs APK on device
7. ✅ Launches app automatically
8. ✅ Cleans up Metro process

---

## Device Connection Issues

### Restart ADB
```bash
adb kill-server
adb start-server
adb devices
```

### Reconnect Device
1. Disconnect USB cable
2. Wait 5 seconds
3. Reconnect USB cable
4. Check device prompt for debugging permission
5. Run `adb devices` again

### Check USB Drivers (Windows)
- Some devices need USB drivers
- Download from manufacturer website
- Install drivers if `adb devices` shows "unknown"

---

## Performance Tips

### Speed up installation
```bash
# Install only for arm64 (faster)
cd android/app
# Edit build.gradle: 
# ndk { abiFilters 'arm64-v8a' }
cd ../..
npm run install:android
```

### Enable instant dev mode
```bash
# Add to android/app/build.gradle:
# ext.enableHermes = true
npm run android
```

---

## Advanced: Multiple Devices

### Install on specific device
```bash
adb -s <DEVICE_ID> install -r android/app/build/outputs/apk/debug/app-debug.apk
```

### List all devices
```bash
adb devices -l
```

### Launch on specific device
```bash
adb -s <DEVICE_ID> shell am start -n "com.clearsplit/com.clearsplit.MainActivity"
```

---

## Next Steps

1. Test the installation
2. Check app functionality
3. View logs if issues
4. Move to development/debugging

Happy testing! 🚀
