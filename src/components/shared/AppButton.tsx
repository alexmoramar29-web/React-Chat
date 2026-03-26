import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { COLORS } from '../../constants/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export const AppButton = ( { title, onPress, loading = false, disabled = false, variant = 'primary', className = "" }: ButtonProps) => {
  const isDisabled = disabled || loading;
  const contentColor = variant === 'primary' ? 'white' : COLORS.primary;

  return (
    <Pressable onPress={ onPress } disabled={ isDisabled } className={ `w-full h-14 rounded-brand flex-row items-center justify-center 
        ${variant === 'primary' ? 'bg-primary' : 'bg-neutral-200'} ${isDisabled ? 'opacity-40' : 'active:opacity-80 shadow-md shadow-primary/30'}
        ${className}` }>
    { loading === true ? (<View className="flex-row items-center gap-x-2">
      <ActivityIndicator color={contentColor} size="small" /></View>) 
    : (<Text className={text-lg font-bold tracking-tight ${variant === 'primary' ? 'text-white' : 'text-neutral-800'}}>{ title }</Text>) }
    </Pressable>
  );
};