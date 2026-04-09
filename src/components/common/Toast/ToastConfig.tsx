import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { ToastConfig } from 'react-native-toast-message';
import { 
  CheckCircle2, 
  XCircle, 
  Info, 
  AlertTriangle 
} from 'lucide-react-native';
import { colors } from '../../../theme/colors';
import { typography } from '../../../theme/typography';
import { spacing } from '../../../theme/spacing';

const { width } = Dimensions.get('window');

const CustomToast = ({ 
  text1, 
  text2, 
  type 
}: { 
  text1?: string; 
  text2?: string; 
  type: 'success' | 'error' | 'info' | 'warning' 
}) => {
  const getStyles = () => {
    switch (type) {
      case 'success':
        return {
          bg: '#F0FDF4',
          border: colors.success,
          Icon: CheckCircle2,
          iconColor: colors.success,
        };
      case 'error':
        return {
          bg: '#FEF2F2',
          border: colors.error,
          Icon: XCircle,
          iconColor: colors.error,
        };
      case 'warning':
        return {
          bg: '#FFFBEB',
          border: colors.warning,
          Icon: AlertTriangle,
          iconColor: colors.warning,
        };
      case 'info':
      default:
        return {
          bg: '#EFF6FF',
          border: colors.info,
          Icon: Info,
          iconColor: colors.info,
        };
    }
  };

  const { bg, border, Icon, iconColor } = getStyles();

  return (
    <View style={[styles.container, { backgroundColor: bg, borderLeftColor: border }]}>
      <View style={styles.iconContainer}>
        <Icon size={24} color={iconColor} strokeWidth={2.5} />
      </View>
      <View style={styles.contentContainer}>
        {text1 && (
          <Text style={styles.title} numberOfLines={1}>
            {text1}
          </Text>
        )}
        {text2 && (
          <Text style={styles.description} numberOfLines={2}>
            {text2}
          </Text>
        )}
      </View>
    </View>
  );
};

export const toastConfig: ToastConfig = {
  success: (props) => (
    <CustomToast 
      type="success" 
      text1={props.text1} 
      text2={props.text2} 
    />
  ),
  error: (props) => (
    <CustomToast 
      type="error" 
      text1={props.text1} 
      text2={props.text2} 
    />
  ),
  info: (props) => (
    <CustomToast 
      type="info" 
      text1={props.text1} 
      text2={props.text2} 
    />
  ),
  warning: (props) => (
    <CustomToast 
      type="warning" 
      text1={props.text1} 
      text2={props.text2} 
    />
  ),
};

const styles = StyleSheet.create({
  container: {
    width: width - spacing[24] * 2,
    flexDirection: 'row',
    padding: spacing[16],
    borderRadius: 12,
    marginTop: spacing[40],
    backgroundColor: colors.white,
    borderLeftWidth: 6,
    // Premium Shadow
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  iconContainer: {
    marginRight: spacing[12],
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.gray[900],
    marginBottom: 2,
  },
  description: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.gray[600],
  },
});
