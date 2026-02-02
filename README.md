# ColorOS Lockscreen Replacement - Setup Instructions

## Prerequisites

1. **Install Prerequisites**
    Make sure you have installed:

    Node.js (version 14 or newer)
    Android Studio (for Android development)
    JDK (Java Development Kit)

    see also: ```bash
    install_prerequisites.cmd
    ```

2. **Create a New React Native Project**

    Open your terminal and run:

    ```bash
    npx create-expo-app LockScreenApp

    cd LockScreenApp
    rmdir -rf .git
    cd ..
    git init
    cd LockScreenApp
    ```

3. **Insert custom code**
    
    ```bash
    cp ../LockScreen.js LockScreen.tsx
    cp ../App.js 'app/(tabs)/index.tsx'
    ```

4. **Install dependencies**

    ```bash
    npx expo install expo-battery expo-camera react-native-safe-area-context expo-av
    ```

5. **Run**
    ```bash
    npx expo start --tunnel
    ```

    Install "Expo Go" app on your phone and point it to the QR Code.

## Build an APK (Local build)

    After Android Studio installs, you'll need to:

    - Open it and go through the setup wizard
    - Install Android SDK (it will prompt you)
    - Set up environment variables (Android Studio usually does this)

    Then you can build locally with:

    ```bash
    eas build --platform android --local
    ```

## Features

- ⏰ **Real-time clock** - Updates every second with 12-hour format
- 📅 **Date display** - Shows day of week and full date
- 🔋 **Battery indicator** - Shows percentage and charging status
- 🔦 **Flashlight toggle** - Quick access flashlight button

## ColorOS Specific Notes

For ColorOS devices, you may need to:

1. **Disable default lockscreen** in Settings > Security > Screen lock
2. **Grant camera permission** for flashlight functionality
3. **Allow app to display over other apps** in Settings > Apps > Special access
4. **Set as default lockscreen app** (may require additional setup depending on ColorOS version)

## Important for Production

To make this a true lockscreen replacement on ColorOS:

1. You'll need to implement a service that listens for screen on/off events
2. Use `SYSTEM_ALERT_WINDOW` permission to show over lockscreen
3. Handle hardware button presses (home, back, power)
4. Implement proper security (PIN/pattern/fingerprint)
5. Handle notifications display

## Usage

Import and use the component in your App.js:

```javascript
import React from 'react';
import LockScreen from './LockScreen';

const App = () => {
  return <LockScreen />;
};

export default App;
```

## Troubleshooting

- **Flashlight not working**: Make sure camera permission is granted
- **Battery info not updating**: Check battery stats permission
- **App crashes on start**: Run `cd android && ./gradlew clean` then rebuild


## Recovering from crashed app on phone

1. App just crashes

Most common outcome
App closes, you're back to normal ColorOS
No harm done

2. App gets stuck/frozen

Force close it (recent apps → swipe away)
Uninstall if needed
Phone is fine

3. If you somehow set it as default lockscreen and it breaks:

Boot into Safe Mode (power + volume down, varies by phone)
Uninstall the problematic app
Back to normal

4. Absolute worst case:

Factory reset (you lose data if not backed up)
Still not bricked - phone works fine after reset