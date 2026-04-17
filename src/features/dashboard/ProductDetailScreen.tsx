import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Coffee } from '@/src/core/data/repository/product/CoffeeRepository'
import AppSafeView from '@/src/components/views/AppSafeView'
import { useLocalSearchParams } from 'expo-router'
import { useCoffeeById } from '@/src/hooks/coffee'

const ProductDetailScreen = () => {
    const { id } = useLocalSearchParams<{ id: string }>()

  const { data: coffeeData, isLoading, error } = useCoffeeById(id)

  const  [coffee, setCoffee] = useState<Coffee | null>(null)

  useEffect(() => {
    if (coffeeData) {
      setCoffee(coffeeData)
    }
  }, [coffeeData])
  
  if(isLoading) {return <Text>Loading...</Text>}  
  if(error) {return <Text>Error: {error.message}</Text>}  
  
  return (
    <AppSafeView  style={styles.container}>
      <Text>ProductDetailScreen</Text>
      <Text>{coffee?.title}</Text>
    </AppSafeView>
  )
}

export default ProductDetailScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
  }
})