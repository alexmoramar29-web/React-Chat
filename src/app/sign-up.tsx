import { AppButton, AppInput, AppKeyBoard } from '@/components';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import { Alert, Platform, Pressable, Text, View } from 'react-native';
import { useAuth } from '../context/auth-context';

interface RegisterDataType {
  email: string;
  password: string;
  userName: string;
  profileUrl: string;
}

const SignUp = () => {
  const [loading, setLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);  
  const logInData = useRef<RegisterDataType>({email: "", password: "", userName: "", profileUrl: ""});
  const { register } = useAuth();
  const router = useRouter();

  const handleRegister = async () => {
    const data = logInData.current;
    
    if (Object.values(data).some(value => !value.trim())) {
      const msg = "Please fill all the fields";
      Platform.OS === 'web' ? alert(msg) : Alert.alert("Sign Up", msg);
      return;
    }
    else{ setLoading(true); 
          const response = await register(data.email, data.password, data.userName, data.profileUrl);
          setLoading(false);

          if (response?.success === false) { Platform.OS === 'web' ? alert(response.msg) : Alert.alert("Sign Up", response.msg); } 
          else { const successMsg = "Account created successfully! Welcome to the chat.";      
                 if (Platform.OS === 'web') { alert(successMsg); } 
                 else { Alert.alert("Sign Up", successMsg); }
                 router.replace("/home"); 
         }
    }
  };

  return (
    <AppKeyBoard inChat={ false }>
      <StatusBar style="dark"/>
      <View className="flex-1 w-full max-w-sm md:max-w-md self-center justify-start md:justify-center gap-8 pt-8 px-6">
        <View className="items-center w-full">
          <Image source={ require("../../assets/images/register.png") } className="w-full max-w-xs md:max-w-sm h-32 md:h-40" 
            contentFit="contain" transition={ 500 } />
          <Text className="text-3xl md:text-4xl font-bold text-neutral-800 mt-4 text-center">Join Us</Text>
        </View>

        <View className="gap-y-4">
          { previewUrl !== undefined ? (<View className="items-center mb-2">
            <Image source={ {uri: previewUrl as string} }  className="h-24 w-24 rounded-full border-4 border-white shadow-md" contentFit="cover"/>
            </View>) : null }

          <AppInput icon="person" placeholder="Username" onChangeText={ (value: string) => (logInData.current.userName = value) }/>        
          <AppInput icon="mail" placeholder="Email address" keyboardType="email-address" autoCapitalize="none" 
                    onChangeText={ (value: string) => (logInData.current.email = value) }/>
          <AppInput icon="lock" placeholder="Password" secureTextEntry onChangeText={ (value: string) => (logInData.current.password = value) }/>
          <AppInput icon="image" placeholder="Profile Image URL" onChangeText={ (value: string) => { logInData.current.profileUrl = value;
                    value.startsWith('http') ? setPreviewUrl(value) : setPreviewUrl(null); } } onSubmitEditing={ handleRegister }/>
          
          <View className="mt-4">
            <AppButton title="Sign Up" onPress={ handleRegister } loading={ loading }/>
          </View>
        </View>

        <View className="flex-row justify-center items-center pb-10">{/* Footer */}
          <Text className="font-medium text-neutral-500">Already have an account? </Text>
          <Pressable onPress={ () => router.push("/sign-in") } className="active:opacity-50">
            <Text className="font-bold text-primary">Sign In</Text>
          </Pressable>
        </View>
      </View>
    </AppKeyBoard>
  );
};

export default SignUp;