import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { ScreenWrapper, Button, Input } from '../../components';
import { useAuth } from '../../hooks';
import { colors, spacing, typography } from '../../theme';
import { authService } from '../../services/authService';
import { toast } from '../../services/toastService';

const TIMER_SEQUENCE = [30, 45, 60, 90]; // seconds

export const VerifyEmailScreen: React.FC = () => {
  const { updateUserVerified } = useAuth();
  
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIMER_SEQUENCE[0]);
  const [timerIndex, setTimerIndex] = useState(0);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    startTimer(TIMER_SEQUENCE[0]);
    return () => clearTimer();
  }, []);

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const startTimer = (duration: number) => {
    clearTimer();
    setTimeLeft(duration);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearTimer();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleVerify = async () => {
    if (!otp || otp.length < 4) {
      toast.error('Invalid OTP', 'Please enter a valid OTP code.');
      return;
    }

    try {
      setLoading(true);
      const response = await authService.verifyEmail(otp);
      if (response.success || response.message === 'Email verified successfully') {
        toast.success('Success', 'Email verified successfully!');
        await updateUserVerified();
      }
    } catch (error) {
      // Error is handled by apiClient interceptor, so we just catch it here
      console.error('OTP verification failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (timeLeft > 0) return;

    try {
      setResending(true);
      await authService.resendOTP();
      toast.success('OTP Resent', 'A new code has been sent to your email.');
      
      const nextIndex = Math.min(timerIndex + 1, TIMER_SEQUENCE.length - 1);
      setTimerIndex(nextIndex);
      startTimer(TIMER_SEQUENCE[nextIndex]);
      setOtp('');
    } catch (error) {
      console.error('OTP resend failed:', error);
    } finally {
      setResending(false);
    }
  };

  return (
    <ScreenWrapper>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[typography.h1, styles.title]}>Verify Email</Text>
          <Text style={[typography.body, styles.subtitle]}>
            Please enter the OTP sent to your email to verify your account.
          </Text>
        </View>

        <View style={styles.form}>
          <Input
            label="OTP Code"
            placeholder="Enter OTP"
            value={otp}
            onChangeText={setOtp}
            keyboardType="numeric"
            maxLength={6}
            editable={!loading}
            autoFocus={true}
          />

          <Button
            label="Verify Email"
            onPress={handleVerify}
            loading={loading}
            disabled={loading || otp.length < 4}
            style={styles.verifyButton}
          />
        </View>

        <View style={styles.footer}>
          <Text style={typography.bodySmall}>Didn't receive the code? </Text>
          {timeLeft > 0 ? (
            <Text style={[typography.bodySmall, styles.timerText]}>
              Resend in {timeLeft}s
            </Text>
          ) : (
            <Text
              style={[typography.bodySmall, styles.link, resending && styles.disabledText]}
              onPress={resending ? undefined : handleResend}
            >
              Resend OTP
            </Text>
          )}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: spacing[48],
  },
  header: {
    marginBottom: spacing[48],
    alignItems: 'center',
  },
  title: {
    color: colors.text,
    marginBottom: spacing[8],
    fontWeight: '700' as const,
    textAlign: 'center',
  },
  subtitle: {
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: spacing[16],
  },
  form: {
    marginBottom: spacing[32],
  },
  verifyButton: {
    marginTop: spacing[16],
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
  timerText: {
    color: colors.textSecondary,
    fontWeight: '600' as const,
  },
  disabledText: {
    opacity: 0.5,
  },
});
