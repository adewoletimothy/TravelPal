import { useRouter } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Image, View, StyleSheet } from "react-native";
import { Text } from "react-native-paper";
import {LinearGradient} from "expo-linear-gradient";




const router = useRouter();

export default function Dashboard() {

    useEffect(() => {
        const timer = setTimeout(() => {
            router.replace("/(tabs)");
        }, 3000);


        return () => clearTimeout(timer);
    }, []);

    
    return(
        <LinearGradient 
            colors={["green", "yellowgreen"]} 
            style={styles.container}
        >
        {/* <View style={styles.container} > */}
            <Image
                source={require('../assets/images/travelPal.png')}
                style={styles.image}
            />
            <Text style={styles.welcomeText}>Always with you, on every journey</Text>
            <Text style={styles.subText}>Safe Travel with real time monitoring</Text>
            <ActivityIndicator size="small"/>
        {/* </View> */}
        
        </LinearGradient>


    );
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#e4e720",
    },
    image:{
        width: 200,
        height: 200,
        // marginBottom: 20,
    },
    welcomeText:{
        fontSize: 22,
        fontWeight: "bold",
        // marginBottom: 30,
        color: "white",
    },
    subText:{
        fontSize: 14,
        color: "white",
        // marginBottom: 20,
    }
});

