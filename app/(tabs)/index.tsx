import { Platform, StyleSheet, Text, Button, Image, View, Pressable, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useState } from 'react';

export default function HomeScreen() {
  const [text, setText] = useState('');

  return (
    <SafeAreaView>
      <Text style={{ color: "red", fontSize: 24 }}>Hello, world!</Text>
      <Text style={{ color: "red", fontSize: 34 }}>Hello, world!</Text>
      <Text style={{ color: "red", fontSize: 44 }}>Hello, world!</Text>


      <Button title="Press me" onPress={() => alert('Button pressed!')} color={"red"} />

      <Image source={require('@/assets/images/icon.png')} style={{ width: 100, height: 100 }} />

      <Image source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} style={{ width: 100, height: 100 }} />

      <View style={{ marginTop: 20, backgroundColor: "red", width: 100, height: 100 }}>
      </View>

      <View style={styles.bulat}>
      </View>


      <Button title="Move to explore" onPress={() => { router.push('/explore') }} color={"green"} />


      <Pressable onPress={() => alert('Pressable pressed!')} style={{ padding: 10, backgroundColor: 'yellow', marginTop: 20 }}>
        <Text style={{ color: "red" }}>Im pressable!</Text>
      </Pressable>


      <TextInput
        style={{ borderWidth: 1, borderColor: 'gray', padding: 10, marginTop: 20 }}
        onChangeText={setText}
        value={text}
      />
      <Text>{text}</Text>






    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  bulat: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'blue',
  }
});
