import { Slot, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { MenuProvider } from "react-native-popup-menu";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthContextProvider, useAuth } from "../context/auth-context";
import "../global.css";

const MainLayout = () => {
  const { isAuthenticated } = useAuth(); // para saber si el usuario esta loggeado o no
  const segments = useSegments(); // tokeniza (o sea quiebra el string en partes [/] para saber en que parte de la app estamos)
  const router = useRouter(); // para navegar
// se ejecuta como un do while cada vez que cambia el estado de autenticacion
  useEffect(() => {
    if (typeof isAuthenticated === 'undefined') { return; } 
    else { const inAppGroup = segments[0] === "(app)"; // no existe usuario y quiere registrarse
           const inAuthGroup = segments[0] === "sign-in" || segments[0] === "sign-up"; // existe usuario y quiere logearse

           if (isAuthenticated === true && inAppGroup === false) { router.replace("/(app)/home"); } // existe usuarioy no esta loggeado
           else if (isAuthenticated === false && inAuthGroup === false) { router.replace("/sign-in"); }  // el usuario no existe y lo manda a pagina de registro
           else {}
    }
  }, [isAuthenticated, segments]);

  return (<Slot />);
}
// context: contexto del estado de los datos
const RootLayout = () => {
  return (
    <SafeAreaProvider>
      <KeyboardProvider statusBarTranslucent navigationBarTranslucent>
        <AuthContextProvider>
          <MenuProvider customStyles={ {backdrop: {backgroundColor: 'transparent'}} }>
            <MainLayout /> 
          </MenuProvider>
        </AuthContextProvider>
      </KeyboardProvider>
    </SafeAreaProvider>
  );
}

export default RootLayout;
