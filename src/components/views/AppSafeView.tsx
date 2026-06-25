import {
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  View,
  ViewStyle
} from 'react-native'
import React, { useState } from 'react'
import { IS_ANDROID } from '../../constants/constants'
import { AppColors } from '../../styles/colors'

interface AppSafeViewProps {
  children: React.ReactNode
  style?: ViewStyle, 
  isScrollable?: boolean,
  onRefresh?: () => Promise<void>
}

const AppSafeView = ({ children, style , isScrollable = false, onRefresh = async () => {} }: AppSafeViewProps) => {
  const [refreshing, setRefreshing] = useState(false)

  const handleRefresh = async () => {
    setRefreshing(true)
    await onRefresh()
    setRefreshing(false)
  }
  
  return (
    <SafeAreaView style={styles.safeArea}>
      {isScrollable ? (
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
        >
          <View style={[styles.container, style]}>{children}</View>
        </ScrollView>
      ) : (
        <View style={[styles.container, style]}>{children}</View>
      )}
    </SafeAreaView>
  )
}


export default AppSafeView

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: AppColors.white,
    paddingTop: IS_ANDROID ? StatusBar.currentHeight || 0 : 0
  },
  container: {
    flex: 1
  }
})
