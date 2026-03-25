import { AppButton, AppInput, AppKeyBoard } from '@/components';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import { Alert, Platform, Pressable, Text, View } from 'react-native';
import { useAuth } from '../context/auth-context';

const SignIn = () => {
  const router = useRouter();
  const logInData = useRef({email: "", password: ""});
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleLogIn = async () => {
    const { email, password } = logInData.current;
    
    if (email === "" || password === "") {

      const msg = "Please fill all the fields";
      Platform.OS === 'web' ? alert(msg) : Alert.alert("Sign In", msg);
      return;
    }
    else { setLoading(true);
           const response = await login(email, password);
           setLoading(false);

           if (response?.success === false) { Platform.OS === 'web' ? alert(response.msg) : Alert.alert("Sign In", response.msg); } 
           else { router.replace("/home"); }
    }
  };

  return (
    <AppKeyBoard inChat={ false }>
      <StatusBar style="dark" />
      <View className="flex-1 w-full max-w-sm md:max-w-md self-center justify-start md:justify-center gap-10 pt-10 px-6">          
        <View className="items-center w-full">
          <Image source={ require("../../assets/images/login.png") }  className="w-full max-w-xs md:max-w-md h-40 md:h-64"
                 contentFit="contain" transition={ 500 } />
          <Text className="text-3xl md:text-4xl font-bold text-neutral-800 mt-6 text-center">Welcome Back</Text>
        </View>

        <View className="gap-y-4">
          <AppInput icon="mail" placeholder="Email" keyboardType="email-address" autoCapitalize="none" 
                    onChangeText={ (value: string) => (logInData.current.email = value) } returnKeyType="next" />
          <AppInput icon="lock" placeholder="Password" secureTextEntry onChangeText={ (value: string) => (logInData.current.password = value) } 
                    returnKeyType="done" onSubmitEditing={ handleLogIn } />          
          <View className="mt-2">
            <AppButton title="Sign In" onPress={ handleLogIn } loading={ loading } />
          </View>
        </View>

        <View className="flex-row justify-center items-center pb-10">{/* Footer */}
          <Text className="font-medium text-neutral-500">Don't have an account? </Text>
          <Pressable onPress={ () => router.push("/sign-up") }className="active:opacity-50">
            <Text className="font-bold text-primary">Sign Up</Text>
          </Pressable>
        </View>
      </View>   
    </AppKeyBoard>
  );
};

export default SignIn;