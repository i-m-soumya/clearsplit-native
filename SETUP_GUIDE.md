# 🚀 ClearSplit React Native - Setup & Getting Started

## Quick Start

### 1. Install Dependencies
```bash
# Using npm
npm install

# Using yarn
yarn install
```

### 2. Select Your Setup Method

#### Option A: React Native CLI (Android & iOS Debugger)
```bash
# Start the Metro bundler
npm start

# In another terminal - Android
npm run android

# OR - iOS
npm run ios
```

#### Option B: Expo (If using Expo)
```bash
npx expo start
```

### 3. Verify Installation
The app should display:
1. **Splash Screen** (initial load)
2. **Login Screen** (redirects here)
3. Test email: `test@example.com`
4. Test password: `Test@123`

---

## Project Features Ready to Use

### ✅ Authentication System
- **Login Screen**: Email & password with validation
- **Register Screen**: Full registration with password confirmation
- **Auth Context**: Global auth state management
- **Protected Navigation**: Automatic routing based on auth status
- **Local Storage**: Persists auth tokens & user data

### ✅ Reusable Components
- **Button**: Primary/secondary variants with loading state
- **Input**: Form input with validation errors & password toggle
- **ScreenWrapper**: Safe area + standard padding layout

### ✅ Theme System
- Centralized colors, spacing, typography
- Easy to customize
- Consistent across all screens

### ✅ Form Validation
- Email validation
- Password strength rules (8+ chars, uppercase, lowercase, number)
- Real-time error messages

---

## File Locations Quick Reference

| Feature | Location |
|---------|----------|
| App Entry Point | `App.tsx` |
| Navigation Logic | `src/navigation/RootNavigator.tsx` |
| Auth State | `src/store/AuthContext.tsx` |
| Screens | `src/screens/{splash,auth,home}/` |
| Components | `src/components/common/` |
| Styling | `src/theme/` |
| Config | `src/config/` |
| Utilities | `src/utils/` |

---

## Common Tasks

### Test Login Flow
```bash
npm start
npm run android  # or npm run ios
```
1. App shows Splash screen
2. Redirects to Login
3. Enter any valid email & password
4. Shows Home screen with logout button

### Add a New Screen
```bash
# 1. Create folder
mkdir src/screens/newfeature

# 2. Create component
# src/screens/newfeature/NewFeatureScreen.tsx
import React from 'react';
import { ScreenWrapper } from '../../components';
import { colors, typography } from '../../theme';

export const NewFeatureScreen = () => (
  <ScreenWrapper>
    {/* Your content */}
  </ScreenWrapper>
);

# 3. Export from index.ts
# src/screens/newfeature/index.ts
export { NewFeatureScreen } from './NewFeatureScreen';

# 4. Add to src/screens/index.ts
export { NewFeatureScreen } from './newfeature';

# 5. Add to navigation
# src/navigation/RootNavigator.tsx
<Stack.Screen name="NewFeature" component={NewFeatureScreen} />
```

### Customize Theme
Edit `src/theme/colors.ts`:
```typescript
export const colors = {
  primary: '#6366F1',      // Change to your brand color
  secondary: '#EC4899',
  // ... other colors
};
```

### Add API Integration
Create `src/services/yourService.ts`:
```typescript
import { API_BASE_URL } from '../config/constants';

export const yourService = {
  getdata: async () => {
    const response = await fetch(`${API_BASE_URL}/endpoint`);
    return response.json();
  },
};
```

Use in screens/components:
```typescript
import { yourService } from '../services';

// In component
useEffect(() => {
  yourService.getdata().then(data => console.log(data));
}, []);
```

---

## Troubleshooting

### Metro Bundler Issues
```bash
npm start -- --reset-cache
```

### Android Build Issues
```bash
cd android && ./gradlew clean && cd ..
npm run android
```

### iOS Build Issues
```bash
cd ios && rm -rf Pods Podfile.lock && pod install && cd ..
npm run ios
```

### Dependencies Not Found
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port Already in Use (8081)
```bash
# Kill the process using port 8081
lsof -ti:8081 | xargs kill -9
# or on Windows
netstat -ano | findstr :8081
taskkill /PID <PID> /F
```

---

## Next Steps

1. **Replace Mock Auth**: Update `src/store/AuthContext.tsx` with real API calls
2. **Add More Screens**: Follow the pattern in `src/screens/auth/LoginScreen.tsx`
3. **Custom Styling**: Update `src/theme/colors.ts` with your brand colors
4. **API Integration**: Create services in `src/services/` for your backend
5. **Global State**: Add more contexts in `src/store/` as needed
6. **Environment Variables**: Copy `.env.example` to `.env` and configure

---

## Scripts

```bash
npm start              # Start Metro bundler
npm run android        # Run on Android device/emulator
npm run ios           # Run on iOS simulator
npm run lint          # Run ESLint
npm test              # Run Jest tests
```

---

## Production Build

### Android
```bash
cd android
./gradlew assembleRelease
# APK will be at android/app/build/outputs/apk/release/
```

### iOS
```bash
cd ios
xcodebuild -scheme clearsplit -configuration Release -derivedDataPath build
# App will be in ios/build/
```

---

## Structure Overview

```
clearsplit-native/
├── src/
│   ├── components/      # Reusable UI components
│   ├── screens/         # Feature screens
│   ├── navigation/      # Navigation setup
│   ├── store/          # State management (Context)
│   ├── services/       # API & external services
│   ├── hooks/          # Custom React hooks
│   ├── utils/          # Helper functions
│   ├── theme/          # Design system
│   └── config/         # App configuration
├── App.tsx             # Main app component
├── app.json            # App configuration
├── package.json        # Dependencies
└── PROJECT_STRUCTURE.md # Detailed structure docs
```

---

## Need Help?

- **React Native Docs**: https://reactnative.dev
- **React Navigation**: https://reactnavigation.org
- **AsyncStorage**: https://react-native-async-storage.github.io/async-storage

Happy coding! 🎉
