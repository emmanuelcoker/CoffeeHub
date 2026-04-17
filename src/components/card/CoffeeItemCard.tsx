import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { container } from '@/src/core/di/container'
import { s, vs } from 'react-native-size-matters'
import { Coffee } from '@/src/core/data/repository/product/CoffeeRepository'
import { commonStyles } from '@/src/styles/sharedStyle'
import { AppColors } from '@/src/styles/colors'
import { Ionicons } from '@expo/vector-icons'
import SimpleBadge from '../badge/SimpleBadge'

const CoffeeItemCard = ({ coffee }: { coffee: Coffee }) => {
  return (
    <View style={styles.container}>
      <Image source={coffee.image} style={styles.image} resizeMode='cover' />

      {/* rating badge */}
      <View style={styles.ratingBadge}>
        <SimpleBadge text={`★ ${coffee.stars}`} style={{ width: s(50), borderRadius: s(10), borderBottomStartRadius: s(20), borderTopStartRadius: s(0), borderBottomEndRadius: s(0), backgroundColor: 'rgba(0,0,0,0.4)',}} textStyle={{ fontSize: s(12),}} />
      </View>

      <Text style={{ marginTop: s(10), fontSize: s(16), fontWeight: 'bold' }}>
        {coffee.title}
      </Text>
      <Text
        style={{ marginTop: s(5), fontSize: s(14), color: AppColors.textGray }}
      >
        {coffee.description}
      </Text>
      <View style={styles.qtyContainer}>
        <Text style={{ marginTop: s(5), fontSize: s(18), fontWeight: '600' }}>
          ${coffee.price.toFixed(2)}
        </Text>

        <View style={styles.addIconContainer}>
          <Ionicons name='add' size={s(20)} color={AppColors.white} />
        </View>
      </View>
    </View>
  )
}

export default CoffeeItemCard

const styles = StyleSheet.create({
  container: {
    width: s(150),
    height: 'auto',
    backgroundColor: 'white',
    borderRadius: s(12),
    padding: s(8),
    ...commonStyles.shadow,
    elevation: s(1),
    shadowColor: AppColors.medGray,
    justifyContent: 'space-evenly'
  },
  image: {
    width: '100%',
    height: s(120),
    borderRadius: s(10)
  },
  qtyContainer: {
    marginTop: s(10),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    alignContent: 'flex-end'
  },
  addIconContainer: {
    height: vs(32),
    width: vs(32),
    backgroundColor: AppColors.primary,
    borderRadius: s(10),
    justifyContent: 'center',
    alignItems: 'center'
  },
  ratingBadge: {
    position: 'absolute',
    top: s(8),
    right: s(8),
  }
})
