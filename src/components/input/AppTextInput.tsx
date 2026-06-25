import React from 'react'
import { StyleSheet, TextInput, TextStyle, View, ViewStyle } from 'react-native'
import { s, vs } from 'react-native-size-matters'
import { AppKeyboardTypes } from '@/src/types/KeyboardType'
import {
  TEXT_BORDER_COLOR,
  TEXT_GRAY_COLOR,
  TEXT_INPUT_BG
} from '@/src/styles/Color'
import { AppColors } from '@/src/styles/colors'

interface AppTextInputProps {
  value: string
  onChangeText: (text: string) => void
  placeholder?: string
  secureTextEntry?: boolean
  keyboardType?: AppKeyboardTypes
  style?: TextStyle | TextStyle[]
  placeholderTextColor?: string
  leadingIcon?: React.ReactNode
  trailingIcon?: React.ReactNode
  borderColor?: string
  numberOfLines?: number
  backgroundColor?: string
  multiline?: boolean
  returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send' | 'default'
}

const AppTextInput = ({
  value,
  onChangeText,
  placeholder,
  leadingIcon,
  trailingIcon,
  keyboardType,
  secureTextEntry = false,
  style,
  numberOfLines = 1,
  borderColor = TEXT_BORDER_COLOR,
  backgroundColor = TEXT_INPUT_BG,
  placeholderTextColor = TEXT_GRAY_COLOR,
  multiline = false,
  returnKeyType,
}: AppTextInputProps) => {
  return (
    <View style={styles.container}>
      {leadingIcon && (
        <View style={styles.leadingIcon}>
          {leadingIcon}
        </View>
      )}

      <TextInput
       cursorColor={AppColors.medGray}
        style={[
          styles.input,
          {
            borderColor,
            backgroundColor,
            paddingLeft: leadingIcon ? s(40) : s(12),
            paddingRight: trailingIcon ? s(40) : s(12)
          },
          style
        ]}
        secureTextEntry={secureTextEntry}
        onChangeText={onChangeText}
        value={value}
        numberOfLines={numberOfLines}
        placeholder={placeholder}
        keyboardType={keyboardType}
        placeholderTextColor={placeholderTextColor}
        multiline={multiline}
        returnKeyType={returnKeyType}
      />

      {trailingIcon && (
        <View style={styles.trailingIcon}>
          {trailingIcon}
        </View>
      )}
    </View>
  )
}

export default AppTextInput

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'center'
  },

  input: {
    width: '100%',
    height: vs(50),
    borderWidth: 1,
    borderRadius: s(12),
    fontSize: s(12),
    fontWeight: '500',
    color: TEXT_GRAY_COLOR
  },

  leadingIcon: {
    position: 'absolute',
    left: s(12),
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    zIndex: 1
  },

  trailingIcon: {
    position: 'absolute',
    right: s(12),
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    zIndex: 1
  }
})
