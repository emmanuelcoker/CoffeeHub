import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { AppColors } from '@/src/styles/colors'
import { sharedPaddingHorizontal } from '@/src/styles/sharedStyle'
import AppSafeView from '@/src/components/views/AppSafeView'

const favorites = () => {
  return (
    <AppSafeView style={styles.container}>
      <Text>favorites</Text>
    </AppSafeView>
  )
}

export default favorites

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AppColors.white,
        padding: sharedPaddingHorizontal
    }
})