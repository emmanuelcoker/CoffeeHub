import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AppSafeView from '@/src/components/views/AppSafeView'
import { AppColors } from '@/src/styles/colors'
import { sharedPaddingHorizontal } from '@/src/styles/sharedStyle'

const notification = () => {
  return (
    <AppSafeView style={styles.container}>
      <Text>Notification</Text>
    </AppSafeView>
  )
}

export default notification

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: AppColors.white,
        padding: sharedPaddingHorizontal
    }
})