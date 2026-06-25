import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  Touchable,
  TouchableOpacity,
  View
} from 'react-native'
import React, { useEffect, useState } from 'react'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { getSelectedItemFromStorage, usePlaceOrder } from '@/src/hooks/order'
import AppSafeView from '@/src/components/views/AppSafeView'
import AppTopBar from '@/src/components/topbar/AppTopBar'
import {
  commonStyles,
  sharedPaddingHorizontal,
  textStyles
} from '@/src/styles/sharedStyle'
import { s, vs } from 'react-native-size-matters'
import { AppColors } from '@/src/styles/colors'
import AppText from '@/src/components/texts/AppText'
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import HorizontalDivider from '@/src/components/divider/HorizontalDivider'
import { useCoffeeById } from '@/src/hooks/coffee'
import AppButton from '@/src/components/buttons/AppButton'
import OrderAddressBottomSheet from '@/src/components/bottomsheet/EditOrderAddressBottomSheet'
import OrderItem from '@/src/models/OrderItem'
import PickupLocationDropdown from '@/src/components/card/PickupLocationDropdown'
import { PickupLocation } from '@/src/models/PickupLocation'
import LoadingOverlay from '@/src/components/loading/LoadingOverlay'

const ProductOrderScreen = () => {
  const { coffeeId } = useLocalSearchParams<{
    coffeeId: string
  }>()

  const {
    data: coffee,
    isLoading,
    error,
    isRefetching,
    isFetching,
    refetch,
  } = useCoffeeById(coffeeId)

  const router = useRouter()

  const [selectedTab, setSelectedTab] = useState(0)
  const [itemQty, setItemQty] = useState(1)

const [orderData, setOrderData] = useState<OrderItem | null>(null)

  const handleRefresh = async () => {
    await refetch()
  }

  useEffect(() => {
    console.log('Received params:', { coffeeId })
    const coffeeData = getSelectedItemFromStorage()
    console.log('Retrieved coffee data from storage:', coffeeData)
    if (coffeeData) {
      setOrderData(coffeeData)
    }
  }, [])

  const increaseQty = () => {
    setItemQty(prev => prev + 1)
  }

  const decreaseQty = () => {
    setItemQty(prev => (prev > 1 ? prev - 1 : 1))
  }

  const [showAddressSheet, setShowAddressSheet] = useState(false)
  const [selectedPickupLocation, setSelectedPickupLocation] = useState<PickupLocation | null>(null)

  const { mutate: placeOrder, isPending: isPlacingOrder } = usePlaceOrder()

  const handlePlaceOrder = () => {
    if (!coffee) return

    const isPickup = selectedTab === 1

    if (isPickup && !selectedPickupLocation) {
      Alert.alert('Missing Info', 'Please select a pickup location')
      return
    }

    if (!isPickup && !orderData?.deliveryAddress) {
      Alert.alert('Missing Info', 'Please enter a delivery address')
      return
    }

    placeOrder({
      coffeeId: coffee.id,
      size: orderData?.size || 'M',
      quantity: itemQty,
      deliveryType: isPickup ? 'pickup' : 'home_delivery',
      deliveryAddress: isPickup ? undefined : orderData?.deliveryAddress,
      pickupLocationId: isPickup ? selectedPickupLocation?.id : undefined,
      note: orderData?.note,
    }, {
      onSuccess: () => {
        Alert.alert('Success', 'Your order has been placed!', [
          { text: 'View Orders', onPress: () => router.replace('/dashboard/orders') },
          { text: 'OK' }
        ])
      },
      onError: (err) => {
        Alert.alert('Error', err.message || 'Failed to place order')
      }
    })
  }

    const updateOrderAddress = (address: string) => {
    setOrderData(prev => ({
      ...prev,
      deliveryAddress: address
    }))
  }
  
  const updateOrderNote = (note: string) => {
    setOrderData(prev => ({
      ...prev,
      note: note
    }))
  }


  return (
    <AppSafeView>
      <AppTopBar
        title='Order'
        onBackPress={() => {
          router.push({
            pathname: '/dashboard/product_detail',
            params: { id: coffeeId }
          })
        }}
      />

      <FlatList
        data={coffee ? [coffee] : []}
        onRefresh={handleRefresh}
        refreshing={isFetching}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.container}>
            {/* tab track */}
            <View style={styles.tabTrack}>
              {/* tab content */}
              <TouchableOpacity
                onPress={() => setSelectedTab(0)}
                style={[
                  styles.tabContent,
                  selectedTab === 0
                    ? commonStyles.selectedTabStyle
                    : commonStyles.unSelectedTabStyle
                ]}
              >
                <AppText
                  style={
                    selectedTab === 0
                      ? textStyles.selectedTabTextStyle
                      : textStyles.unSelectedTabTextStyle
                  }
                >
                  Delivery
                </AppText>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setSelectedTab(1)}
                style={[
                  styles.tabContent,
                  selectedTab === 1
                    ? commonStyles.selectedTabStyle
                    : commonStyles.unSelectedTabStyle
                ]}
              >
                <AppText
                  style={
                    selectedTab === 1
                      ? textStyles.selectedTabTextStyle
                      : textStyles.unSelectedTabTextStyle
                  }
                >
                  Pickup
                </AppText>
              </TouchableOpacity>
            </View>

            {selectedTab === 0 ? (
              <>
                {/* Delivery data */}
                <AppText style={styles.titleText}>Delivery Address</AppText>

                <AppText style={styles.subTitleText}>
                  {orderData?.deliveryAddress || 'Enter your address details'}
                </AppText>

                {/* edit address button */}
                <View style={styles.editBtns}>
                  <TouchableOpacity onPress={() => {setShowAddressSheet(!showAddressSheet)}}  style={styles.editBtn}>
                    <MaterialCommunityIcons
                      name='file-edit-outline'
                      size={s(12)}
                      color={AppColors.black}
                    />
                    <AppText
                      style={[
                        styles.titleText,
                        {
                          fontSize: s(12),
                          fontWeight: '400',
                          marginTop: 0,
                          width: 'auto',
                          paddingHorizontal: 0
                        }
                      ]}
                    >
                      Edit Address
                    </AppText>
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => setShowAddressSheet(!showAddressSheet)} style={styles.editBtn}>
                    <MaterialCommunityIcons
                      name='note'
                      size={s(12)}
                      color={AppColors.black}
                    />
                    <AppText
                      style={[
                        styles.titleText,
                        {
                          fontSize: s(12),
                          fontWeight: '400',
                          marginTop: 0,
                          width: 'auto',
                          paddingHorizontal: 0
                        }
                      ]}
                    >
                      Add Note
                    </AppText>
                  </TouchableOpacity>
                </View>
              </>
            ) : (
              <>
                {/* Pickup location */}
                <AppText style={styles.titleText}>Pickup Location</AppText>
                <AppText style={styles.subTitleText}>
                  Select a nearby store to pick up your order
                </AppText>
                <PickupLocationDropdown
                  selectedLocation={selectedPickupLocation}
                  onSelect={setSelectedPickupLocation}
                />
              </>
            )}

            <HorizontalDivider
              dividerColor={AppColors.lightGray}
              style={{ width: '90%', alignSelf: 'center' }}
            />

            {/* Qty section */}
            <View style={styles.qtyContainer}>
              <Image
                style={styles.image}
                source={
                  coffee?.image || require('../../../assets/img/default.png')
                }
              />
              <View style={styles.qtyTextContainer}>
                <AppText
                  style={[styles.titleText, { fontSize: s(14), marginTop: 0 }]}
                >
                  {coffee?.title}
                </AppText>
                <AppText style={styles.subTitleText}>
                  {coffee?.description}
                </AppText>
              </View>

              {/* Quantity controls */}
              <View
                style={{
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  gap: s(12)
                }}
              >
                <TouchableOpacity
                  onPress={decreaseQty}
                  style={{
                    borderWidth: 1,
                    borderColor: AppColors.lightGray,
                    paddingHorizontal: s(8),
                    paddingVertical: s(2),
                    borderRadius: s(20)
                  }}
                >
                  <AppText
                    style={[
                      styles.titleText,
                      { fontSize: s(14), marginTop: 0 }
                    ]}
                  >
                    -
                  </AppText>
                </TouchableOpacity>

                <AppText
                  style={[
                    {
                      fontWeight: '600',
                      color: AppColors.textFieldBg2,
                      fontSize: s(14),
                      marginTop: 0
                    }
                  ]}
                >
                  {itemQty}
                </AppText>

                <TouchableOpacity
                  onPress={increaseQty}
                  style={{
                    borderWidth: 1,
                    borderColor: AppColors.lightGray,
                    paddingHorizontal: s(8),
                    paddingVertical: s(2),
                    borderRadius: s(20)
                  }}
                >
                  <AppText
                    style={[
                      styles.titleText,
                      { fontSize: s(14), marginTop: 0 }
                    ]}
                  >
                    +
                  </AppText>
                </TouchableOpacity>
              </View>
            </View>

            <HorizontalDivider
              dividerColor={AppColors.primary_light}
              thickness={5}
              style={{
                width: '100%',
                alignSelf: 'center',
                marginVertical: vs(20)
              }}
            />

            {/* Discount Selector*/}
            <View style={{ paddingHorizontal: s(20) }}>
              <View style={styles.discountContainer}>
                <Image
                  source={require('../../../assets/img/discount.png')}
                  style={{ width: s(26), height: s(26) }}
                />
                <AppText style={{}}>1 Discount is Applied</AppText>

                <Ionicons
                  name='chevron-forward'
                  size={s(16)}
                  color={AppColors.textGray}
                  style={{}}
                />
              </View>
            </View>

            {/* Payment summary */}
            <AppText style={styles.titleText}>Payment Summary</AppText>
            <View style={styles.summaryRow}>
              <AppText
                style={[
                  styles.subTitleText,
                  {
                    width: 'auto',
                    fontWeight: '400',
                    color: AppColors.textFieldBg,
                    fontSize: s(14)
                  }
                ]}
              >
                Price
              </AppText>
              <AppText
                style={[
                  styles.subTitleText,
                  {
                    width: 'auto',
                    fontWeight: '600',
                    color: AppColors.textFieldBg,
                    fontSize: s(14)
                  }
                ]}
              >
                ${4.53}
              </AppText>
            </View>

            <View style={styles.summaryRow}>
              <AppText
                style={[
                  styles.subTitleText,
                  {
                    width: 'auto',
                    fontWeight: '400',
                    color: AppColors.textFieldBg,
                    fontSize: s(14)
                  }
                ]}
              >
                Delivery Fee
              </AppText>
              <AppText
                style={[
                  styles.subTitleText,
                  {
                    width: 'auto',
                    fontWeight: '600',
                    color: AppColors.textFieldBg,
                    fontSize: s(14)
                  }
                ]}
              >
                ${1.0}
              </AppText>
            </View>
          </View>
        )}
      />

      <View style={styles.purchaseButtonContainer}>
        <View style={styles.walletContainer}>
          <View
            style={{ flexDirection: 'row', alignItems: 'center', gap: s(8) }}
          >
            <Ionicons name='wallet' size={s(20)} color={AppColors.primary} />
            <View
              style={{
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: s(4)
              }}
            >
              <AppText
                style={{
                  ...textStyles.secondaryText,
                  fontSize: s(12),
                  fontWeight: '500',
                  color: AppColors.textFieldBg,
                  width: 'auto',
                  lineHeight: s(12)
                }}
              >
                Cash/Wallet
              </AppText>
              <AppText
                style={{
                  ...textStyles.secondaryText,
                  fontSize: s(12),
                  fontWeight: '500',
                  width: 'auto',
                  lineHeight: s(12),
                  color: AppColors.primary
                }}
              >
                ${5.53}
              </AppText>
            </View>
          </View>

          <Ionicons
            name='chevron-down'
            size={s(20)}
            color={AppColors.textFieldBg}
          />
        </View>
        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: s(16),
            padding: sharedPaddingHorizontal
            // marginTop: s(20)
          }}
        >
          <AppButton
            title='Order Now'
            onPress={handlePlaceOrder}
            disabled={isPlacingOrder}
            style={{ borderRadius: s(15) }}
            styleTitle={{ fontWeight: '600' }}
          />
        </View>
      </View>

      <OrderAddressBottomSheet 
        visible={showAddressSheet}
        address={orderData?.deliveryAddress || ''}
        note={orderData?.note || ''}
        onAddressChange={updateOrderAddress}
        onNoteChange={updateOrderNote}
        onDismiss={() => setShowAddressSheet(false)}
      />

      <LoadingOverlay visible={isPlacingOrder} />

    </AppSafeView>
  )
}

