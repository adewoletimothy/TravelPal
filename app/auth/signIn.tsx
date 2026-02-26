import { KeyboardAvoidingView, View, StyleSheet } from "react-native";
import { Text, TextInput, Button, useTheme } from "react-native-paper";
import { useState } from "react";
import { useAuth } from "@/src/context/auth-context";
import { Link, useRouter } from "expo-router";


export default function SignIn() {
    
    const theme = useTheme();

    const [loading, setLoading] = useState<boolean>(false);
     
    const[email, setEmail] = useState<string>("");
    const[password, setPassword] = useState<string>("");
    
    const [error, setError] = useState<string | null>(null);
    const {signIn} = useAuth();
    
    const router = useRouter();
    
    
    const handleSignIn = async ()=> {
        if(!email || !password){
            setError("Please fill in all fields")
            return;
        }
        if(email.indexOf("@") === -1){
            setError("Please enter a valid email address.");
            return ;
        }
                
        if(password.length < 6){
            setError("Password must be at least 6 characters long.");
            return;
        }
        setError(null);
        
        const login = async ()=>{
            try{
                setLoading(true);
                setError("");

                const errorMessage = await signIn(email, password);
                if(!errorMessage){
                    router.replace("/(tabs)");
                }else{
                    setError(errorMessage);
                }
            }finally{
                setLoading(false);
            }
        }
        login();
    }
    
    return(
    
        <KeyboardAvoidingView style={styles.container} behavior="padding">
            <View>
                <Text style={styles.title}>
                    Welcome Back!
                </Text>
                <TextInput 
                    label="Email"
                    autoCapitalize="none"
                    mode="flat"
                    keyboardType="email-address"
                    placeholder="example@gmail.com"
                    onChangeText={setEmail}
                    theme={{
                    colors: {
                        onSurfaceVariant: "#032e14",  
                        primary: "#033616", 
                    }
                }}
    
                    style={styles.inputContainer}
                ></TextInput>
                <TextInput
                    label="Password"
                    secureTextEntry
                    mode="flat"
                    placeholder="*********"
                    onChangeText={setPassword}
                    theme={{
                    colors: {
                        onSurfaceVariant: "#032e14",  
                        primary: "#033616", 
                    }
                }}


    
                    style={styles.inputContainer}
                ></TextInput>

                <Button mode="contained" onPress={handleSignIn} style={styles.buttonContainer}>
                    Sign In
                </Button>
                <Link href="/auth/signUp" style={styles.link}> Don't have an account? Sign up </Link>
            </View>
        </KeyboardAvoidingView>
    );
}
    
    const styles= StyleSheet.create( {

    container:{
        flex: 1,
        justifyContent: "center",
        padding: 20,
        marginTop: -100,
        backgroundColor: "#66666",
    },
    title:{
        textAlign: "center",
        marginBottom: 20,
        fontSize: 30,
        fontWeight: "bold",
    },
    inputContainer:{
        marginBottom: 15,
        backgroundColor: "#44a105",
        marginTop: 10, 
        borderRadius: 5,
    },
    buttonContainer:{
        marginTop: 10,
        backgroundColor: "#092509c2",
        padding: 5,
        marginStart: 30,
        marginEnd: 30,
    },
    link:{
        marginTop: 15,
        textAlign: "center",
    }
    });




