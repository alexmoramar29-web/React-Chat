import { ActivityIndicator, View } from 'react-native';
import { COLORS } from '../constants/theme';

const LandingPage = () => {
  return (
    <View className="flex-1 justify-center items-center bg-background">
      <ActivityIndicator size="large" color={ COLORS.primary } />
    </View>
  );
};

export default LandingPage;