import React from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Text to Video 🎬</Text>
      <Text>حوّل أفكارك إلى فيديوهات بالذكاء الاصطناعي</Text>
      <TextInput
        style={styles.input}
        placeholder="اكتب وصف الفيديو هنا..."
        multiline
      />
      <Button title="إنشاء الفيديو" onPress={() => alert('قريباً!')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101020',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  title: {
    fontSize: 28,
    color: 'white',
    marginBottom: 20
  },
  input: {
    backgroundColor: 'white',
    width: '100%',
    padding: 15,
    margin: 20,
    borderRadius: 10
  }
});
