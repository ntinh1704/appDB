import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Home</Text>
      <Button title="Dashboard" onPress={() => router.push("/dashboard")} />
      <View style={styles.button}>
        <Button title="Đăng nhập" onPress={() => router.push("/login")} />
        <Button title="Đăng ký" onPress={() => router.push("/register")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 50,
    gap: 10,
  },
  text: {
    fontSize: 20,
    fontWeight: 600,
  },
  button: {
    flexDirection: "row",
    gap: 10,
  },
});
