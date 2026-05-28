import { StyleSheet, Text, View, Pressable } from 'react-native';

import useCounter from './useCounter';

export default function App() {
  const { count, increment, decrement } = useCounter(11);
  return (
    <View style={styles.container}>
      <Text>{count}</Text>
      <Pressable onPress={increment}>
        <Text style={{ backgroundColor: 'green', padding: 10 }}>increment</Text>
      </Pressable>

      <Pressable onPress={decrement}>
        <Text style={{ backgroundColor: 'blue', padding: 10 }}>decrement</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    gap: 10,
    padding: 8,
  },
});
