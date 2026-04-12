import Toast from 'react-native-toast-message';

export const toast = {
  success: (message: string, description?: string) => {
    Toast.show({
      type: 'success',
      text1: message,
      text2: description,
      position: 'top',
    });
  },
  error: (message: string, description?: string) => {
    Toast.show({
      type: 'error',
      text1: message,
      text2: description,
      position: 'top',
    });
  },
  info: (message: string, description?: string) => {
    Toast.show({
      type: 'info',
      text1: message,
      text2: description,
      position: 'top',
    });
  },
  warn: (message: string, description?: string) => {
    Toast.show({
      type: 'warning',
      text1: message,
      text2: description,
      position: 'top',
    });
  },
};
