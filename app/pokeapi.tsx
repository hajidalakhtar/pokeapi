import React, { useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, Image, Text, TouchableOpacity, View } from 'react-native'
import { router } from 'expo-router'

type RawPokemon = {
    name: string
    url: string
}

type Pokemon = {
    id: number
    name: string
    image: string
}

export default function PokeapiPage() {
    const [loading, setLoading] = useState<boolean>(true)
    const [items, setItems] = useState<Pokemon[]>([])
    const [error, setError] = useState<string | null>(null)

    async function loadPokemon() {
        try {
            setError(null)
            setLoading(true)
            const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=150')
            if (!res.ok) throw new Error(String(res.status))
            const json = await res.json()
            const results: RawPokemon[] = json.results || []
            const mapped: Pokemon[] = results
                .map(r => {
                    const m = r.url.match(/\/pokemon\/(\d+)\/?$/)
                    const id = m ? Number(m[1]) : NaN
                    return {
                        id,
                        name: r.name,
                        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
                    }
                })
                .filter(p => !Number.isNaN(p.id))
            setItems(mapped)
        } catch (err: any) {
            setError(err?.message ?? 'fetch error')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
         loadPokemon()
    }, [])

    function renderItem({ item }: { item: Pokemon }) {
        return (
            <TouchableOpacity
                className="flex-1 m-2 bg-gray-100 rounded-xl items-center p-3 min-w-[140px]"
                activeOpacity={0.8}
                onPress={() => router.push(`/pokeapi/${item.id}` as any)}
            >
                {item.image ? (
                    <Image source={{ uri: item.image }} className="w-24 h-24 mb-2" />
                ) : (
                    <View className="w-24 h-24 mb-2 bg-gray-200 rounded" />
                )}
                <Text className="capitalize font-semibold">#{item.id} {item.name}</Text>
            </TouchableOpacity>
        )
    }

    return (
        <View className="flex-1 p-4 bg-white">
            <Text className="text-xl font-bold mb-2">PokéAPI — Pokémon</Text>

            {loading ? (
                <View className="flex-1 items-center justify-center">
                    <ActivityIndicator size="large" />
                </View>
            ) : error ? (
                <View className="flex-1 items-center justify-center">
                    <Text className="text-crimson mb-3">Error: {error}</Text>
                    <TouchableOpacity onPress={loadPokemon} className="px-4 py-2 bg-blue-600 rounded">
                        <Text className="text-white font-semibold">Retry</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <FlatList
                    data={items}
                    keyExtractor={i => String(i.id)}
                    renderItem={renderItem}
                    numColumns={2}
                    contentContainerStyle={{ paddingBottom: 24 }}
                    ListEmptyComponent={<Text className="text-center mt-10 text-gray-500">No Pokémon available</Text>}
                />
            )}
        </View>
    )
}

