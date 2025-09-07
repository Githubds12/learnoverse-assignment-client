import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import YoutubeIframe from 'react-native-youtube-iframe';

export default function PlayerScreen({ route }) {
  // Get the videoId passed from the ListScreen
  const { videoId } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <YoutubeIframe
          videoId={videoId}
          height={300}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
  },
});