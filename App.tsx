import { useAudioPlaylist, useAudioPlaylistStatus } from 'expo-audio';
import { Button, StyleSheet, Text, View } from 'react-native';

const sources = [
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
];

export default function App() {
  const playlist = useAudioPlaylist({ sources });
  const status = useAudioPlaylistStatus(playlist);

  return (
    <View style={styles.container}>
      <Text testID="status" style={styles.status}>
        {`track ${status.currentIndex + 1}/${status.trackCount}\n` +
          `playing: ${status.playing}\n` +
          `isLoaded: ${status.isLoaded}\n` +
          `isBuffering: ${status.isBuffering}`}
      </Text>
      <Button
        title={status.playing ? 'Pause' : 'Play'}
        onPress={() => (status.playing ? playlist.pause() : playlist.play())}
      />
      <Text style={styles.hint}>Wait 5 s so track 2 preloads, then press Next.</Text>
      <Button title="Next" onPress={() => playlist.next()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  status: { fontFamily: 'monospace', fontSize: 18 },
  hint: { color: '#666' },
});
