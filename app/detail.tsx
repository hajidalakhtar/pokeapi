import { useLocalSearchParams } from "expo-router";
import { Text } from "react-native-paper"
import data from "../data.json"
import { SafeAreaView } from "react-native-safe-area-context";
export default function Detail() {
    const params = useLocalSearchParams();
    const foodID = params?.id;
    const food = data.foods.find(item => item.id === foodID);

    return (
        <SafeAreaView>
            <Text>{food?.name}</Text>
            <Text>{food?.region}</Text>
        </SafeAreaView>
    )
}