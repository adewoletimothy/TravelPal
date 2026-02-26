import { View, Text,  } from "react-native";
import { TextInput } from "react-native-paper";
import { FontAwesome5 } from "@expo/vector-icons";
import { useState } from "react";


export default function Destination() {

        const [destination, setDestination] = useState<string>("");

    return(
        <View>  
            <TextInput 
                label ="Destination"
                autoCapitalize="none"
                mode="flat"
                keyboardType="default" 
                onChangeText= {setDestination}
                placeholder="Enter destination"> 
            </TextInput>
            <FontAwesome5 name="search" size={20} color="#fff" />
            
        </View>
    );
}