import { Tabs } from "expo-router"; 
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import { AuthProvider } from "@/src/context/auth-context";



export default function TabsLayout(){
    return(

         <Tabs screenOptions={{
            tabBarActiveTintColor: "green",
            tabBarInactiveTintColor: "gray",
            headerStyle: {backgroundColor: "yellowgreen"},
            headerShadowVisible: true,
            headerShown: false,
        
            tabBarStyle: {
                backgroundColor: "yellowgreen",
                borderTopWidth: 0,
                elevation: 0,
                shadowOpacity: 0,
            }
            }}>
            <Tabs.Screen name="index" options={{title:"Travel", tabBarIcon: () => <Ionicons name="bus" size={24} color="green" />}}/>
            <Tabs.Screen name="history" options={{title:"Travel history", tabBarIcon: () => <MaterialCommunityIcons name="history" size={24} color="green" />}}/>
            <Tabs.Screen name="news" options={{title:"Route Update", tabBarIcon: () => <FontAwesome6 name="newspaper" size={24} color="green" />}}/>
            <Tabs.Screen name="profile" options={{title:"Profile", tabBarIcon: () => <MaterialIcons name="account-circle" size={24} color="green" />}}/>
        </Tabs>
 
    );
}