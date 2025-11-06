import { Platform, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TabTwoScreen() {
  return (
    <SafeAreaView>
      <View style={[styles.box, { flex: 1, backgroundColor: 'red' }]}>
        <Text style={styles.text}>Box 1</Text>
      </View>
      <View style={[styles.box, { flex: 2, backgroundColor: 'green' }]}>
        <Text style={styles.text}>Box 2</Text>
      </View>
      <View style={[styles.box, { flex: 1, backgroundColor: 'blue' }]}>
        <Text style={styles.text}>Box 3</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Make the container fill the entire screen
    flexDirection: 'row', // Arrange children horizontally
    justifyContent: 'center', // Center items along the main axis
    alignItems: 'center', // Center items along the cross axis
  },
  box: {
    padding: 20,
    margin: 10,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
  },
});

