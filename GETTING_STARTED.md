# 🎯 ClearSplit React Native - Production-Ready Boilerplate

A scalable, well-structured React Native project with functional components, comprehensive navigation, authentication system, and centralized theme management.

## 📖 Quick Links

- 🚀 **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Installation & getting started
- 📚 **[PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md)** - Architecture & folder structure
- ✨ **[FEATURES.md](./FEATURES.md)** - Complete features list
- 🎨 **[src/theme/](./src/theme/)** - Customizable design system

## ⚡ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Add required packages
npm install @react-navigation/native @react-navigation/native-stack
npm install react-native-safe-area-context react-native-screens
npm install @react-native-async-storage/async-storage

# 3. Run on Android or iOS
npm run android    # or npm run ios
```

## 🎯 What's Included

### ✅ Screens (3 Built-in)
- **SplashScreen** - Initial loading state with auth check
- **LoginScreen** - Email & password authentication
- **RegisterScreen** - New user registration
- **HomeScreen** - Main app entry point

### ✅ Components (3 Reusable)
- **Button** - Primary/secondary with loading state
- **Input** - Form input with validation & password toggle
- **ScreenWrapper** - Safe area + consistent padding

### ✅ Navigation
- **RootNavigator** - Auth-based routing orchestrator
- **AuthNavigator** - Login & Register stack
- **AppNavigator** - Home & protected screens
- **Automatic flow** - Splash → Auth/App based on user state

### ✅ State Management
- **AuthContext** - Global authentication state
- **useAuth Hook** - Easy access to auth methods & user data
- **AsyncStorage** - Token & user persistence
- **Auto-check** - Restores session on app start

### ✅ Theme System
- **Colors** - Primary, secondary, semantic, grayscale
- **Spacing** - 16-point scale for consistency
- **Typography** - 7 text styles (h1-h4, body, caption)
- **Border Radius** - Predefined radius values

### ✅ Utilities
- **Email Validation** - Regex-based validation
- **Password Validation** - Strength requirements (8+, upper, lower, number)
- **Storage Wrapper** - SafeAsyncStorage with error handling
- **Constants** - Centralized configuration

---

## 📁 Project Structure

```
clearsplit-native/
├── src/
│   ├── components/common/     # Button, Input, ScreenWrapper
│   ├── screens/               # Feature-based screens
│   │   ├── splash/           # Loading/auth check
│   │   ├── auth/             # Login & Register
│   │   └── home/             # Main app screen
│   ├── navigation/            # React Navigation setup
│   ├── store/                # Auth Context & hooks
│   ├── hooks/                # Custom React hooks
│   ├── services/             # API services
│   ├── utils/                # Validation, storage
│   ├── theme/                # Colors, spacing, typography
│   ├── config/               # Constants & config
│   └── types/                # TypeScript type definitions
├── App.tsx                   # Main app entry
├── app.json                  # RN configuration
├── package.json              # Dependencies
├── PROJECT_STRUCTURE.md      # Detailed architecture
├── SETUP_GUIDE.md           # Installation guide
└── FEATURES.md              # Complete features list
```

---

## 🔑 Key Features

### Authentication
```typescript
// Easy login/register
const { login, register, logout, user, isAuthenticated } = useAuth();

// Automatic session check
// Protected navigation based on auth state
// Token persistence with AsyncStorage
```

### Form Components
```typescript
// Pre-built with validation
<Input 
  label="Email"
  error={emailError}
  rightIcon={() => <Icon />}
/>

// Validation utilities included
validateEmail(email)
validatePassword(password)
validateName(name)
```

### Centralized Styling
```typescript
// No inline styles - all StyleSheet
import { colors, spacing, typography } from './src/theme';

const styles = StyleSheet.create({
  container: {
    padding: spacing[16],
    backgroundColor: colors.background,
  },
  text: typography.h1,
});
```

---

## 🚀 Usage Examples

### Test the App
```bash
npm start           # Start Metro
npm run android     # Or npm run ios

