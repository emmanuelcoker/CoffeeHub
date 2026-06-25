import { FlatList, Image, StyleSheet, View } from 'react-native'
import React, { useState } from 'react'
import { AppColors } from '@/src/styles/colors'
import { commonStyles, sharedPaddingHorizontal, textStyles } from '@/src/styles/sharedStyle'
import AppSafeView from '@/src/components/views/AppSafeView'
import AppText from '@/src/components/texts/AppText'
import { useOrders } from '@/src/hooks/order'
import { Order, OrderStatus } from '@/src/models/Order'
import { s, vs } from 'react-native-size-matters'
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import LoadingOverlay from '@/src/components/loading/LoadingOverlay'
import { TouchableOpacity } from 'react-native'

const STATUS_CONFIG: Record<OrderStatus, { label: string, color: string, icon: string }> = {
  pending: { label: 'Pending', color: '#F5A623', icon: 'clock-outline' },
  confirmed: { label: 'Confirmed', color: '#4A90D9', icon: 'check-circle-outline' },
  preparing: { label: 'Preparing', color: '#C67C4E', icon: 'coffee-outline' },
  ready: { label: 'Ready', color: '#7ED321', icon: 'check-decagram' },
  delivered: { label: 'Delivered', color: '#4CAF50', icon: 'truck-check' },
  cancelled: { label: 'Cancelled', color: '#ED5151', icon: 'close-circle-outline' },
}

const FILTER_OPTIONS: { label: string, value: OrderStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Preparing', value: 'preparing' },
  { label: 'Ready', value: 'ready' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Cancelled', value: 'cancelled' },
]

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const OrdersScreen = () => {
  const { data: orders, isLoading, isFetching, refetch } = useOrders()
  const [selectedFilter, setSelectedFilter] = useState<OrderStatus | 'all'>('all')

  const filteredOrders = orders?.filter(order =>
    selectedFilter === 'all' ? true : order.status === selectedFilter
  ) || []

  const renderStatusBadge = (status: OrderStatus) => {
    const config = STATUS_CONFIG[status]
    return (
      <View style={[styles.statusBadge, { backgroundColor: `${config.color}18` }]}>
        <MaterialCommunityIcons name={config.icon as any} size={s(14)} color={config.color} />
        <AppText style={[styles.statusText, { color: config.color }]}>{config.label}</AppText>
      </View>
    )
  }

  const renderOrderItem = ({ item }: { item: Order }) => (
    <View style={styles.orderCard}>
      <View style={styles.orderHeader}>
        <AppText style={styles.orderId}>Order #{item.id}</AppText>
        {renderStatusBadge(item.status)}
      </View>

      <View style={styles.orderBody}>
        <Image
          source={item.coffeeImage || require('../../../assets/img/default.png')}
          style={styles.coffeeImage}
          resizeMode='cover'
        />
        <View style={styles.orderDetails}>
          <AppText style={styles.coffeeTitle} variant='bold'>{item.coffeeTitle}</AppText>
          <AppText style={styles.orderMeta}>Size: {item.size}  ·  Qty: {item.quantity}</AppText>
          <View style={styles.deliveryRow}>
            <Ionicons
              name={item.deliveryType === 'pickup' ? 'location-outline' : 'bicycle-outline'}
              size={s(14)}
              color={AppColors.textGray}
            />
            <AppText style={styles.deliveryText} numberOfLines={1}>
              {item.deliveryType === 'pickup' ? item.pickupLocation : item.deliveryAddress}
            </AppText>
          </View>
        </View>
      </View>

      <View style={styles.orderFooter}>
        <AppText style={styles.dateText}>{formatDate(item.createdAt)}</AppText>
        <AppText style={styles.totalPrice}>${item.totalPrice.toFixed(2)}</AppText>
      </View>
    </View>
  )

  return (
    <AppSafeView style={styles.container}>
      <AppText style={styles.header} variant='bold'>My Orders</AppText>

      {/* Filter chips */}
      <FlatList
        data={FILTER_OPTIONS}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ maxHeight: vs(40) }}
        contentContainerStyle={styles.filterContainer}
        keyExtractor={(item) => item.value}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.filterChip,
              selectedFilter === item.value && styles.filterChipSelected
            ]}
            onPress={() => setSelectedFilter(item.value)}
          >
            <AppText style={[
              styles.filterText,
              selectedFilter === item.value && styles.filterTextSelected
            ]}>{item.label}</AppText>
          </TouchableOpacity>
        )}
      />

      {/* Orders list */}
      {!isLoading && filteredOrders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons name='receipt' size={s(64)} color={AppColors.medGray} />
          <AppText style={styles.emptyTitle} variant='bold'>No orders found</AppText>
          <AppText style={styles.emptySubtitle}>
            {selectedFilter === 'all'
              ? 'Your orders will appear here once you place one'
              : `No ${selectedFilter} orders`}
          </AppText>
        </View>
      ) : (
        <FlatList
          data={filteredOrders}
          keyExtractor={(item) => item.id}
          renderItem={renderOrderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          onRefresh={refetch}
          refreshing={isFetching}
          ItemSeparatorComponent={() => <View style={{ height: vs(12) }} />}
        />
      )}

      <LoadingOverlay visible={isLoading} />
    </AppSafeView>
  )
}

