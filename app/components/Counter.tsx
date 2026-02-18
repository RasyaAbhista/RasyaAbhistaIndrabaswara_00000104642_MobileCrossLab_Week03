import { View, Text, Button, StyleSheet } from "react-native";

type CounterProps = {
  value: number;
  handleIncrement: () => void;
  handleDecrement: () => void;
  handlePassValue: () => void;
};

export default function Counter({
  value,
  handleIncrement,
  handleDecrement,
  handlePassValue,
}: CounterProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.value}>{value}</Text>

      <Button title="INCREMENT" onPress={handleIncrement} />
      <Button title="DECREMENT" onPress={handleDecrement} />
      <Button title="PASS VALUE" onPress={handlePassValue} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 10,
  },
  value: {
    fontSize: 24,
  },
});
