import { Text, Card } from "react-native-paper"
import { View, Image, FlatList } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import foodJSON from "../data.json"
import { useEffect, useState } from "react"
import { Item } from "react-native-paper/lib/typescript/components/Drawer/Drawer"
import { Link } from "expo-router"
export default function Home() {
    const [foodData, setFoodData] = useState<any>([])
    useEffect(() => {
        try {
            setFoodData(foodJSON.foods)
        } catch (e) {
            console.log("Error loading food data:", e);
        }
    }, [])

    const renderFood = ({ item }: { item: any }) => (
        <View style={{ flex: 1, margin: 8 }}>
            <Link
                href={{
                    pathname: '/detail',
                    params: { id: item.id },
                }}
            >
                <Card
                    style={{
                        height: "auto",
                        backgroundColor: '#fff',
                    }}
                >
                    <View style={{ margin: 8 }}>
                        <Image
                            source={{ uri: item.image }}
                            style={{
                                width: '100%',
                                height: 120,
                                resizeMode: 'cover',
                                borderRadius: 8,
                            }}
                        />
                    </View>
                    <Card.Content style={{ paddingTop: 8 }}>
                        <Text
                            variant="titleMedium"
                            style={{
                                fontWeight: 'bold',
                                textAlign: 'center',
                                marginBottom: 4,
                            }}
                        >
                            {item.name}
                        </Text>
                        <Text
                            variant="bodySmall"
                            style={{
                                textAlign: 'center',
                                color: '#666',
                            }}
                        >
                            {item.description}
                        </Text>
                    </Card.Content>
                </Card>
            </Link>
        </View>
    )

    return (
        <SafeAreaView>
            <View style={{ padding: 16 }}>
                <Text className="text-red-500" variant="headlineMedium" style={{ textAlign: 'center', marginBottom: 16, fontWeight: 'bold' }}>Makanan Khas Indonesia</Text>
            </View>

            <View >
                <Text className="text-sm font-bold">
                    Welcome to Nativewind!asdasd
                </Text>
            </View>
            <FlatList
                data={foodData}
                renderItem={renderFood}
                keyExtractor={(Item) => Item.id}
                numColumns={2}
                contentContainerStyle={{ paddingBottom: 10 }}
                showsVerticalScrollIndicator={false}
            />

        </SafeAreaView>
    )
}

