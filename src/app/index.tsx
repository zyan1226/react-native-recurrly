import { splashPattern } from "@/constans/images";
import { useRouter } from "expo-router";
import { styled } from "nativewind";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function Onboarding() {
  const router = useRouter();

  const handleStartUse = () => {
    router.replace("/(tabs)/home");
  };

  return (
    <SafeAreaView className="bg-accent flex-1">
      <Image
        resizeMode="contain"
        source={splashPattern}
        className="w-full flex-1"
      />
      <View className="w-full items-center gap-4 px-10">
        <Text className="text-4xl font-bold text-white">理清你的订阅支出</Text>
        <Text className="text-white">一站式管理你的所有订阅</Text>
        <TouchableOpacity
          className="mb-10 w-full items-center rounded-full bg-white py-4"
          onPress={handleStartUse}
        >
          <Text className="font-medium">立即开始</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
