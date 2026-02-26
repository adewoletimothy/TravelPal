import { KeyboardAvoidingView, View, StyleSheet,  } from "react-native";
import { Button, Text, TextInput, useTheme } from "react-native-paper";
import { useState } from "react";
import { Link, useRouter } from "expo-router";
import { useAuth } from "@/src/context/auth-context";
 



export default function SignUp() {

    const theme = useTheme();
    
    const router = useRouter();

    const[firstName, setFirstName] = useState<string>("");
    const[lastName, setLastName] = useState<string>("");
    const[email, setEmail] = useState<string>("");
    const[password, setPassword] = useState<string>("");
    const[error, setError] = useState<string | null>(null);
    
    const[isLoading, setIsLoading] = useState<boolean>(true);
    const {signUp} = useAuth();
    
    
    
    const nameRegex = /^[A-Za-z]+$/;
    
    
    const handleSignUp = ()=> {
    
        if(!firstName || !lastName || !email || !password){
            setError("Please fill in all fields.");
            return;
        }
        if(!nameRegex.test(firstName) || !nameRegex.test(lastName)){
            setError("Names can only contain alphabetic characters.");
            return;
        }
        if(!email.match(/\S+@\S+\.\S+/)){
            setError("Please enter a valid email address.");
            return;
        }
        
        if(password.length < 6){
            setError("Password must be at least 6 characters long.");
            return;
        }
        setError(null);

        const register = async ()=>{
            try{
                setIsLoading(true);
                setError("");

                console.log(setError)
                const errorMessage = await signUp(firstName, lastName, email, password);
                if(!errorMessage){
                    router.replace("/(tabs)");
                }else{
                    setError(errorMessage);
                    console.log(errorMessage)
                }
            }finally{
                setIsLoading(false);
            }
        }
        register();
    }


    return(
    
        <KeyboardAvoidingView style={styles.container} behavior="padding">
            <View>
                <Text style={styles.title}>
                    Create Account
                </Text>
                
                <TextInput 
                    label="First name"
                    autoCapitalize="none"
                    mode="flat"
                    keyboardType="email-address"
                    placeholder="First name"
                    theme={{
                    colors: {
                        onSurfaceVariant: "#032e14",  
                        primary: "#033616", 
                    }
                }}
                    
                    style={styles.inputContainer}
                    onChangeText={setFirstName}
                ></TextInput>

                <TextInput 
                    label="Last name"
                    autoCapitalize="none"
                    mode="flat"
                    keyboardType="email-address"
                    placeholder="Last name"
                    theme={{
                    colors: {
                        onSurfaceVariant: "#032e14",  
                        primary: "#033616", 
                    }
                }}
                    style={styles.inputContainer}
                    onChangeText={setLastName}
                ></TextInput>

                <TextInput 
                    label="Email"
                    autoCapitalize="none"
                    mode="flat"
                    keyboardType="email-address"
                    placeholder="example@gmail.com"
                    theme={{
                    colors: {
                        onSurfaceVariant: "#032e14",  
                        primary: "#033616", 
                    }
                }}
    
                    style={styles.inputContainer}
                    onChangeText={setEmail}
                ></TextInput>

                <TextInput
                    label="Password"
                    secureTextEntry
                    mode="flat"
                    placeholder="*********"
                    theme={{
                    colors: {
                        onSurfaceVariant: "#032e14",  
                        primary: "#033616", 
                    }
                }}
    
                    style={styles.inputContainer}
                    onChangeText={setPassword}
                ></TextInput>

                 {error && <Text style={{color:"red", marginBottom:10}}>{error}</Text>}

                <Button mode="contained" onPress={handleSignUp} style={styles.buttonContainer}>
                    Sign Up
                </Button>

                <Link href="/auth/signIn" style={styles.link}> Already have an account? Sign in</Link>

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




