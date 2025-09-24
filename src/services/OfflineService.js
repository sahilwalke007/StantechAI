import NetInfo from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';

class OfflineService {
  static isOnline = true;
  static listeners = [];
  static pendingActions = [];

  static async initialize() {
    try {
      // Check initial network state
      const state = await NetInfo.fetch();
      this.isOnline = state.isConnected;

      // Listen for network state changes
      NetInfo.addEventListener(state => {
        const wasOffline = !this.isOnline;
        this.isOnline = state.isConnected;
        
        console.log('🌐 Network state changed:', this.isOnline ? 'Online' : 'Offline');
        
        // Notify listeners
        this.listeners.forEach(listener => {
          listener(this.isOnline);
        });

        // If we just came back online, process pending actions
        if (wasOffline && this.isOnline) {
          this.processPendingActions();
        }
      });

      // Load pending actions from storage
      await this.loadPendingActions();
      
      console.log('✅ Offline service initialized successfully');
    } catch (error) {
      console.error('❌ Error initializing offline service:', error);
      throw error;
    }
  }

  static addNetworkListener(listener) {
    this.listeners.push(listener);
    
    // Return unsubscribe function
    return () => {
      const index = this.listeners.indexOf(listener);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }

  static isConnected() {
    return this.isOnline;
  }

  static async executeWhenOnline(action) {
    if (this.isOnline) {
      return action();
    } else {
      // Store action for later execution
      this.pendingActions.push({
        id: Date.now().toString(),
        action: action.toString(),
        timestamp: new Date().toISOString(),
      });
      await this.savePendingActions();
      console.log('📱 Action queued for offline execution');
    }
  }

  static async processPendingActions() {
    if (this.pendingActions.length === 0) return;

    console.log(`🔄 Processing ${this.pendingActions.length} pending actions`);
    
    const actionsToProcess = [...this.pendingActions];
    this.pendingActions = [];

    for (const pendingAction of actionsToProcess) {
      try {
        // In a real app, you would reconstruct the action from the stored data
        // For now, we'll just log that we would process it
        console.log('🔄 Processing pending action:', pendingAction.id);
        // await eval(pendingAction.action); // Not recommended in production
      } catch (error) {
        console.error('❌ Error processing pending action:', error);
        // Re-queue failed actions
        this.pendingActions.push(pendingAction);
      }
    }

    await this.savePendingActions();
  }

  static async savePendingActions() {
    try {
      await AsyncStorage.setItem(
        'pendingActions',
        JSON.stringify(this.pendingActions)
      );
    } catch (error) {
      console.error('❌ Error saving pending actions:', error);
    }
  }

  static async loadPendingActions() {
    try {
      const stored = await AsyncStorage.getItem('pendingActions');
      if (stored) {
        this.pendingActions = JSON.parse(stored);
        console.log(`📱 Loaded ${this.pendingActions.length} pending actions`);
      }
    } catch (error) {
      console.error('❌ Error loading pending actions:', error);
      this.pendingActions = [];
    }
  }

  static async clearPendingActions() {
    this.pendingActions = [];
    await AsyncStorage.removeItem('pendingActions');
    console.log('🗑️ Cleared all pending actions');
  }

  static getPendingActionsCount() {
    return this.pendingActions.length;
  }

  static async syncData() {
    if (!this.isOnline) {
      console.log('📱 Cannot sync data - offline');
      return false;
    }

    try {
      console.log('🔄 Syncing data...');
      // Here you would implement your sync logic
      // For example, sync with a remote server
      
      // Clear pending actions after successful sync
      await this.clearPendingActions();
      
      console.log('✅ Data sync completed');
      return true;
    } catch (error) {
      console.error('❌ Error syncing data:', error);
      return false;
    }
  }

  static async getNetworkInfo() {
    try {
      const state = await NetInfo.fetch();
      return {
        isConnected: state.isConnected,
        type: state.type,
        isInternetReachable: state.isInternetReachable,
        details: state.details,
      };
    } catch (error) {
      console.error('❌ Error getting network info:', error);
      return {
        isConnected: false,
        type: 'unknown',
        isInternetReachable: false,
        details: null,
      };
    }
  }
}

export { OfflineService };