export default OrdersScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
  },
  header: {
    fontSize: s(20),
    color: AppColors.textFieldBg2,
    paddingHorizontal: sharedPaddingHorizontal,
    paddingTop: vs(12),
    paddingBottom: vs(8),
  },
  filterContainer: {
    paddingHorizontal: sharedPaddingHorizontal,
    paddingBottom: vs(12),
    gap: s(8),
  },
  filterChip: {
    paddingHorizontal: s(14),
    paddingVertical: vs(6),
    borderRadius: s(20),
    borderWidth: 1,
    borderColor: AppColors.medGray,
  },
  filterChipSelected: {
    backgroundColor: AppColors.primary,
    borderColor: AppColors.primary,
  },
  filterText: {
    fontSize: s(12),
    color: AppColors.textFieldBg2,
  },
  filterTextSelected: {
    color: AppColors.white,
  },
  listContent: {
    paddingHorizontal: sharedPaddingHorizontal,
    paddingBottom: vs(20),
  },
  orderCard: {
    backgroundColor: AppColors.white,
    borderRadius: s(14),
    padding: s(14),
    ...commonStyles.shadow,
    elevation: 2,
    shadowOpacity: 0.08,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: vs(10),
  },
  orderId: {
    fontSize: s(13),
    fontWeight: '600',
    color: AppColors.textFieldBg2,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(4),
    paddingHorizontal: s(10),
    paddingVertical: vs(4),
    borderRadius: s(12),
  },
  statusText: {
    fontSize: s(11),
    fontWeight: '600',
  },
  orderBody: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(12),
  },
  coffeeImage: {
    width: s(60),
    height: s(60),
    borderRadius: s(10),
  },
  orderDetails: {
    flex: 1,
  },
  coffeeTitle: {
    fontSize: s(15),
    color: AppColors.textFieldBg2,
  },
  orderMeta: {
    fontSize: s(12),
    color: AppColors.textGray,
    marginTop: vs(3),
  },
  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(4),
    marginTop: vs(4),
  },
  deliveryText: {
    fontSize: s(11),
    color: AppColors.textGray,
    flex: 1,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: vs(10),
    paddingTop: vs(10),
    borderTopWidth: 1,
    borderTopColor: AppColors.lightGray,
  },
  dateText: {
    fontSize: s(11),
    color: AppColors.medGray,
  },
  totalPrice: {
    fontSize: s(16),
    fontWeight: '700',
    color: AppColors.primary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: s(40),
  },
  emptyTitle: {
    fontSize: s(18),
    color: AppColors.textFieldBg2,
    marginTop: vs(16),
  },
  emptySubtitle: {
    fontSize: s(13),
    color: AppColors.textGray,
    textAlign: 'center',
    marginTop: vs(8),
    lineHeight: s(20),
  },
})