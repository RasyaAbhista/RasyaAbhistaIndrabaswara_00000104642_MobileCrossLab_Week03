import { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import Counter from "./components/Counter";
import Profile from "./components/Profile";

export default function Index() {
  const [count, setCount] = useState(0);
  const [nameInput, setNameInput] = useState("");

  const [finalName, setFinalName] = useState("Anonymous");
  const [finalAge, setFinalAge] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  const handlePassValue = () => {
    setFinalName(nameInput.trim() === "" ? "Anonymous" : nameInput);
    setFinalAge(count);
  };

  return (
    <View style={styles.container}>
      <Profile name={finalName} age={finalAge} />

      <Counter
        value={count}
        handleIncrement={handleIncrement}
        handleDecrement={handleDecrement}
        handlePassValue={handlePassValue}
      />

      <TextInput
        style={styles.input}
        placeholder="Input your name here"
        value={nameInput}
        onChangeText={setNameInput}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "black",
    width: 180,
    padding: 8,
    marginTop: 12,
  },
});
