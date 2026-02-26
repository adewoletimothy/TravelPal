import AsyncStorage from "@react-native-async-storage/async-storage";

// login/signup store token
export const storeToken = (token: string) => AsyncStorage.setItem("authToken", token);

//check when app starts if token exists
export const getToken =()=> AsyncStorage.getItem("authToken");

//for log out
export const removeToken = () => AsyncStorage.removeItem("authToken");