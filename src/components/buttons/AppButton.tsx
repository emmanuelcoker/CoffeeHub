import React from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  ViewStyle,
  StyleProp,
  TextStyle
} from 'react-native'
import { s, vs } from 'react-native-size-matters'
import AppText from '../texts/AppText'
import { AppColors } from '../../styles/colors'

interface AppButtonProps {
  onPress: () => void
  title: string
  style?: ViewStyle | ViewStyle[]
  styleTitle?: TextStyle | TextStyle[]
  backgroundColor?: string
  textColor?: string
  disabled?: boolean
}

const AppButton: React.FC<AppButtonProps> = ({
  onPress,
  title,
  style,
  styleTitle,
  backgroundColor = AppColors.primary,
  textColor = AppColors.white,
  disabled = false
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={[
        styles.button,
        {
          backgroundColor: disabled ? AppColors.disabledGray : backgroundColor
        },
        style
      ]}
    >
      <AppText
        variant='bold'
        style={{ ...styles.textStyle, ...styleTitle, color: textColor }}
      >
        {title}
      </AppText>
    </TouchableOpacity>
  )
}

export default AppButton

const styles = StyleSheet.create({
  button: {
    width: '100%',
    height: vs(45),
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: s(25)
  },
  textStyle: {
    fontSize: s(16)
  }
})
