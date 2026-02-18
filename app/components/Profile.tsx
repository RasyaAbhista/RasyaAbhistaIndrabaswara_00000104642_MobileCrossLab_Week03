import { View, Text, StyleSheet } from "react-native";

type ProfileProps = {
  name: string;
  age: number;
};

export default function Profile({ name, age }: ProfileProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Halo nama ku, {name}!</Text>
      <Text style={styles.text}>Umur ku, {age} tahun</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: 15,
  },
  text: {
    fontSize: 14,
  },
});
