import { StyleSheet, Text, View, ViewStyle } from 'react-native'
import React from 'react'

interface HorizontalDividerProps {
  dividerColor?: string
  thickness?: number
  style?: ViewStyle
}

const HorizontalDivider: React.FC<HorizontalDividerProps> = ({
  dividerColor = 'rgba(0,0,0,0.1)',
  thickness = 1,
  style
}) => {
  return (
    <View
      style={[
        styles.divider,
        { backgroundColor: dividerColor, height: thickness },
        style
      ]}
    />
  )
}

export default HorizontalDivider

const styles = StyleSheet.create({
  divider: {
    width: '100%',
    alignSelf: 'stretch',
    marginVertical: 10
  }
})
