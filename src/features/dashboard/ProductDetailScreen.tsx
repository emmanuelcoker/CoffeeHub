import { FlatList, Image, StyleSheet, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import AppSafeView from '@/src/components/views/AppSafeView'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { useCoffeeById } from '@/src/hooks/coffee'
import { Coffee } from '@/src/models/Coffee'
import AppTopBar from '@/src/components/topbar/AppTopBar'
import { AppColors } from '@/src/styles/colors'
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import { s, vs } from 'react-native-size-matters'
import {
  commonStyles,
  sharedPaddingHorizontal,
  textStyles
} from '@/src/styles/sharedStyle'
import AppText from '@/src/components/texts/AppText'
import HorizontalDivider from '@/src/components/divider/HorizontalDivider'
import ReadMoreText from '@/src/components/texts/ReadMoreText'
import AppButton from '@/src/components/buttons/AppButton'
import SelectableItemChip from '@/src/components/card/SelectableItemChip'
import { saveSelectedItemToStorage } from '@/src/hooks/order'
import OrderItem from '@/src/models/OrderItem'
import { useFavorite } from '@/src/hooks/favorite'
import LoadingOverlay from '@/src/components/loading/LoadingOverlay'

const ProductDetailScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>()

  const sizeOptions = ['S', 'M', 'L']

  const [selectedSize, setSelectedSize] = useState('S')

  const { toggleFavorite, isFavorite } = useFavorite()

  const router = useRouter()

  const {
    data: coffeeData,
    isLoading,
    isPending,
    error,
    isFetching,
    refetch
  } = useCoffeeById(id)

  const [coffee, setCoffee] = useState<Coffee | null>(null)

  useEffect(() => {
    if (coffeeData) {
      setCoffee(coffeeData)
    }
  }, [coffeeData])

  if (error) {
    return <AppText>Error: {error.message}</AppText>
  }

  const handleRefresh = async () => {
    await refetch()
  }

  const handlePurchase = async () => {
    const selectedItem: OrderItem = {
      coffeeId: coffee?.id,
      size: selectedSize
    }

    await saveSelectedItemToStorage(selectedItem)

    router.push({
      pathname: `/dashboard/product_order`,
      params: {
        coffeeId: coffee?.id
      }
    })
  }

  return (
    <AppSafeView>
      <AppTopBar
        title='Product Detail'
        onBackPress={() => {
          router.back()
        }}
        rightIcon={
          <MaterialCommunityIcons
            name='heart'
            size={s(24)}
            color={isFavorite(coffee!) ? AppColors.primary : AppColors.medGray}
            onPress={() => toggleFavorite(coffee!)}
          />
        }
      />

      {!isPending && (
        <>
          <FlatList
            data={coffee ? [coffee] : []}
            onRefresh={handleRefresh}
            refreshing={isFetching}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.container}>
                {/* Coffee Image */}
                <Image
                  source={
                    coffee?.image || require('../../../assets/img/default.png')
                  }
                  style={styles.image}
                  resizeMode='cover'
                />

                <AppText style={styles.title}>{coffee?.title}</AppText>
                <AppText style={styles.subTitle}>{coffee?.description}</AppText>

                <View style={styles.ratingContainer}>
                  <Ionicons name='star' size={s(16)} color={AppColors.yellow} />
                  <AppText style={styles.star}>{coffee?.stars}</AppText>
                  <AppText style={styles.reviewCount}>(230)</AppText>
                </View>

                {/* horizontal divider */}
                <HorizontalDivider
                  thickness={s(1)}
                  dividerColor={AppColors.lightGray}
                  style={{ marginHorizontal: sharedPaddingHorizontal }}
                />

                {/* Description */}
                <AppText style={styles.descriptionTitle}>Description</AppText>
                <ReadMoreText
                  text={coffee?.description || ''}
                  numberOfLines={1}
                  style={styles.description}
                />

                <AppText style={styles.descriptionTitle}>Size</AppText>

                {/* selectable item chip */}

                <View
                  style={{ flexDirection: 'row', gap: s(12), marginTop: s(16) }}
                >
                  {sizeOptions.map(item => (
                    <SelectableItemChip
                      key={item}
                      isSelected={item === selectedSize}
                      selectedItem={item}
                      setSelectedItem={it => setSelectedSize(it)}
                    />
                  ))}
                </View>
              </View>
            )}
          />

          {/* Purchase Button footer */}
          <View style={styles.purchaseButtonContainer}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: s(16),
                padding: sharedPaddingHorizontal,
                marginTop: s(20)
              }}
            >
              <View style={{}}>
                <AppText style={styles.description}>Price</AppText>
                <AppText
                  style={[
                    styles.title,
                    { marginTop: s(4), color: AppColors.primary }
                  ]}
                >
                  ${coffee?.price}
                </AppText>
              </View>
              <AppButton
                title='Buy Now'
                onPress={handlePurchase}
                style={{ width: s(217), height: s(56), borderRadius: s(15) }}
                styleTitle={{ fontWeight: '600' }}
              />
            </View>
          </View>
        </>
      )}

      <LoadingOverlay visible={isPending} />
    </AppSafeView>
  )
}

export default ProductDetailScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: sharedPaddingHorizontal,
    width: '100%',
    marginBottom: vs(180) // to avoid content being hidden behind purchase button
  },

  image: {
    width: '100%',
    height: s(202),
    borderRadius: s(20)
  },
  title: {
    ...textStyles.primaryText,
    color: AppColors.textFieldBg2,
    paddingHorizontal: 0,
    fontSize: s(20),
    fontWeight: '600',
    textAlign: 'left',
    lineHeight: s(24),
    marginTop: s(16)
  },
  subTitle: {
    ...textStyles.secondaryText,
    color: AppColors.textGray,
    paddingHorizontal: 0,
    fontSize: s(14),
    textAlign: 'left'
  },
  star: {
    ...textStyles.secondaryText,
    width: 'auto',
    fontWeight: '600',
    color: AppColors.textFieldBg2,
    paddingHorizontal: s(4),
    fontSize: s(16)
  },
  ratingContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: s(10)
  },
  reviewCount: {
    ...textStyles.secondaryText,
    width: 'auto',
    color: AppColors.textGray,
    paddingHorizontal: s(0),
    fontSize: s(12)
  },
  descriptionTitle: {
    ...textStyles.primaryText,
    color: AppColors.textFieldBg2,
    paddingHorizontal: 0,
    fontSize: s(16),
    textAlign: 'left',
    lineHeight: s(20),
    marginTop: s(16)
  },
  description: {
    ...textStyles.secondaryText,
    width: 'auto',
    color: AppColors.textGray,
    paddingHorizontal: s(0),
    fontSize: s(14),
    textAlign: 'left'
  },
  purchaseButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: vs(140),
    ...commonStyles.shadow,
    zIndex: 10,
    width: '100%',
    backgroundColor: AppColors.white,
    borderTopLeftRadius: s(20),
    borderTopRightRadius: s(20),
    paddingHorizontal: sharedPaddingHorizontal
  }
})
