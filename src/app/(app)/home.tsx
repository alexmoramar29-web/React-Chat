import { ChatList } from "@/components";
import { FirebaseError } from "firebase/app";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { db } from "../../apis/firebase-config";
import { COLORS } from "../../constants/theme";
import { useAuth, User } from "../../context/auth-context";

const Home = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const { myUser } = useAuth();

  const getUsers = async () => {
    if (myUser?.id === "" || myUser?.id === undefined || myUser?.id === null) { setLoading(false); return; } // = !user?.id
    else {
      try { setLoading(true);
            const usersRef = collection(db, "users");                               
            const qry = query(usersRef, where("userId", "!=", myUser?.id)); //Get all OTHER users data (but me)
            const querySnapshot = await getDocs(qry);
            const fetchedUsers = querySnapshot.docs.map((doc) => ({id: doc.id, ...doc.data()})) as User[];
        
            setUsers(fetchedUsers);
      } 
      catch (error: unknown) {
        if (error instanceof FirebaseError) { console.error("Firestore Error:", error.code, error.message); } 
        else { console.error("Unknown error:", error); }
      } 
      finally { setLoading(false); }
    }
  };

  useEffect(() => { getUsers(); }, [myUser?.id]);

  if (loading === true) {
    return ( 
      <View className="flex-1 bg-background justify-center items-center">
        <ActivityIndicator size="large" color={ COLORS.primary }/>
      </View>
    );
  }
  else { return (<View className="flex-1 bg-background"><ChatList users={ users }/></View>); }
};

export default Home