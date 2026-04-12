import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { ScreenWrapper, Button, Input, GoogleButton } from '../../components';
import { useAuth } from '../../hooks';
import { colors, spacing, typography } from '../../theme';
import { validateEmail } from '../../utils';

type Props = {
  navigation: any;
};

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const { login, googleLogin } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!validateEmail(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    if (!password) {
      Alert.alert('Error', 'Please enter your password');
      return;
    }

    try {
      setLoading(true);
      await login(email, password);
    } catch (error: any) {
      // Error is already handled by apiClient with a toast
      console.error('Login Failed:', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setGoogleLoading(true);
      await googleLogin();
    } catch (error: any) {
      if (error.code !== 'ASYNC_OP_IN_PROGRESS') {
        // Only log, as apiClient/authService handles user-facing errors
        console.error('Google Login Error:', error);
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <ScreenWrapper>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[typography.h1, styles.title]}>ClearSplit</Text>
          <Text style={[typography.body, styles.subtitle]}>
            Split expenses, stay clear
          </Text>
        </View>

        <View style={styles.form}>
          <Input
            label="Email"
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            error={emailError}
            editable={!loading && !googleLoading}
          />

          <Input
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            error={passwordError}
            editable={!loading && !googleLoading}
            rightIcon={() => (
              <Text style={styles.eyeIcon}>
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </Text>
            )}
            onRightIconPress={() => setShowPassword(!showPassword)}
          />

          <Button
            label="Continue"
            onPress={handleLogin}
            loading={loading}
            disabled={loading || googleLoading}
          />
        </View>

        <View style={styles.divider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>or</Text>
          <View style={styles.dividerLine} />
        </View>

        <View style={styles.socialLogin}>
          <GoogleButton
            onPress={handleGoogleLogin}
            disabled={loading || googleLoading}
          />
        </View>

        <View style={styles.footer}>
          <Text style={typography.bodySmall}>Don't have an account? </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Register')}
            disabled={loading || googleLoading}
          >
            <Text style={[typography.bodySmall, styles.link]}>Register</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  header: {
    marginBottom: spacing[48],
  },
  title: {
    color: colors.text,
    marginBottom: spacing[8],
    fontWeight: '700' as const,
  },
  subtitle: {
    color: colors.textSecondary,
  },
  form: {
    marginBottom: spacing[24],
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing[20],
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    marginHorizontal: spacing[12],
    color: colors.textSecondary,
    fontSize: 12,
  },
  socialLogin: {
    marginBottom: spacing[24],
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing[16],
  },
  link: {
    color: colors.primary,
    fontWeight: '600' as const,
  },
  eyeIcon: {
    fontSize: 16,
  },
});
