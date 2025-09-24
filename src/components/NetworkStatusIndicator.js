import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { OfflineService } from '../services/OfflineService';

const NetworkStatusIndicator = () => {
  const [isOnline, setIsOnline] = useState(true);
  const [pendingActions, setPendingActions] = useState(0);
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    // Get initial network state
    setIsOnline(OfflineService.isConnected());
    setPendingActions(OfflineService.getPendingActionsCount());

    // Listen for network state changes
    const unsubscribe = OfflineService.addNetworkListener((online) => {
      setIsOnline(online);
      setPendingActions(OfflineService.getPendingActionsCount());
      
      // Animate indicator when status changes
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.delay(2000),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    });

    return unsubscribe;
  }, [fadeAnim]);

  if (isOnline && pendingActions === 0) {
    return null; // Don't show indicator when online and no pending actions
  }

  return (
    <Animated.View 
      style={[
        styles.container,
        { opacity: fadeAnim },
        isOnline ? styles.online : styles.offline
      ]}
    >
      <View style={styles.content}>
        <Text style={styles.text}>
          {isOnline ? '🔄 Syncing...' : '📱 Offline'}
        </Text>
        {pendingActions > 0 && (
          <Text style={styles.pendingText}>
            {pendingActions} pending
          </Text>
        )}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    paddingTop: 50, // Account for status bar
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  content: {
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  online: {
    backgroundColor: 'rgba(34, 197, 94, 0.9)', // Green
  },
  offline: {
    backgroundColor: 'rgba(239, 68, 68, 0.9)', // Red
  },
  text: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginRight: 8,
  },
  pendingText: {
    color: 'white',
    fontSize: 12,
    opacity: 0.8,
  },
});

export default NetworkStatusIndicator;
