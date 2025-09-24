import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const AppLogo = ({ size = 40, showText = true, textSize = 16 }) => {
  return (
    <View style={styles.container}>
      <View style={[styles.logoContainer, { width: size, height: size }]}>
        <Icon name="checklist" size={size * 0.6} color="#6366f1" />
      </View>
      {showText && (
        <Text style={[styles.logoText, { fontSize: textSize }]}>TaskTrac</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    backgroundColor: '#f0f4ff',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  logoText: {
    fontWeight: '700',
    color: '#6366f1',
    letterSpacing: 0.5,
  },
});

export default AppLogo;
