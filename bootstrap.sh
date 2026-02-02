winget install OpenJS.NodeJS.LTS

npx create-expo-app LockScreenApp
cd LockScreenApp

echo Unborking git config
rmdir -rf .git

echo Patching pre-built application
cd LockScreenApp
cp ../LockScreen.js LockScreen.tsx
cp ../App.js 'app/(tabs)/index.tsx'

npx expo install expo-battery expo-camera react-native-safe-area-context expo-av
npx expo start --tunnel

