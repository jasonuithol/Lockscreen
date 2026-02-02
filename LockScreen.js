import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  PixelRatio,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Battery from 'expo-battery';
import { CameraView, useCameraPermissions } from 'expo-camera';

// Normalize font sizes to ignore system font scaling
const normalize = (size: number) => {
  const scale = PixelRatio.getFontScale();
  return size / scale;
};

const LockScreen = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [batteryLevel, setBatteryLevel] = useState(100);
  const [isCharging, setIsCharging] = useState(false);
  const [flashlightOn, setFlashlightOn] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();

  useEffect(() => {
    // Request camera permission on mount
    if (permission && !permission.granted) {
      requestPermission();
    }

    // Update time every second
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Get battery info
    const getBatteryInfo = async () => {
      try {
        const level = await Battery.getBatteryLevelAsync();
        const state = await Battery.getBatteryStateAsync();
        setBatteryLevel(Math.round(level * 100));
        setIsCharging(state === Battery.BatteryState.CHARGING);
      } catch (error) {
        console.log('Battery info error:', error);
      }
    };

    getBatteryInfo();
    
    // Poll battery info every 30 seconds
    const batteryInterval = setInterval(getBatteryInfo, 30000);

    return () => {
      clearInterval(timeInterval);
      clearInterval(batteryInterval);
    };
  }, []);

  const toggleFlashlight = async () => {
    if (!permission?.granted) {
      alert('Camera permission is required for flashlight');
      await requestPermission();
      return;
    }

    setFlashlightOn(!flashlightOn);
  };

  const formatTime = (date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const minutesStr = minutes < 10 ? '0' + minutes : minutes;
    return { time: `${hours}:${minutesStr}`, ampm };
  };

  const formatDate = (date) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                    'July', 'August', 'September', 'October', 'November', 'December'];
    
    const dayName = days[date.getDay()];
    const monthName = months[date.getMonth()];
    const dayNum = date.getDate();
    
    return `${dayName}, ${monthName} ${dayNum}`;
  };

  const { time, ampm } = formatTime(currentTime);
  const dateStr = formatDate(currentTime);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <StatusBar hidden />
        
        {/* Center content with time, battery, and date */}
        <View style={styles.centerContent}>
          {/* Time display */}
          <View style={styles.timeContainer}>
            <Text style={styles.timeText}>{time}</Text>
            <Text style={styles.ampmText}>{ampm}</Text>
          </View>

          {/* Date display */}
          <Text style={styles.dateText}>{dateStr}</Text>

          {/* Battery indicator - now centered and big */}
          <View style={styles.batteryContainer}>
            <Text style={styles.batteryText}>
              {batteryLevel}%
            </Text>
            <Text style={styles.batteryIcon}>
              {isCharging ? '⚡' : '🔋'}
            </Text>
          </View>
        </View>

        {/* Flashlight button */}
        <View style={styles.bottomContainer}>
          <TouchableOpacity
            style={[styles.controlButton, flashlightOn && styles.flashlightButtonOn]}
            onPress={toggleFlashlight}
          >
            <Text style={styles.buttonIcon}>🔦</Text>
            <Text style={styles.buttonText}>
              {flashlightOn ? 'ON' : 'OFF'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Camera component for flashlight control */}
        {permission?.granted && (
          <CameraView
            style={{ width: 0, height: 0 }}
            enableTorch={flashlightOn}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000000',
  },
  container: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'space-between',
    paddingVertical: 20,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
  },
  timeText: {
    color: '#FFFFFF',
    fontSize: normalize(96),
    fontWeight: '300',
    letterSpacing: -2,
  },
  ampmText: {
    color: '#FFFFFF',
    fontSize: normalize(24),
    fontWeight: '400',
    marginLeft: 8,
    marginTop: 20,
  },
  dateText: {
    color: '#FFFFFF',
    fontSize: normalize(28),
    fontWeight: '400',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 40,
    opacity: 0.9,
  },
  batteryContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 32,
    paddingVertical: 20,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    marginBottom: 60,
    minWidth: 200,
    minHeight: 90,
  },
  batteryText: {
    color: '#FFFFFF',
    fontSize: normalize(48),
    fontWeight: '600',
    marginRight: 12,
    includeFontPadding: false,
  },
  batteryIcon: {
    fontSize: normalize(40),
    includeFontPadding: false,
  },
  bottomContainer: {
    alignItems: 'center',
    paddingBottom: 40,
  },
  controlButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  flashlightButtonOn: {
    backgroundColor: 'rgba(255, 200, 0, 0.3)',
    borderColor: '#FFD700',
  },
  buttonIcon: {
    fontSize: normalize(32),
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: normalize(24),
    marginTop: 4,
    fontWeight: '600',
  },
});

export default LockScreen;