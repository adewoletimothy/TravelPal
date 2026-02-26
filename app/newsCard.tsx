import { View , StyleSheet, TouchableOpacity} from "react-native";
import {Text} from "react-native-paper"


export default function NewsCard ({item, onLongPress}:any){

    return(
        <TouchableOpacity onLongPress={onLongPress}>

    <View style={styles.container}>
        <Text style= {styles.title}>{item.title}</Text>
        <Text numberOfLines={3} style= {styles.content}>{item.content}</Text>
        <Text style= {styles.date}>{item.date}</Text> 
    </View>
    
    </TouchableOpacity>
    );
}

const styles = StyleSheet.create({

    container:{
        backgroundColor: "#fff",
        padding: 16,
        marginVertical: 8,
        marginHorizontal: 12,
        borderRadius: 10,
        elevation: 2,

    },
    title:{
        fontWeight: "bold",
        fontSize: 16,
        marginBottom: 6,

    },
    content:{
        marginBottom: 8,

    },
    date:{
        fontSize: 12,
        color: "gray",

    }


})