# TaskTrac 📋

A modern, feature-rich task management mobile application built with React Native, Redux, and SQLite.

![TaskTrac Logo](src/components/AppLogo.js)

## ✨ Features

### 🎯 Core Functionality
- **Task Management**: Create, edit, delete, and mark tasks as complete
- **Smart Filtering**: Filter tasks by status (All, Pending, Completed)
- **Advanced Sorting**: Sort by Date Created, Due Date, Priority, or Title
- **Search**: Real-time search through your tasks
- **Data Persistence**: SQLite database for reliable local storage

### 🎨 User Experience
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Custom Branding**: Beautiful purple-themed design with custom logo
- **Modal Interactions**: Click-outside-to-close functionality for better UX
- **Visual Feedback**: Icons, shadows, and animations for enhanced usability
- **Responsive Design**: Optimized for various screen sizes

### 🧪 Quality Assurance
- **Comprehensive Testing**: 61 test cases covering Redux functionality
- **Error Handling**: Robust error management and user feedback
- **Performance**: Optimized with Redux Saga for async operations

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **React Native CLI**
- **Android Studio** (for Android development)
- **Xcode** (for iOS development, macOS only)
- **Java Development Kit (JDK)** 11 or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd TaskTrac
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **iOS Setup** (macOS only)
   ```bash
   cd ios
   pod install
   cd ..
   ```

4. **Start the Metro bundler**
   ```bash
   npx react-native start
   ```

5. **Run the application**

   **Android:**
   ```bash
   npx react-native run-android
   ```

   **iOS:**
   ```bash
   npx react-native run-ios
   ```

## 🏗️ Project Structure

```
TaskTrac/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── AppLogo.js      # Custom logo component
│   │   └── NetworkStatusIndicator.js
│   ├── navigation/         # Navigation configuration
│   │   └── AppNavigator.js
│   ├── screens/           # Main application screens
│   │   ├── TaskListScreen.js
│   │   └── AddEditTaskScreen.js
│   ├── services/          # Business logic and API calls
│   │   ├── DatabaseService.js
│   │   ├── OfflineService.js
│   │   └── DeepLinkingService.js
│   ├── store/            # Redux store configuration
│   │   ├── index.js
│   │   └── taskSlice.js
│   ├── sagas/            # Redux Saga middleware
│   │   ├── index.js
│   │   └── taskSaga.js
│   └── utils/            # Utility functions
│       └── PathHelper.js
├── __tests__/            # Test files
│   ├── taskSlice.simple.test.js
│   └── taskReducer.test.js
├── android/              # Android-specific code
├── ios/                  # iOS-specific code
└── App.js               # Main application component
```

## 🛠️ Technology Stack

### Core Technologies
- **React Native 0.81**: Cross-platform mobile development
- **Redux Toolkit**: State management
- **Redux Saga**: Side effect management
- **React Navigation**: Navigation library
- **SQLite**: Local database storage

### UI & Styling
- **React Native Vector Icons**: Icon library
- **React Native Safe Area Context**: Safe area handling
- **Custom Styling**: Tailored design system

### Development Tools
- **Jest**: Testing framework
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **Metro**: JavaScript bundler

## 📱 Usage

### Creating Tasks
1. Tap the **+** button in the header
2. Fill in task details:
   - Title (required)
   - Description
   - Due date
   - Priority level
   - Category
3. Tap **Save** to create the task

### Managing Tasks
- **Edit**: Tap on any task to edit its details
- **Complete**: Tap the checkbox to mark as complete
- **Delete**: Tap the delete button (trash icon) to remove a task
- **Search**: Use the search bar to find specific tasks

### Filtering & Sorting
- **Filter**: Tap the filter button to show All, Pending, or Completed tasks
- **Sort**: Tap the sort button to organize by Date, Priority, or Title
- **Order**: Toggle between ascending and descending order

## 🧪 Testing

Run the test suite:

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

### Test Coverage
- **Redux Actions**: Action creators and selectors
- **Redux Reducers**: State management logic
- **Component Logic**: UI component behavior
- **Async Operations**: Saga middleware testing

## 🔧 Configuration

### Environment Setup

1. **Android Configuration**
   - Ensure Android SDK is properly configured
   - Set up Android emulator or connect physical device
   - Verify `ANDROID_HOME` environment variable

2. **iOS Configuration** (macOS only)
   - Install Xcode and iOS Simulator
   - Run `pod install` in the `ios` directory
   - Ensure proper code signing setup

### Database Configuration
The app uses SQLite for local storage. The database is automatically initialized when the app starts.

## 📦 Building for Production

### Android
```bash
cd android
./gradlew assembleRelease
```

### iOS
1. Open `ios/TaskTrac.xcworkspace` in Xcode
2. Select your target device
3. Choose "Product" → "Archive"
4. Follow the distribution process

## ⚖️ Trade-offs & Considerations

### ✅ Advantages

1. **Performance**
   - SQLite provides fast local data access
   - Redux ensures predictable state management
   - Optimized rendering with React Native

2. **User Experience**
   - Offline-first approach ensures app works without internet
   - Smooth animations and transitions
   - Intuitive navigation and interactions

3. **Maintainability**
   - Clean architecture with separation of concerns
   - Comprehensive test coverage
   - Well-documented codebase

4. **Cross-Platform**
   - Single codebase for iOS and Android
   - Consistent user experience across platforms

### ⚠️ Limitations & Trade-offs

1. **Storage Limitations**
   - SQLite has size limitations for very large datasets
   - No cloud synchronization (local storage only)
   - Data is device-specific

2. **Platform Dependencies**
   - Requires native development environment setup
   - iOS development limited to macOS
   - Platform-specific configurations needed

3. **Scalability Considerations**
   - Designed for personal/small team use
   - No backend integration or user management
   - Limited to single-device usage

4. **Development Complexity**
   - Multiple technology stack requires broader knowledge
   - Native module linking can be complex
   - Debugging across platforms can be challenging

### 🔄 Future Enhancements

1. **Cloud Integration**
   - Add cloud storage synchronization
   - User authentication and multi-device sync
   - Backup and restore functionality

2. **Advanced Features**
   - Task categories and tags
   - Recurring tasks
   - Task sharing and collaboration
   - Push notifications

3. **Performance Optimizations**
   - Implement virtual scrolling for large task lists
   - Add data pagination
   - Optimize database queries

## 🐛 Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   npx react-native start --reset-cache
   ```

2. **Android build failures**
   ```bash
   cd android
   ./gradlew clean
   cd ..
   npx react-native run-android
   ```

3. **iOS pod installation issues**
   ```bash
   cd ios
   pod deintegrate
   pod install
   cd ..
   ```

4. **Database initialization errors**
   - Ensure proper permissions for file system access
   - Check device storage availability

### Debug Mode
Enable debug mode by shaking the device or pressing `Cmd+D` (iOS) / `Cmd+M` (Android) to open the developer menu.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section above
- Review the React Native documentation

## 🙏 Acknowledgments

- React Native community for excellent documentation
- Redux team for state management solutions
- SQLite for reliable local storage
- All contributors and testers

---

**TaskTrac** - Stay organized, stay productive! 📋✨