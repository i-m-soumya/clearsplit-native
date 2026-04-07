import React from 'react';
import { StyleSheet, Text, ActivityIndicator, View } from 'react-native';
import { ScreenWrapper } from '../../components';
import { colors, spacing, typography } from '../../theme';

export const SplashScreen: React.FC = () => {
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
