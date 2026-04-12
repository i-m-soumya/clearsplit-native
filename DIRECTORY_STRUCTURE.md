# 📂 Project Directory Structure

## Complete File Tree

```
clearsplit-native/
│
├── 📄 App.tsx                          Main app component with providers
├── 📄 app.json                         React Native configuration
├── 📄 babel.config.js                  Babel configuration
├── 📄 tsconfig.json                    TypeScript configuration
├── 📄 jest.config.js                   Jest testing configuration
├── 📄 metro.config.js                  Metro bundler configuration
├── 📄 package.json                     Dependencies (updated with RN deps)
├── 📄 index.js                         App entry point
│
├── 📚 DOCUMENTATION
├── 📄 GETTING_STARTED.md               Quick start & overview
├── 📄 SETUP_GUIDE.md                   Installation & troubleshooting
├── 📄 PROJECT_STRUCTURE.md             Architecture details
├── 📄 FEATURES.md                      Complete features list
├── 📄 .env.example                     Environment variables template
│
├── 📁 src/                             Source code root
│
│   ├── 📄 index.ts                     Central exports file
│
│   ├── 📂 components/                  Reusable UI components
│   │   ├── 📄 index.ts                 Component exports
│   │   └── 📂 common/                  Common/shared components
│   │       ├── 📄 Button.tsx           Primary/secondary button
│   │       ├── 📄 Input.tsx            Form input with validation
│   │       ├── 📄 ScreenWrapper.tsx    Safe area + padding layout
│   │       └── 📄 index.ts             Component exports
│
│   ├── 📂 screens/                     Feature-based screens
│   │   ├── 📄 index.ts                 Screen exports
│   │   │
│   │   ├── 📂 splash/                  Splash/loading screen
│   │   │   ├── 📄 SplashScreen.tsx     Logo + loader
│   │   │   └── 📄 index.ts
│   │   │
│   │   ├── 📂 auth/                    Authentication flow
│   │   │   ├── 📄 LoginScreen.tsx      Email & password login
│   │   │   ├── 📄 RegisterScreen.tsx   New user registration
│   │   │   └── 📄 index.ts
│   │   │
│   │   └── 📂 home/                    Main app screens
│   │       ├── 📄 HomeScreen.tsx       Home/dashboard
│   │       └── 📄 index.ts
│
│   ├── 📂 navigation/                  Navigation setup
│   │   ├── 📄 RootNavigator.tsx        Auth-based route orchestrator
│   │   └── 📄 index.ts
│
│   ├── 📂 store/                       State management (Context API)
│   │   ├── 📄 AuthContext.tsx          Auth state & context provider
│   │   └── 📄 index.ts
│
│   ├── 📂 hooks/                       Custom React hooks
│   │   ├── 📄 useAuth.ts               Auth state access hook
│   │   └── 📄 index.ts
│
│   ├── 📂 services/                    API & external services
│   │   ├── 📄 authService.ts           Auth API calls
│   │   └── 📄 index.ts
│
│   ├── 📂 theme/                       Design system
│   │   ├── 📄 colors.ts                Color palette
│   │   ├── 📄 spacing.ts               Spacing & border radius
│   │   ├── 📄 typography.ts            Text styles
│   │   └── 📄 index.ts
│
│   ├── 📂 utils/                       Utility functions
│   │   ├── 📄 validation.ts            Form validation helpers
│   │   ├── 📄 storage.ts               AsyncStorage wrapper
│   │   └── 📄 index.ts
│
│   ├── 📂 config/                      Configuration
│   │   ├── 📄 constants.ts             App constants
│   │   ├── 📄 styles.ts                Global styles
│   │   └── 📄 index.ts
│
│   └── 📂 types/                       TypeScript definitions
│       ├── 📄 navigation.ts            Navigation type definitions
│       └── 📄 index.ts
│
├── 📁 android/                         Android native code
│   ├── build.gradle
│   ├── gradle.properties
│   ├── settings.gradle
│   └── app/ (app-specific Android code)
│
├── 📁 ios/                             iOS native code
│   ├── Podfile
│   ├── clearsplit/ (app-specific iOS code)
│   └── clearsplit.xcodeproj/
│
└── 📁 __tests__/                       Test files
    └── App.test.tsx
```

