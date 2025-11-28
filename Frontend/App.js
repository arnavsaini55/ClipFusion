import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Headers from './Components/Headers/Headers';
import Button from './Components/Button/Button';
import { TouchableOpacity } from 'react-native'

export default function App() {
  return (
    <View style={styles.container}>
      <Headers 
        titles="ClipFusionApp"
        colors="purple"
        type="primary" 
      />

      <Text>Welcome to ClipFusion! Your video editing companion.</Text>
      <StatusBar style="auto" />
      <Button title = "things getting started" colors="purple" onPress={() => alert('Button pressed')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});