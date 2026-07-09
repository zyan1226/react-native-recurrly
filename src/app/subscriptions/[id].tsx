import {Text, View} from "react-native";
import {Link, useLocalSearchParams} from "expo-router";

export default function SubscriptionDetails() {
    const {id} = useLocalSearchParams<{ id: string }>()
    return (
        <View>
            <Text>Subscriptions ID: {id}</Text>
            <Link href='/'>返回</Link>
        </View>
    )
}