import { StyleSheet } from 'react-native'
import { s } from 'react-native-size-matters'
import { AppColors } from './colors'

export const sharedPaddingHorizontal = s(12)
export const commonStyles = StyleSheet.create({
  shadow: {
    //IOS Shadow
    shadowColor: AppColors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,

    //Android Shadow
    elevation: 5
  }
})

export const textStyles = StyleSheet.create({
  secondaryText: {
    fontSize: s(16),
    lineHeight: s(24),
    fontWeight: '400',
    color: AppColors.textGray,
    width: '100%',
    paddingHorizontal: s(20),
    textAlign: 'center'
  },
  primaryText: {
    fontSize: s(32),
    lineHeight: s(40),
    fontWeight: '600',
    color: AppColors.white,
    width: '100%',
    paddingHorizontal: s(20),
    textAlign: 'center'
  }
})
