import { Octicons } from '@expo/vector-icons';
import { useRef, useState } from 'react';
import { Platform, Pressable, Text, TextInput, View } from 'react-native';
import { COLORS } from '../../constants/theme';

export const AppInput = ({ label, icon, containerClassName, ...props }: any) => {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<TextInput>(null);

  const handlePress = () => { inputRef.current?.focus(); };

  return (
    <View className={ w-full mb-4 ${containerClassName} }>
      { label !== "" ? (<Text className={ text-sm font-bold mb-2 ml-1 ${isFocused ? 'text-primary' : 'text-neutral-500'} }>{label}</Text>) : null }
      <Pressable onPress={ handlePress } className={ `flex-row items-center w-full h-14 px-4 bg-white rounded-brand border-2 
      ${isFocused ? 'border-primary' : 'border-neutral-200'}` }>
      { icon !== undefined ? <Octicons name={ icon } size={ 20 } color={ isFocused ? COLORS.primary : COLORS.muted }/> : null }        
        <TextInput ref={ inputRef } className="flex-1 text-base font-medium text-neutral-800 ml-3 h-full" placeholderTextColor={ COLORS.muted }
                   onFocus={ () => setIsFocused(true) } onBlur={ () => setIsFocused(false) } cursorColor={ COLORS.primary }
                   style={ Platform.OS === 'web' ? { outlineStyle: 'none', // @ts-ignore
                   cursor: 'text' } : {} } { ...props }/>
      </Pressable>
    </View>
  );
};