import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, Image, TouchableOpacity, SafeAreaView } from 'react-native';
import axios from 'axios';

// IMPORTANT: Replace this with your computer's local IP address
const SERVER_URL = 'http://10.84.244.26:5000/videos'; 

export default function ListScreen({ navigation }) {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await axios.get(SERVER_URL);
        setVideos(response.data);
      } catch (error) {
        console.error("Failed to fetch videos:", error);
      }
    };
    fetchVideos();
  }, []);

  const renderVideoItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.itemContainer}
      onPress={() => navigation.navigate('Player', { videoId: item.id })}
    >
      <Image 
        source={{ uri: item.snippet.thumbnails.medium.url }} 
        style={styles.thumbnail} 
      />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.snippet.title}</Text>
        <Text style={styles.channel}>{item.snippet.channelTitle}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Learnoverse Videos</Text>
      <FlatList
        data={videos}
        renderItem={renderVideoItem}
        keyExtractor={(item) => item.id}
      />
    </SafeAreaView>
  );
}

// Styles are the same as before
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f0f0',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 15,
    },
    itemContainer: {
        flexDirection: 'row',
        padding: 10,
        marginVertical: 5,
        marginHorizontal: 10,
        backgroundColor: '#fff',
        borderRadius: 8,
        elevation: 2,
    },
    thumbnail: {
        width: 120,
        height: 90,
        borderRadius: 4,
    },
    textContainer: {
        flex: 1,
        marginLeft: 10,
        justifyContent: 'center',
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
    },
    channel: {
        fontSize: 14,
        color: 'gray',
        marginTop: 4,
    },
});