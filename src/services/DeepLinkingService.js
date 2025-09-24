import { Linking } from 'react-native';

class DeepLinkingService {
  static navigationRef = null;
  static isInitialized = false;

  static initialize(navigationRef) {
    if (this.isInitialized) return;
    
    this.navigationRef = navigationRef;
    this.isInitialized = true;

    // Handle initial URL if app was opened via deep link
    this.getInitialURL();

    // Listen for incoming deep links when app is already running
    this.addDeepLinkListener();

    console.log('🔗 Deep linking service initialized');
  }

  static async getInitialURL() {
    try {
      const url = await Linking.getInitialURL();
      if (url) {
        console.log('🔗 App opened with URL:', url);
        this.handleDeepLink(url);
      }
    } catch (error) {
      console.error('❌ Error getting initial URL:', error);
    }
  }

  static addDeepLinkListener() {
    const subscription = Linking.addEventListener('url', (event) => {
      console.log('🔗 Deep link received:', event.url);
      this.handleDeepLink(event.url);
    });

    return subscription;
  }

  static handleDeepLink(url) {
    if (!this.navigationRef) {
      console.warn('⚠️ Navigation ref not available for deep linking');
      return;
    }

    try {
      const parsedUrl = this.parseUrl(url);
      
      switch (parsedUrl.scheme) {
        case 'tasktracker':
          this.handleTaskTrackerScheme(parsedUrl);
          break;
        case 'https':
        case 'http':
          this.handleHttpScheme(parsedUrl);
          break;
        default:
          console.log('🔗 Unknown scheme:', parsedUrl.scheme);
      }
    } catch (error) {
      console.error('❌ Error handling deep link:', error);
    }
  }

  static parseUrl(url) {
    const urlObj = new URL(url);
    return {
      scheme: urlObj.protocol.replace(':', ''),
      host: urlObj.hostname,
      pathname: urlObj.pathname,
      searchParams: Object.fromEntries(urlObj.searchParams),
      hash: urlObj.hash,
    };
  }

  static handleTaskTrackerScheme(parsedUrl) {
    const { host, pathname, searchParams } = parsedUrl;

    switch (host) {
      case 'task':
        this.navigateToTask(pathname, searchParams);
        break;
      case 'add':
        this.navigateToAddTask(searchParams);
        break;
      case 'edit':
        this.navigateToEditTask(pathname, searchParams);
        break;
      case 'list':
        this.navigateToTaskList(searchParams);
        break;
      default:
        console.log('🔗 Unknown host:', host);
    }
  }

  static handleHttpScheme(parsedUrl) {
    const { host, pathname, searchParams } = parsedUrl;

    // Handle web deep links
    if (host === 'tasktracker.app' || host === 'www.tasktracker.app') {
      switch (pathname) {
        case '/task':
          this.navigateToTask(pathname, searchParams);
          break;
        case '/add':
          this.navigateToAddTask(searchParams);
          break;
        case '/edit':
          this.navigateToEditTask(pathname, searchParams);
          break;
        case '/':
          this.navigateToTaskList(searchParams);
          break;
        default:
          console.log('🔗 Unknown path:', pathname);
      }
    }
  }

  static navigateToTask(pathname, searchParams) {
    const taskId = pathname.split('/').pop();
    if (taskId && taskId !== 'task') {
      // Navigate to task detail view (if implemented)
      console.log('🔗 Navigate to task:', taskId);
      // this.navigationRef.navigate('TaskDetail', { taskId });
    } else {
      this.navigateToTaskList(searchParams);
    }
  }

  static navigateToAddTask(searchParams) {
    console.log('🔗 Navigate to add task');
    this.navigationRef.navigate('AddEditTask', {
      mode: 'add',
      ...searchParams,
    });
  }

  static navigateToEditTask(pathname, searchParams) {
    const taskId = pathname.split('/').pop();
    if (taskId && taskId !== 'edit') {
      console.log('🔗 Navigate to edit task:', taskId);
      this.navigationRef.navigate('AddEditTask', {
        mode: 'edit',
        taskId,
        ...searchParams,
      });
    } else {
      this.navigateToTaskList(searchParams);
    }
  }

  static navigateToTaskList(searchParams) {
    console.log('🔗 Navigate to task list');
    this.navigationRef.navigate('TaskList', searchParams);
  }

  // Utility methods for generating deep links
  static generateTaskLink(taskId) {
    return `tasktracker://task/${taskId}`;
  }

  static generateAddTaskLink(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return `tasktracker://add${queryString ? `?${queryString}` : ''}`;
  }

  static generateEditTaskLink(taskId, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return `tasktracker://edit/${taskId}${queryString ? `?${queryString}` : ''}`;
  }

  static generateTaskListLink(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return `tasktracker://list${queryString ? `?${queryString}` : ''}`;
  }

  // Web deep link generators
  static generateWebTaskLink(taskId) {
    return `https://tasktracker.app/task/${taskId}`;
  }

  static generateWebAddTaskLink(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return `https://tasktracker.app/add${queryString ? `?${queryString}` : ''}`;
  }

  static generateWebEditTaskLink(taskId, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return `https://tasktracker.app/edit/${taskId}${queryString ? `?${queryString}` : ''}`;
  }

  static generateWebTaskListLink(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return `https://tasktracker.app/${queryString ? `?${queryString}` : ''}`;
  }

  // Share functionality
  static async shareTask(taskId, taskTitle) {
    try {
      const { Share } = require('react-native');
      const link = this.generateTaskLink(taskId);
      const webLink = this.generateWebTaskLink(taskId);
      
      await Share.share({
        message: `Check out this task: ${taskTitle}\n\nApp: ${link}\nWeb: ${webLink}`,
        title: 'Share Task',
      });
    } catch (error) {
      console.error('❌ Error sharing task:', error);
    }
  }

  static async shareApp() {
    try {
      const { Share } = require('react-native');
      const link = this.generateTaskListLink();
      const webLink = this.generateWebTaskListLink();
      
      await Share.share({
        message: `Check out Task Tracker - the best way to manage your tasks!\n\nApp: ${link}\nWeb: ${webLink}`,
        title: 'Share Task Tracker',
      });
    } catch (error) {
      console.error('❌ Error sharing app:', error);
    }
  }

  static destroy() {
    this.navigationRef = null;
    this.isInitialized = false;
    console.log('🔗 Deep linking service destroyed');
  }
}

export { DeepLinkingService };
