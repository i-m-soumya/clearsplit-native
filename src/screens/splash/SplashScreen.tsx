import React, { useEffect } from 'react';
import { StyleSheet, Text, ActivityIndicator, View } from 'react-native';
import { ScreenWrapper } from '../../components';
import { colors, spacing, typography } from '../../theme';
import apiClient from '../../services/apiClient';
import { toast } from '../../services/toastService';

export const SplashScreen: React.FC = () => {
  useEffect(() => {
    const checkServerHealth = async () => {
      try {
        const response = await apiClient.get('/health');
        if (response.status === 200) {
          console.log('Server is healthy');
        }
      } catch (error) {
        console.error('Server health check failed:', error);
        toast.error(
          'Service Unavailable', 
          'We are experiencing technical difficulties. Please try again later.'
        );
      }
    };

    checkServerHealth();
  }, []);

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={[typography.h1, styles.title]}>ClearSplit</Text>
        <ActivityIndicator
          size="large"
          color={colors.primary}
          style={styles.loader}
        />
        <Text style={[typography.bodySmall, styles.subtitle]}>
          Loading...
        </Text>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: colors.primary,
    marginBottom: spacing[24],
    fontWeight: '700' as const,
  },
  loader: {
    marginBottom: spacing[16],
  },
  subtitle: {
    color: colors.textSecondary,
  },
});
