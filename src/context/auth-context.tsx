import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore"; // docs de base de datos no relacional
import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { auth, db } from "../apis/firebase-config"; // abre la conexion con firebase para usarla en toda la app
import { getFriendlyErrorMessage } from "../apis/firebase-error-handlers";

export interface User {
  id: string;     //Doc id 
  userId: string; //userId field
  email: string;
  userName?: string;
  profileUrl?: string;
}

interface AuthResponse { //respuesta de la base de datos a las funciones de autenticacion
  success: boolean;
  msg?: string;
  data?: any;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean | undefined;
  login: (email: string, password: string) => Promise<AuthResponse>;
  logout: () => Promise<AuthResponse>; 
  register: (email: string, password: string, userName: string, profileUrl: string) => Promise<AuthResponse>;
}

interface AuthContextProvProps {
  children: ReactNode;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);  // gran variable que administra todo el contexto

export const AuthContextProvider = ({ children }: AuthContextProvProps) => { // todo lo que necesite lo voy a tomar dentro de children
  const [user, setUser] = useState<User | null>(null); // useState es una variable global que cada vez que cambia se vuelve a renderizar la app
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    const unSub = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser !== null) {
          try { const docRef = doc(db, "users", firebaseUser.uid);
                const docSnap = await getDoc(docRef);


                let userDao: User = {id: firebaseUser.uid, userId: firebaseUser.uid, email: firebaseUser.email || "",
                                     userName: firebaseUser.displayName || "", profileUrl: firebaseUser.photoURL || ""};


                if (docSnap.exists()) { userDao = {...userDao, ...docSnap.data() as User }; }
                else { }
                setUser(userDao);
                setIsAuthenticated(true);
          }
          catch (error) {
            console.error("Firestore Error:", error);
            setUser(null);
            setIsAuthenticated(false);
          }
        }
        else { setUser(null);
               setIsAuthenticated(false);
        }
    });
    return unSub;
  }, []);
  
  const login = async (email: string, password: string): Promise<AuthResponse> => {
    try { await signInWithEmailAndPassword(auth, email.trim(), password);
          return { success: true };
    } 
    catch (error) { return { success: false, msg: getFriendlyErrorMessage(error) }; }
  };

  const logout = async (): Promise<AuthResponse> => {
    try { await signOut(auth);
          return { success: true };
    } 
    catch (error) { return { success: false, msg: getFriendlyErrorMessage(error) }; }
  };

  const register = async (email: string, password: string, userName: string, profileUrl: string): Promise<AuthResponse> => {
    try { const response = await createUserWithEmailAndPassword(auth, email.trim(), password);
          const uid = response.user.uid;
      
          await setDoc(doc(db, "users", uid), {userName, profileUrl, email: email.trim(), userId: uid, createdAt: new Date().toISOString()});
          return { success: true, data: response.user };
    } 
    catch (error) { return {success: false, msg: getFriendlyErrorMessage(error)}; }
  };

  const value = useMemo(() => ({user, isAuthenticated, login, logout, register}), [user, isAuthenticated]);  // self calculated variable

  return (<AuthContext.Provider value={value}>{ children }</AuthContext.Provider>);
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) { throw new Error("useAuth must be used within an AuthContextProvider"); }
  else { }
  return context;
};