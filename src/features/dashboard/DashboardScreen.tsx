import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native'
import AppSafeView from '../../components/views/AppSafeView'
import { AppColors } from '../../styles/colors'
import AppText from '../../components/texts/AppText'
import { sharedPaddingHorizontal, textStyles } from '@/src/styles/sharedStyle'
import { LinearGradient } from 'expo-linear-gradient'
import { s, vs } from 'react-native-size-matters'
import AppTextInput from '@/src/components/input/AppTextInput'
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons'
import PromoBanner from '@/src/components/banner/PromoBanner'
import BadgeSelectorSlider from '@/src/components/slider/BadgeSelectorSlider'
import { useEffect, useState } from 'react'
import { useCoffeeCategories, useCoffees } from '@/src/hooks/coffee'
import CoffeeItemCard from '@/src/components/card/CoffeeItemCard'
import { useRouter } from 'expo-router'
import { Coffee } from '@/src/models/Coffee'
import FilterBottomSheet, { FilterOptions } from '@/src/components/bottomsheet/FilterBottomSheet'

export default function Dashboard () {
  const router = useRouter()

  const {
    data: coffeeCategories,
    isLoading: isLoadingCoffeeCategory,
    error,
     refetch: refetchCategories,
    isFetching: isFetchingCategories
  } = useCoffeeCategories()

  const {
    data: coffees,
    isLoading: isLoadingCoffees,
    error: coffeesError,
    refetch,
    isFetching
  } = useCoffees()

  const [selectedOption, setSelectedOption] = useState('')
  const [filteredCoffees, setFilteredCoffees] = useState<Coffee[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilter, setShowFilter] = useState(false)
  const [activeFilters, setActiveFilters] = useState<FilterOptions | null>(null)

  useEffect(() => {
    if (coffeeCategories && coffeeCategories.length > 0) {
      setSelectedOption(coffeeCategories[0].title)
    }
  }, [coffeeCategories])

  const handleRefresh = async () => {
    await refetch()
    await refetchCategories()
  }

  useEffect(() => {
    if (coffees && coffees.length) {
      let data = coffees.filter(coffee =>
        selectedOption === 'All Coffee'
          ? true
          : coffee.category.title == selectedOption
      )

      // Apply search
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase()
        data = data.filter(coffee =>
          coffee.title.toLowerCase().includes(query) ||
          coffee.description.toLowerCase().includes(query)
        )
      }

      // Apply filters
      if (activeFilters) {
        if (activeFilters.category !== 'All Coffee') {
          data = data.filter(coffee => coffee.category.title === activeFilters.category)
        }
        data = data.filter(coffee =>
          coffee.price >= activeFilters.minPrice &&
          coffee.price <= activeFilters.maxPrice &&
          coffee.stars >= activeFilters.minRating
        )
      }

      setFilteredCoffees(data)
    }
  }, [coffees, selectedOption, searchQuery, activeFilters])

  return (
    <>
      <AppSafeView style={styles.container}>
        {/* Heading */}
        <View style={styles.headingContainer}>
          <LinearGradient
            // Background Linear Gradient
            colors={[AppColors.textFieldBg2, AppColors.textFieldBg]}
            style={styles.background}
          >
            {/* input field */}
            <View style={styles.locationContainer}>
              <AppText style={styles.locationTitle}>Location</AppText>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: s(4)
                }}
              >
                <AppText style={styles.locationText}>Lagos, Nigeria</AppText>
                <Ionicons
                  name='chevron-down'
                  size={s(12)}
                  color={AppColors.lightGray}
                />
              </View>
            </View>

            <View style={styles.searchFieldContainer}>
              <View style={{ flex: 1 }}>
                <AppTextInput
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  placeholder='Search coffee'
                  secureTextEntry={false}
                  keyboardType='default'
                  leadingIcon={
                    <MaterialCommunityIcons
                      name='magnify'
                      size={s(23)}
                      color={AppColors.lightGray}
                    />
                  }
                  style={styles.searchFieldStyle}
                />
              </View>

              <TouchableOpacity
                style={styles.filterIconContainer}
                onPress={() => setShowFilter(true)}
              >
                <Ionicons name='filter' size={s(20)} color={AppColors.white} />
              </TouchableOpacity>
            </View>

            {/* Promo Banner */}
            <View style={styles.promoBannerContainer}>
              <PromoBanner />
            </View>
          </LinearGradient>
        </View>

        {/* Badge Selector Slider */}
        <View style={{ marginTop: vs(12) }}>
          <BadgeSelectorSlider
            options={
              coffeeCategories
                ? coffeeCategories.map(option => option.title)
                : []
            }
            selectedOption={selectedOption}
            onSelectOption={option => setSelectedOption(option)}
          />
        </View>

        <FlatList
          data={filteredCoffees}
          horizontal={false}
          numColumns={2}
          onRefresh={handleRefresh}
          refreshing={isFetching || isFetchingCategories}
          columnWrapperStyle={{
            justifyContent: 'space-between',
            gap: s(16),
            paddingBottom: vs(16)
          }}
          contentContainerStyle={{
            paddingHorizontal: sharedPaddingHorizontal,
            paddingBottom: vs(40)
          }}
          showsHorizontalScrollIndicator={false}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => {
            return (
              <TouchableOpacity
                onPress={() =>
                  router.push({
                    pathname: `/dashboard/product_detail`,
                    params: {
                      id: item.id,
                    }
                  })
                }
              >
                <CoffeeItemCard coffee={item} />
              </TouchableOpacity>
            )
          }}
        />
      </AppSafeView>

      <FilterBottomSheet
        visible={showFilter}
        categories={
          coffeeCategories
            ? coffeeCategories.map(c => c.title)
            : []
        }
        onDismiss={() => setShowFilter(false)}
        onApply={(filters) => setActiveFilters(filters)}
      />
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white
  },
  headingContainer: {
    height: vs(260),
    width: '100%'
  },
  background: {
    height: vs(260),
    width: '100%',
    padding: sharedPaddingHorizontal,
    paddingVertical: vs(20)
  },
  searchFieldContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: s(10)
  },
  searchFieldStyle: {
    marginVertical: vs(20),
    backgroundColor: AppColors.textFieldBg,
    borderWidth: 0,
    borderRadius: s(10),
    paddingHorizontal: s(15)
    // height: vs(40)
  },
  filterIconContainer: {
    height: vs(45),
    width: vs(45),
    backgroundColor: AppColors.primary,
    borderRadius: s(10),
    justifyContent: 'center',
    alignItems: 'center'
  },
  locationContainer: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    gap: vs(4)
  },
  locationTitle: {
    ...textStyles.secondaryText,
    textAlign: 'left',
    fontSize: s(10),
    lineHeight: s(12),
    paddingHorizontal: 0
  },
  locationText: {
    ...textStyles.primaryText,
    textAlign: 'left',
    fontSize: s(10),
    lineHeight: s(12),
    paddingHorizontal: 0,
    color: AppColors.lightGray,
    width: 'auto'
  },
  promoBannerContainer: {
    position: 'absolute',
    bottom: vs(20),
    left: sharedPaddingHorizontal,
    right: sharedPaddingHorizontal
  }
})
