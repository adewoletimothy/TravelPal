import { View , FlatList, StyleSheet, TouchableOpacity} from "react-native";
import {Modal, Text} from "react-native-paper"
import { newsData } from "../data/newsData";
import NewsCard from "../newsCard"
import { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";


export default function News() {
   
    const [selectedNews, setSelectedNews] = useState<any>(null);
    return (
        <SafeAreaView style={styles.container}>
        <FlatList
            data={newsData}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <NewsCard item={item} 
                    onLongPress={setSelectedNews} />)}
                />
            
            <Modal visible={!!selectedNews}>
                <View style={styles.modalList}>
                    <Text style={styles.modalTitle}>
                        {selectedNews?.title}
                    </Text>
                    <Text style={styles.modalContent}>
                        {selectedNews?.content}
                    </Text>
                    <Text style={styles.modalDate}>
                        {selectedNews?.date}
                    </Text>

                    <TouchableOpacity 
                        onPress={()=> setSelectedNews(null)}>
                        <Text>Close</Text>
                    </TouchableOpacity>
                </View>

            </Modal>
        </SafeAreaView>
  );

}

const styles = StyleSheet.create({

    container:{
        backgroundColor: "#88be09",
        padding: 2, 
        flex: 1,
    },
    modalList:{
        flex: 1,
        padding: 16,
        marginTop: 60,
    },
    modalTitle:{
        fontWeight: "bold",
        fontSize: 18,
    },
    modalContent:{
        marginTop: 8,
        fontSize: 16,
    },
    modalDate:{
        marginTop: 8,
        fontSize: 12,
        color: "gray",
    }
})
