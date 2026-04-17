import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { AppColors } from '@/src/styles/colors'
import { sharedPaddingHorizontal } from '@/src/styles/sharedStyle'
import App from '..'
import AppSafeView from '@/src/components/views/AppSafeView'

const cart = () => {
  return (
    <AppSafeView style={styles.container}>
      <Text>Cart</Text>
    </AppSafeView>
  )
}

export default cart

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AppColors.white,
        padding: sharedPaddingHorizontal
    }
})