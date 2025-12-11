import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "black",
      }}
    >
      <Text
      style={{
        color: "white",
        fontSize: 16
      }}
      >This is my first time creating mobile application</Text>
    </View>
  );
}