export default ProductOrderScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: sharedPaddingHorizontal,
    paddingBottom: vs(180) // to avoid content being hidden behind purchase button
  },
  tabTrack: {
    width: '100%',
    height: vs(43),
    backgroundColor: AppColors.lightGray,
    borderRadius: vs(12),
    padding: vs(4),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: vs(8)
  },
  tabContent: {
    ...commonStyles.selectedChipStyle,
    flex: 1,
    height: '100%',
    backgroundColor: 'transparent',
    borderColor: 'none',
    borderWidth: 0
  },
  titleText: {
    ...textStyles.primaryText,
    color: AppColors.textFieldBg2,
    paddingHorizontal: 0,
    fontSize: s(16),
    fontWeight: '600',
    textAlign: 'left',
    lineHeight: s(20),
    marginTop: s(16)
  },
  subTitleText: {
    ...textStyles.secondaryText,
    color: AppColors.textGray,
    paddingHorizontal: 0,
    fontSize: s(12),
    textAlign: 'left'
  },
  editBtns: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: s(12),
    marginTop: s(12),
    marginBottom: s(16)
  },
  editBtn: {
    width: 'auto',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: s(4),
    borderWidth: 1,
    borderColor: AppColors.medGray,
    paddingHorizontal: s(8),
    borderRadius: s(20)
  },
  image: {
    width: s(60),
    height: s(60),
    borderRadius: s(10)
  },

  qtyContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    gap: s(12),
    marginTop: s(16)
  },
  qtyTextContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    gap: s(4)
  },
  discountContainer: {
    ...commonStyles.shadow,
    elevation: 0.5,
    width: '100%',
    height: vs(50),
    marginVertical: vs(10),
    backgroundColor: AppColors.white,
    borderRadius: s(10),
    padding: s(12),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  summaryRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: s(12)
  },
  purchaseButtonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: vs(165),
    ...commonStyles.shadow,
    zIndex: 10,
    width: '100%',
    backgroundColor: AppColors.white,
    borderTopLeftRadius: s(20),
    borderTopRightRadius: s(20),
    paddingHorizontal: sharedPaddingHorizontal,
    paddingVertical: s(20)
  },
  walletContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: sharedPaddingHorizontal
  }
})
