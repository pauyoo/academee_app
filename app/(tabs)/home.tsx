import { Link } from "expo-router";
import {
  Image,
  Text,
  View
} from "react-native";

export default function Index() {
  return (
    <View className="flex-1 bg-primary">
      <Text className="text-[10px] text-green-400 font-bold"></Text>
      
   {/* <Image
    source={require("../assets/images/logo.png")}
    style={{ width: 300, height: 100, alignSelf: "center" }}
  /> 
*/}
      <Text className="text-5xl font-black text-blue-600 self-center tracking-tighter">
        {"\n"}
        Academee.{" "}
      </Text>

      {/*  <View className="flex-1">
        <View className="absolute bottom-10 right-6">
          <Link href="../(auth)/login">
            <Text className="text-blue-600 font-bold">Login</Text>
          </Link>
        </View>
      </View>
      <View className="absolute bottom-10 left-6">
        <Link href="/(auth)/login">
          <Text className="text-blue-600 font-bold">Sign Up</Text>
        </Link>
      </View> */}
    </View> 
  );
}
