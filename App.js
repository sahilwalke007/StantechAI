/**
 * Task Tracker App
 * Integrated with Redux and Navigation
 *
 * @format
 */

import React, { useEffect } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { Provider } from 'react-redux';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { enableScreens } from 'react-native-screens';
import AppNavigator from './src/navigation/AppNavigator';
import store from './src/store/index';
import { DatabaseService } from './src/services/DatabaseService';

// Enable screens for better performance
enableScreens();

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    // Initialize database when app starts
    const initDB = async () => {
      try {
        console.log('🚀 Initializing database...');
        await DatabaseService.initDatabase();
        console.log('✅ Database initialized successfully');
        
        // Test the database
        await DatabaseService.testDatabase();
      } catch (error) {
        console.error('❌ Database initialization failed:', error);
      }
    };
    initDB();
  }, []);

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <AppNavigator />
      </SafeAreaProvider>
    </Provider>
  );
}

export default App;
