import { StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native'
import React from 'react'
import { s, } from 'react-native-size-matters'
import { AppColors } from '@/src/styles/colors'

interface SimpleBadgeProps {
  text: string,
  style?: StyleProp<ViewStyle>,
  textStyle?: StyleProp<TextStyle>
}

const SimpleBadge: React.FC<SimpleBadgeProps> = ({ text, style, textStyle }) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.text, textStyle]}>{text}</Text>
    </View>
  )
}

export default SimpleBadge

const styles = StyleSheet.create({
  container: {
    padding: s(6),
    backgroundColor: AppColors.red,
    borderRadius: s(5),
    alignItems: 'center',
    justifyContent: 'center'
  },
  text: {
    color: AppColors.white,
    fontSize: s(14),
    fontWeight: '600',
  }
})