import { useTheme } from '@react-navigation/native';
import { Text, TextProps } from 'react-native';

interface AppTextProps extends TextProps { // from 'myFonts'
  variant?: 'regular' | 'medium' | 'bold' | 'heavy';
}

export const AppText = ({ variant = 'regular', style, ...props }: AppTextProps) => {
  const { colors, fonts } = useTheme(); //Looks up the ThemeProvider set @ _layout

  return ( <Text style={ [{ color: colors.text }, fonts[variant], style] } {...props} /> );
}