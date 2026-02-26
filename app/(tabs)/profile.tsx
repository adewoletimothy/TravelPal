import { View , StyleSheet, Image} from "react-native";
import { Button , Text} from "react-native-paper";
import { useAuth } from "@/src/context/auth-context";
import { use } from "react";
import { SafeAreaView } from "react-native-safe-area-context";




export default function Profile() {

    const {signOut} = useAuth();
    const { user } = useAuth();
    return(
        <SafeAreaView style={styles.container}>
            <Text>
                Full Name: {user?.firstName} {user?.lastName}
            </Text>
            <Button mode="outlined" onPress={signOut} icon={"logout"} style={styles.buttonContainer}>
        {" "}
        Sign out{" "}

      </Button>
        </SafeAreaView>
    );

}



const styles = StyleSheet.create({
    container:{
        flex: 1,
        padding: 20,
    },

    buttonContainer:{
        marginTop: 200,
        bottom: 20,
        alignSelf: "center",
        width: 150,
    }

}
);