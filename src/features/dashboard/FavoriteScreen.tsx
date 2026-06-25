import { FlatList, Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { AppColors } from '@/src/styles/colors'
import { sharedPaddingHorizontal, textStyles } from '@/src/styles/sharedStyle'
import AppSafeView from '@/src/components/views/AppSafeView'
import AppText from '@/src/components/texts/AppText'
import { useFavorite } from '@/src/hooks/favorite'
import { useRouter } from 'expo-router'
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import { s, vs } from 'react-native-size-matters'
import { Coffee } from '@/src/models/Coffee'

const FavoriteScreen = () => {
  const { favorites, toggleFavorite } = useFavorite()
  const router = useRouter()

  const handlePress = (coffee: Coffee) => {
    router.push({
      pathname: '/dashboard/product_detail',
      params: { id: coffee.id }
    })
  }

  const renderItem = ({ item }: { item: Coffee }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handlePress(item)}
      activeOpacity={0.8}
    >
      <Image
        source={item.image || require('../../../assets/img/default.png')}
        style={styles.image}
        resizeMode='cover'
      />
      <View style={styles.cardContent}>
        <AppText style={styles.title} variant='bold'>{item.title}</AppText>
        <AppText style={styles.description} numberOfLines={1}>{item.description}</AppText>
        <View style={styles.bottomRow}>
          <AppText style={styles.price}>${item.price.toFixed(2)}</AppText>
          <View style={styles.ratingRow}>
            <Ionicons name='star' size={s(14)} color={AppColors.yellow} />
            <AppText style={styles.rating}>{item.stars}</AppText>
          </View>
        </View>
      </View>
      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => toggleFavorite(item)}
      >
        <MaterialCommunityIcons name='heart' size={s(22)} color={AppColors.primary} />
      </TouchableOpacity>
    </TouchableOpacity>
  )

  return (
    <AppSafeView style={styles.container}>
      <AppText style={styles.header} variant='bold'>My Favorites</AppText>

      {favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <MaterialCommunityIcons name='heart-outline' size={s(64)} color={AppColors.medGray} />
          <AppText style={styles.emptyTitle} variant='bold'>No favorites yet</AppText>
          <AppText style={styles.emptySubtitle}>
            Start adding your favorite coffees by tapping the heart icon
          </AppText>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ height: vs(12) }} />}
        />
      )}
    </AppSafeView>
  )
}

export default FavoriteScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white,
  },
  header: {
    fontSize: s(20),
    color: AppColors.textFieldBg2,
    paddingHorizontal: sharedPaddingHorizontal,
    paddingVertical: vs(12),
  },
  listContent: {
    paddingHorizontal: sharedPaddingHorizontal,
    paddingBottom: vs(20),
  },
  card: {
    flexDirection: 'row',
    backgroundColor: AppColors.white,
    borderRadius: s(14),
    padding: s(10),
    alignItems: 'center',
    shadowColor: AppColors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  image: {
    width: s(80),
    height: s(80),
    borderRadius: s(12),
  },
  cardContent: {
    flex: 1,
    marginLeft: s(12),
    justifyContent: 'center',
  },
  title: {
    fontSize: s(15),
    color: AppColors.textFieldBg2,
  },
  description: {
    fontSize: s(12),
    color: AppColors.textGray,
    marginTop: vs(4),
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: vs(8),
    paddingRight: s(8),
  },
  price: {
    fontSize: s(16),
    fontWeight: '600',
    color: AppColors.primary,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: s(4),
  },
  rating: {
    fontSize: s(13),
    fontWeight: '600',
    color: AppColors.textFieldBg2,
  },
  removeButton: {
    padding: s(8),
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