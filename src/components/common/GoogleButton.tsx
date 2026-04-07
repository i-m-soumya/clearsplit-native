import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, ViewStyle, Image } from 'react-native';
import { colors, spacing, typography } from '../../theme';

interface GoogleButtonProps {
  onPress: () => void;
  disabled?: boolean;
  style?: ViewStyle;
  label?: string;
}

export const GoogleButton: React.FC<GoogleButtonProps> = ({ 
  onPress, 
  disabled = false, 
  label = 'Sign in with Google',
  style 
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[styles.button, style, disabled && styles.disabled]}
      activeOpacity={0.8}
    >
      <View style={styles.iconContainer}>
        <Image
          source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.png' }}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Elevation for Android
    elevation: 3,
    marginBottom: spacing[24],
  },
  disabled: {
    opacity: 0.5,
  },
  iconContainer: {
    marginRight: 12,
  },
  logo: {
    width: 20,
    height: 20,
  },
  text: {
    color: '#3C4043',
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'System', // Closest to Roboto on iOS/Android if not available
  },
});