## File Statistics

- **Total TypeScript Files**: 31
- **Components**: 4 (1 wrapper + 3 reusable)
- **Screens**: 4 (splash, login, register, home)
- **Navigation Files**: 1 (RootNavigator)
- **Theme Files**: 3 (colors, spacing, typography)
- **Utility Files**: 2 (validation, storage)
- **Service Files**: 1 (authService)
- **Type Definition Files**: 2
- **Configuration Files**: 2
- **Documentation Files**: 4

## Folder Organization

### By Responsibility
- **Components**: UI building blocks
- **Screens**: Feature implementations
- **Navigation**: App flow control
- **Store**: State management
- **Services**: External communication
- **Theme**: Design system
- **Utils**: Helper functions

### By Size
- **Largest**: `src/screens/` (4 screens)
- **Medium**: `src/components/` (3 reusable components)
- **Small**: `src/hooks/`, `src/services/`, `src/config/`

### By Frequency of Change
- **Often**: Screens, components
- **Sometimes**: Services, utils
- **Rarely**: Theme, navigation, types

## Quick File Lookup

### Need to change colors?
→ `src/theme/colors.ts`

### Need to add a screen?
→ `src/screens/yourfeature/YourScreen.tsx`

### Need to create a component?
→ `src/components/common/YourComponent.tsx`

### Need to add validation?
→ `src/utils/validation.ts`

### Need to change API endpoint?
→ `src/config/constants.ts`

### Need to modify auth flow?
→ `src/store/AuthContext.tsx`

### Need to add a navigation route?
→ `src/navigation/RootNavigator.tsx`

## Dependency Graph

```
App.tsx
  ├── AuthProvider (store/AuthContext.tsx)
  │   └── useAuth (hooks/useAuth.ts)
  │
  ├── RootNavigator (navigation/RootNavigator.tsx)
  │   ├── SplashScreen (screens/splash/)
  │   ├── LoginScreen (screens/auth/)
  │   │   ├── Button (components/common/Button)
  │   │   └── Input (components/common/Input)
  │   │
  │   ├── RegisterScreen (screens/auth/)
  │   │   ├── Button
  │   │   └── Input
  │   │
  │   └── HomeScreen (screens/home/)
  │       └── Button
  │
  └── All components use
      ├── Theme (theme/)
      ├── Utils (utils/)
      └── Types (types/)
```

## Adding New Features

### Pattern 1: New Screen
```
1. Create src/screens/feature/ folder
2. Create src/screens/feature/FeatureScreen.tsx
3. Export in src/screens/feature/index.ts
4. Export in src/screens/index.ts
5. Add to navigation in src/navigation/RootNavigator.tsx
```

### Pattern 2: New Component
```
1. Create src/components/common/YourComponent.tsx
2. Export in src/components/common/index.ts
3. Use in anywhere via: import { YourComponent } from 'src/components'
```

### Pattern 3: New Service
```
1. Create src/services/yourService.ts
2. Export in src/services/index.ts
3. Use in screens/components via: import { yourService } from 'src/services'
```

### Pattern 4: New State/Hook
```
1. Create context in src/store/YourContext.tsx
2. Create hook in src/hooks/useYour.ts
3. Export in src/hooks/index.ts
4. Wrap App with provider in App.tsx
```

## Best Practices For This Structure

✅ **Keep Components Small** - Max 200 lines per component
✅ **Use Index Files** - Cleaners imports with barrel exports
✅ **Follow Naming** - Components are PascalCase, utils are camelCase
✅ **One Responsibility** - Each file has single purpose
✅ **TypeScript First** - Always use types
✅ **StyleSheet** - Never inline styles
✅ **Consistent Patterns** - Follow existing patterns for new code

## Scaling Guidelines

### Under 10 Screens
- Keep all screens in `src/screens/`
- Use this structure as-is

### Under 100 Screens
- Group screens by feature: `src/screens/auth/`, `src/screens/profile/`, etc.
- Create feature-specific components: `src/components/auth/`, etc.

### Over 100+ Screens
- Use monorepo or module federation
- Consider separate modules per feature
- Implement code splitting

---

**This structure is optimized for scalability and maintainability!**
