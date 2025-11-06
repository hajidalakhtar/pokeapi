import React, {useEffect, useState} from 'react'
import { ActivityIndicator, Image, Text, TouchableOpacity, View } from 'react-native'
import { useLocalSearchParams, router } from 'expo-router'

type Detail = {
  id: number
  name: string
  image: string
}

export default function PokemonDetail() {
  const params = useLocalSearchParams() as { id?: string }
  const id = params.id

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [pokemon, setPokemon] = useState<Detail | null>(null)

  useEffect(() => {
    if (!id) return

    setError(null)
    setLoading(true)

    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then(res => {
        if (!res.ok) throw new Error(String(res.status))
        return res.json()
      })
      .then(json => {
        setPokemon({
          id: json.id,
          name: json.name,
          image: json.sprites?.front_default ?? '',
        })
      })
      .catch((err: any) => {
        setError(err?.message ?? 'fetch error')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [id])

  return (
    <View className="flex-1 p-4 bg-white items-center">
      <TouchableOpacity className="self-start mb-4" onPress={() => router.back()}>
        <Text className="text-blue-600">← Back</Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : error ? (
        <Text className="text-red-600">Error: {error}</Text>
      ) : pokemon ? (
        <View className="items-center">
          {pokemon.image ? (
            <Image source={{uri: pokemon.image}} className="w-40 h-40 mb-4" />
          ) : (
            <View className="w-40 h-40 mb-4 bg-gray-200 rounded" />
          )}
          <Text className="text-2xl font-bold capitalize">#{pokemon.id} {pokemon.name}</Text>
        </View>
      ) : (
        <Text className="text-gray-500">No data</Text>
      )}
    </View>
  )
}
