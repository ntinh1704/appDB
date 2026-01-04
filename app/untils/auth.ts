import AsyncStorage from "@react-native-async-storage/async-storage";

const USERS_KEY = "USERS";

export async function registerUser(username: string, password: string) {
  const data = await AsyncStorage.getItem(USERS_KEY);
  const users = data ? JSON.parse(data) : [];

  const exists = users.find((u: any) => u.username === username);
  if (exists) {
    throw new Error("Tài khoản đã tồn tại");
  }

  users.push({ username, password });
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export async function loginUser(username: string, password: string) {
  const data = await AsyncStorage.getItem(USERS_KEY);
  const users = data ? JSON.parse(data) : [];

  const user = users.find(
    (u: any) => u.username === username && u.password === password
  );

  if (!user) {
    throw new Error("Sai tài khoản hoặc mật khẩu");
  }

  return true;
}
