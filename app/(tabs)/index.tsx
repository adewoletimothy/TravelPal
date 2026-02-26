import { Link } from "expo-router";
 import { Button, useTheme } from "react-native-paper";
import { Text, View, StyleSheet, TouchableOpacity, FlatList, ScrollView} from "react-native";
import { useAuth } from "@/src/context/auth-context";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import  {FontAwesome5} from "@expo/vector-icons";



export default function Travel() {

  const { user } = useAuth();


  const destinations = ("/screens/destination");

  return (
     
    <SafeAreaView style={styles.container}>
      <LinearGradient 
        colors={[ "#228B22", "#c5da09"]} 
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.welcomeBox}>
        <Text style={styles.welcomeText}>Welcome, {user?.firstName || "Guest"}!</Text>
        {/* <Text style={styles.subWelcomeText}>Where are we going to today?</Text> */}
      </LinearGradient>

       
    <Text style={styles.navText}>Quick Navigation</Text>
      <View style={styles.buttonContainer}> 

      <LinearGradient
        colors={["#32CD32", "#7CFC00"]}
        start={{ x: 1, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.buttonGradient}
        
      >
        <FontAwesome5 name="bus" size={40} color="#fff" />
        
        <Text style={styles.text} >Bus</Text>
        
      </LinearGradient>  

      <LinearGradient
        colors={["#32CD32", "#7CFC00"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.buttonGradient}
      >
        <FontAwesome5 name="bicycle" size={40} color="#fff" />
        <Text style={styles.text}>Bike</Text>
      </LinearGradient>

      <LinearGradient
        colors={["#32CD32", "#7CFC00"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.buttonGradient}
      >
        <FontAwesome5 name="walking" size={40} color="#fff" />
        <Text style={styles.text}>Walking</Text>
      </LinearGradient>

      <LinearGradient
        colors={["#32CD32", "#7CFC00"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.buttonGradient}
      >
        <FontAwesome5 name="train" size={40} color="#fff" />
        <Text style={styles.text}>Train</Text>
      </LinearGradient>

    </View> 

        
  </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: { // container for the entire screen
    flex: 1, 
    padding: 20,
    justifyContent: "flex-start",
    alignItems: "flex-start", 
    backgroundColor: "#ffffff",
  },
  buttonContainer:{ // container for the buttons. how they will be arranged 
    // marginTop: 20,
    width: "100%",  
    display: "flex", 
    flexDirection: "row",  
    flexWrap: "wrap",
    justifyContent: 'space-between', 
    alignItems: "center",
  }, 
   text: { // text in the buttons
    color: '#fff',
    marginTop: 8,
    fontSize: 16,
    fontWeight: '600',
  },
  navButton:{ // for quick navigation buttons. car, bus etc. How each will look like
    width: 100,
    height: 20,
    backgroundColor: "green",
    borderRadius: 10, 
    justifyContent: "center",
    alignItems: "center", 
  },
  welcomeText:{ // for welcome text
    fontSize: 25,
    fontWeight: "bold",
    color: "white", 
    padding: 10,
    width: "100%",
    height: 100,
  },
  welcomeBox:{ // for welcome rectangle/container
    width: "100%",
    height: 120,
    borderRadius: 10,
  },
  subWelcomeText:{ //for the sub welcome text
    fontSize: 14,
    color: "white", 
    padding: 10, 
    width: "100%", 
    height: 100, 
  },
  buttonGradient: { //handles the individual button and gradient. car, bus etc
    paddingVertical: 30,
    alignItems: 'center',
    width: "48%", 
    aspectRatio: 1,
    borderRadius: 15,
    justifyContent: "center",
    marginBottom: 20,
  },
  navText:{ //for Quick navigation
    fontSize: 20,
    fontWeight: "bold",
    fontStyle: "italic",
    padding: 10,
  }, 
  
});

 