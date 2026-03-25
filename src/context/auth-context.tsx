import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { auth, db } from "../apis/firebase-config";
import { getFriendlyErrorMessage } from "../apis/firebase-error-handlers";

export interface User {
  id: string;     //Doc id
  userId: string; //userId field
  email: string;
  userName?: string;
  profileUrl?: string;
}

interface AuthResponse { // Used as the return type for the DB access Promises (log-in, log-out, register)
  success: boolean;
  msg?: string;
  data?: any;
}

interface AuthContextType { //relevant global variables and functions within this Data Context
  myUser: User | null;
  isAuthenticated: boolean | undefined;
  login: (email: string, password: string) => Promise<AuthResponse>;
  logout: () => Promise<AuthResponse>;
  register: (email: string, password: string, userName: string, profileUrl: string) => Promise<AuthResponse>;
}

//@ custom function that helps expose context's elements
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) { throw new Error("useAuth must be used within an AuthContextProvider"); }
  else { }
  return context;
};

//Custom component used //@ root _layout.tsx
interface AuthContextProvProps { //Allows to wrap my MainLayout with this context (inherit)
  children: ReactNode;
}

export const AuthContextProvider = ({ children }: AuthContextProvProps) => {
  const [myUser, setMyUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | undefined>(undefined);

  useEffect(() => {
    const unSub = onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser !== null) { //current user LOG IN data
          try { const docRef = doc(db, "users", firebaseUser.uid); //fetch current user profile data
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                  const myUserData = docSnap.data();
                  let myUserDTO: User = { id: firebaseUser.uid, userId: firebaseUser.uid, email: firebaseUser.email || "",  
                                          userName: myUserData.userName || "", profileUrl: myUserData.profileUrl || "" };
                  setMyUser(myUserDTO);
                } 
                else { console.error("No such document in Firestore for UID:", firebaseUser.uid); }
                setIsAuthenticated(true);
          }
          catch (error) {
            console.error("Firestore Error:", error);
            setMyUser(null);
            setIsAuthenticated(false);
          }
        }
        else { setMyUser(null);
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
     
          await setDoc(doc(db, "users", uid), {userName: userName, profileUrl: profileUrl, email: email.trim(), userId: uid, createdAt: new Date().toISOString()});
          return { success: true, data: response.user };
    }
    catch (error) { return {success: false, msg: getFriendlyErrorMessage(error)}; }
  };

  const sessionStatus = useMemo(() => ({myUser, isAuthenticated, login, logout, register}), [myUser, isAuthenticated]); // self calculated variable

  return (<AuthContext.Provider value={ sessionStatus }>{ children }</AuthContext.Provider>);
};