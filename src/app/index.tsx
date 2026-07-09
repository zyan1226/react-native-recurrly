import {View} from "react-native";
import {useRouter} from "expo-router";
import {useEffect} from "react";

export default function Index() {
    const  router = useRouter();

    useEffect(() => {
        router.replace("/(tabs)/home");
    }, [router]);

    return (
        <View className="bg-background">

        </View>
    );
}