import React from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  ViewProps,
} from 'react-native';
import { colors, spacing } from '../../theme';

interface ScreenWrapperProps extends ViewProps {
  children: React.ReactNode;
  noPadding?: boolean;
  noPaddingTop?: boolean;
  noPaddingBottom?: boolean;
}

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  children,
  noPadding = false,
  noPaddingTop = false,
  noPaddingBottom = false,
  style,
  ...props
}) => {
  return (
    <SafeAreaView style={[styles.safeArea, style]}>
      <View
        style={[
          styles.container,
          noPadding && styles.noPadding,
          noPaddingTop && styles.noPaddingTop,
          noPaddingBottom && styles.noPaddingBottom,
        ]}
        {...props}
      >
        {children}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing[16],
    paddingVertical: spacing[16],
  },
  noPadding: {
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  noPaddingTop: {
    paddingTop: 0,
  },
  noPaddingBottom: {
    paddingBottom: 0,
  },
});