# Login with any email and password
Email: test@example.com
Password: Test@123456
```

### Add a New Screen
```typescript
// 1. Create src/screens/myfeature/MyFeatureScreen.tsx
// 2. Use ScreenWrapper for layout
// 3. Add to navigation in src/navigation/RootNavigator.tsx
// 4. Export from src/screens/index.ts
```

### Integrate Real API
```typescript
// Edit src/store/AuthContext.tsx
const login = async (email: string, password: string) => {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  // ... handle response
};
```

### Customize Theme
```typescript
// Edit src/theme/colors.ts
export const colors = {
  primary: '#YOUR_COLOR',      // Your brand color
  secondary: '#YOUR_COLOR',
  // ... update other colors
};
```

---

## 📋 Checklist: Before Production

- [ ] Replace mock API with real backend
- [ ] Update theme colors to match brand
- [ ] Add more screens following the pattern
- [ ] Implement error boundaries
- [ ] Add logging & crash reporting
- [ ] Move tokens to Keychain/Keystore
- [ ] Add unit tests
- [ ] Setup CI/CD pipeline
- [ ] Update app.json with app info
- [ ] Add app icons & splash screen

---

## 🛠 Available Scripts

```bash
npm start              # Start Metro bundler
npm run android        # Run on Android
npm run ios           # Run on iOS
npm run lint          # Lint code
npm test              # Run tests
```

---

## 📦 Dependencies

**Core Dependencies:**
- `react-native` - UI framework
- `@react-navigation/native` - Navigation
- `react-native-safe-area-context` - Safe area
- `@react-native-async-storage/async-storage` - Local storage

**Dev Dependencies:**
- `typescript` - Type safety
- `babel` - Code transpilation
- `jest` - Testing framework

See [package.json](./package.json) for complete list.

---

## 💡 Architecture Highlights

### Functional Components
✅ All components use React hooks (useState, useContext, useEffect)
✅ Functional patterns throughout
✅ No class components

### StyleSheet Only
✅ No inline styles
✅ Centralized styling
✅ Native performance
✅ Consistent design system

### Type Safety
✅ Full TypeScript support
✅ Typed navigation params
✅ Typed context hooks
✅ Type-safe components

### Scalable Structure
✅ Feature-based organization
✅ Clear separation of concerns
✅ Reusable components
✅ Centralized configuration

---

## 🔐 Security Considerations

### Current Implementation
- ✅ Token storage in AsyncStorage
- ✅ Password strength validation
- ✅ Form validation

### Production Upgrades
- Use Keychain (iOS) / Keystore (Android) for tokens
- Implement JWT refresh tokens
- Add certificate pinning
- Implement rate limiting
- Add CSRF protection

---

## 📚 Learning Resources

- [React Native Docs](https://reactnative.dev)
- [React Navigation](https://reactnavigation.org)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [AsyncStorage](https://react-native-async-storage.github.io/)

---

## 🐛 Troubleshooting

### App won't start
```bash
npm start -- --reset-cache
rm -rf node_modules && npm install
```

### Android build fails
```bash
cd android && ./gradlew clean && cd ..
npm run android
```

### iOS build fails
```bash
cd ios && rm -rf Pods && pod install && cd ..
npm run ios
```

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for more troubleshooting.

---

## 🤝 Contributing

This is a starter template. Feel free to customize:
- Add more screens following the existing pattern
- Extend components with new variants
- Integrate your API/backend
- Add your services and hooks

---

## 📄 File Guide

| File/Folder | Purpose |
|-------------|---------|
| `src/components/` | Reusable UI components |
| `src/screens/` | Feature screens |
| `src/navigation/` | Navigation setup |
| `src/store/` | State management |
| `src/hooks/` | Custom hooks |
| `src/services/` | API services |
| `src/utils/` | Utilities & helpers |
| `src/theme/` | Design system |
| `src/config/` | Configuration |
| `App.tsx` | App entry point |
| `SETUP_GUIDE.md` | Installation guide |
| `PROJECT_STRUCTURE.md` | Architecture docs |
| `FEATURES.md` | Complete features |

---

## 🎉 You're All Set!

1. Follow [SETUP_GUIDE.md](./SETUP_GUIDE.md) to install dependencies
2. Run `npm start` and select your platform
3. Test the authentication flow
4. Customize theme and add your screens
5. Integrate with your API backend

**Happy coding! 🚀**

---

## Version

**v1.0.0** - Production-ready boilerplate
- ✅ Complete authentication system
- ✅ Reusable component library
- ✅ Centralized theme system
- ✅ Professional project structure
- ✅ Comprehensive documentation

Built with ❤️ for scalable React Native apps.
