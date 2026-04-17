import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { AppColors } from '@/src/styles/colors'
import { s, vs } from 'react-native-size-matters'
import SimpleBadge from '../badge/SimpleBadge'
import AppText from '../texts/AppText'
import { textStyles } from '@/src/styles/sharedStyle'


interface PromoBannerProps {
  backgroundImage?: string,
  badgeText?: string,
  titleText?: string,
  hasBadge?: boolean
}

const PromoBanner: React.FC<PromoBannerProps> = ({ 
  backgroundImage = require('../../../assets/img/promo_banner.png'),
   badgeText = "Promo", 
   titleText = "Buy one get one FREE", 
   hasBadge = true }) => {
  return (
    <View style={styles.container}>
      <Image
        source={backgroundImage}
        style={styles.image}
        resizeMode='cover'
      />

      {hasBadge && (
        <SimpleBadge
          text={badgeText}
          style={{ width: s(60), position: 'absolute', top: s(16), left: s(20), borderRadius: s(10), paddingVertical: vs(4) }}
        />
      )}
      {/* Black Background */}
      <View style={styles.blackBackground1}></View>
      <View style={styles.blackBackground2}></View>
      <AppText style={styles.promoTitle}>{titleText}</AppText>
    </View>
  )
}

export default PromoBanner

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: vs(140),
    backgroundColor: AppColors.primary,
    borderRadius: s(15)
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: s(15)
  },
  promoTitle: {
    ...textStyles.primaryText,
    width: s(210),
    textAlign: 'left',
    fontWeight: '600',
    paddingHorizontal: s(0),
    position: 'absolute',
    bottom: s(15),
    left: s(20)
  },
  blackBackground1: {
    position: 'absolute',
    bottom: s(52),
    left: s(18),
    width: s(180),
    height: vs(25),
    backgroundColor: AppColors.textFieldBg
  },
  blackBackground2: {
    position: 'absolute',
    bottom: s(15),
    left: s(18),
    width: s(140),
    height: vs(25),
    backgroundColor: AppColors.textFieldBg
  }
})
