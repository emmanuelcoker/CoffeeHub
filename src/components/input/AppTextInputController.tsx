import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Control, Controller, FieldValues, Path } from 'react-hook-form'
import AppTextInput from './AppTextInput'
import { AppColors } from '../../styles/colors'
import AppText from '../texts/AppText'
import { s, vs } from 'react-native-size-matters'
import { AppKeyboardTypes } from '@/src/types/KeyboardType'


interface AppTextInputControllerProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  rules?: object;
  placeholder: string;
  secureTextEntry?: boolean;
  keyboardType?: AppKeyboardTypes;
}

const AppTextInputController = <T extends FieldValues>({
  control,
  name,
  rules,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default'
}: AppTextInputControllerProps<T>) => {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <>
          <AppTextInput
            value={value}
            onChangeText={onChange}
            placeholder={placeholder}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            style={ error && styles.errorInput}
          />

          {error && <AppText style={styles.textError}>{error.message}</AppText>}
        </>
      )}
    />
  )
}

export default AppTextInputController

const styles = StyleSheet.create({
  errorInput: {
    borderColor: AppColors.red
  },
  textError: {
    color: AppColors.red,
    fontSize: s(12),
    textAlign: 'left',
    marginBottom: vs(10),
    marginTop: -vs(5)
  }
})
