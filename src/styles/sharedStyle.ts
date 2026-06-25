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
  },

  selectedChipStyle: {
    width: s(96),
    height: s(41),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: AppColors.primary_light,
    borderColor: AppColors.primary,
    borderWidth: 1,
    borderRadius: s(12),
    paddingHorizontal: s(12),
    paddingVertical: s(6)
  },
  unSelectedChipStyle: {
    width: s(96),
    height: s(41),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: AppColors.white,
    borderColor: AppColors.medGray,
    borderWidth: 1,
    borderRadius: s(12),
    paddingHorizontal: s(12),
    paddingVertical: s(6)
  },
  selectedTabStyle: {
    backgroundColor: AppColors.primary
  },
  unSelectedTabStyle: {
    backgroundColor: 'transparent'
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
  },
  selectedChipTextStyle: {
    fontSize: s(14),
    lineHeight: s(20),
    fontWeight: '600',
    color: AppColors.primary
  },
  unselectedChipTextStyle: {
    fontSize: s(14),
    lineHeight: s(20),
    fontWeight: '600',
    color: AppColors.textFieldBg2
  },
  selectedTabTextStyle: {
    color: AppColors.white
  },
  unSelectedTabTextStyle: {
    color: AppColors.textFieldBg2
  }
})
