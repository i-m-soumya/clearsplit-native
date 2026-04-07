# ClearSplit React Native Project Structure

This is a production-ready React Native project using functional components and StyleSheet. The project follows a scalable, feature-based architecture.

## 📁 Project Structure

```
src/
├── assets/
│   ├── images/          # PNG, JPG, SVG images
│   └── fonts/           # Custom fonts
├── components/
│   └── common/          # Reusable components
│       ├── Button.tsx
│       ├── Input.tsx
│       └── ScreenWrapper.tsx
├── screens/
│   ├── splash/          # Splash screen (app loading)
│   │   ├── SplashScreen.tsx
│   │   └── index.ts
│   ├── auth/            # Authentication flow
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   └── index.ts
│   └── home/            # Main app screens
│       ├── HomeScreen.tsx
│       └── index.ts
├── navigation/
│   ├── RootNavigator.tsx    # Main navigation orchestrator
│   └── index.ts
├── services/            # API and external services
│   ├── authService.ts
│   └── index.ts
├── store/              # State management
│   ├── AuthContext.tsx  # Auth state & context
│   └── index.ts
├── hooks/              # Custom React hooks
│   ├── useAuth.ts       # Auth hook
│   └── index.ts
├── utils/              # Utility functions
│   ├── validation.ts    # Form validation
│   ├── storage.ts       # AsyncStorage wrapper
│   └── index.ts
├── theme/              # Design system
│   ├── colors.ts
│   ├── spacing.ts
│   ├── typography.ts
│   └── index.ts
└── config/             # App configuration
    ├── constants.ts
    ├── styles.ts
    └── index.ts
```

## 🎨 Architecture Highlights

### Navigation Flow
- **RootNavigator**: Decides which navigator to show based on auth state
- **SplashScreen**: Shown initially while checking auth status
- **AuthNavigator**: Login & Register (unauthenticated users)
- **AppNavigator**: Home & other app screens (authenticated users)

### State Management
- **AuthContext**: Centralized auth state using React Context API
- **useAuth Hook**: Easy access to auth state and methods
- **AsyncStorage**: Persistent token and user data

### Components
All components use `StyleSheet` for styling (no inline styles):
- **Button**: Primary/secondary variants, loading state, full width option
- **Input**: Label support, validation errors, password toggle icon
- **ScreenWrapper**: Safe area wrapper with customizable padding

### Theme
Centralized design system with:
- **Colors**: Primary, secondary, gray scale, semantic colors
- **Spacing**: 0–48px scale for consistent spacing
- **Typography**: 7 text styles (h1–h4, body, button, caption)

## 🔧 Setup & Installation

### Prerequisites
- Node.js 16+
- React Native CLI or Expo CLI
- Android Studio / Xcode for native development

### Installation Steps

```bash
# 1. Install dependencies
npm install
# or
yarn install

# 2. Install specific required packages
npm install @react-navigation/native @react-navigation/native-stack
npm install react-native-safe-area-context react-native-screens
npm install @react-native-async-storage/async-storage

# 3. For iOS, install pods
cd ios && pod install && cd ..

# 4. Run the app
# Android
npm run android
# or for iOS
npm run ios
```

## 📦 Key Dependencies

- `@react-navigation/native` - Navigation library
- `@react-navigation/native-stack` - Stack navigation
- `react-native-safe-area-context` - Safe area handling
- `@react-native-async-storage/async-storage` - Local storage

## 🔑 Key Features

### Validation
- Email validation using regex
- Password strength validation (8+ chars, uppercase, lowercase, number)
- Name validation (minimum 2 characters)

### Form Handling
- Input component with error display
- Secure password input with visibility toggle
- Form-level validation before submission

### Authentication
- Mock login/register that simulates API calls
- Token storage in AsyncStorage
- Automatic auth check on app launch
- Logout functionality

## 🚀 Scaling the App

### Adding New Screens
```typescript
// 1. Create screen folder: src/screens/feature/
// 2. Create component: src/screens/feature/FeatureScreen.tsx
// 3. Export in index.ts
// 4. Add to navigation in RootNavigator.tsx or AppNavigator
```

### Adding New Components
```typescript
// 1. Create in src/components/common/ or src/components/feature/
// 2. Export in components/index.ts
// 3. Use StyleSheet for all styles
```

### Adding API Integration
```typescript
// 1. Create service in src/services/yourService.ts
// 2. Use in screens via hooks or context
// 3. Update AuthContext for auth-related changes
```

### Adding State Management
```typescript
// For simple state: Use useState in screens
// For shared state: Create context in src/store/
// Export hook for easy access
```

## 📝 Code Standards

✅ **Do:**
- Use functional components with hooks
- Use TypeScript for type safety
- Use `StyleSheet` for all styles
- Keep components focused and reusable
- Use proper error handling
- Add loading states for async operations

❌ **Don't:**
- Use inline styles
- Use class components
- Skip TypeScript types
- Mix context with Redux or other state management
- Commit console.logs to production

## 🔐 Security Notes

- Replace mock API calls with actual backend
- Implement proper JWT token handling
- Use HTTPS for all API communications
- Never store sensitive data in AsyncStorage (use Keychain/Keystore)
- Validate all user inputs
- Implement rate limiting on auth endpoints

## 📱 Environment Setup

Create a `.env` file in the root:
```
REACT_APP_API_URL=https://your-api.com
REACT_APP_ENV=development
```

Import in your code:
```typescript
import { API_BASE_URL } from './src/config/constants';
```

## 🐛 Troubleshooting

### Metro bundler issues
```bash
npm start -- --reset-cache
```

### Pod installation issues (iOS)
```bash
cd ios && rm -rf Pods Podfile.lock && pod install && cd ..
```

### Clear all caches
```bash
npm start -- --reset-cache
watchman watch-del-all
rm -rf node_modules && npm install
```

## 📄 License

MIT - Feel free to use this structure for your projects!
