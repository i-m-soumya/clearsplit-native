import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ScreenWrapper, Button } from '../../components';
import { useAuth } from '../../hooks';
import { colors, spacing, typography } from '../../theme';

type Props = {
  navigation: any;
};

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[typography.h1, styles.title]}>Welcome</Text>
          {user && (
            <Text style={[typography.bodySmall, styles.subtitle]}>
              {user.name}
            </Text>
          )}
        </View>

        <View style={styles.content}>
          <Text style={[typography.body, styles.text]}>
            You have successfully logged in to ClearSplit
          </Text>
        </View>

        <View style={styles.footer}>
          <Button label="Logout" onPress={handleLogout} />
        </View>
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    marginBottom: spacing[32],
  },
  title: {
    color: colors.text,
    marginBottom: spacing[8],
    fontWeight: '700' as const,
  },
  subtitle: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: '500' as const,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: spacing[32],
  },
  text: {
    color: colors.textSecondary,
    textAlign: 'center',
  },
  footer: {
    paddingBottom: spacing[8],
  },
});
