import { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import { COLORS } from '../../constants/theme';

interface AppKeyBoardProps {
  children: ReactNode;
  inChat?: boolean;
}

export const AppKeyBoard = ({ children, inChat = false }: AppKeyBoardProps) => {
  if (inChat === true) {
    return ( <KeyboardAvoidingView behavior={ Platform.OS === 'ios' ? 'padding' : undefined }
              keyboardVerticalOffset={ Platform.OS === 'ios' ? 90 : 0 } style={ {flex: 1, backgroundColor: COLORS?.background || '#F8FAFC'} }>
             <View style={{ flex: 1 }}>{children}</View></KeyboardAvoidingView>);
  }
  else { return (<ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">{children}</ScrollView>); }
};