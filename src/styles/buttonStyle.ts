import { StyleSheet } from 'react-native';
import AppColors from '../theme/colors';

const buttonStyles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: AppColors.PRIMARY,
    height: 65,
    margin: 5,
    borderRadius: 8,
  },
  title: { fontSize: 30, color: AppColors.WHITE },
});

export { buttonStyles };
