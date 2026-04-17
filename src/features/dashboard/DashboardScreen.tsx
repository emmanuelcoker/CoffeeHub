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
import { Coffee } from '@/src/core/data/repository/product/CoffeeRepository'

export default function Dashboard () {
  const router = useRouter()

  const {
    data: coffeeCategories,
    isLoading: isLoadingCoffeeCategory,
    error
  } = useCoffeeCategories()

  const {
    data: coffees,
    isLoading: isLoadingCoffees,
    error: coffeesError
  } = useCoffees()

  const [selectedOption, setSelectedOption] = useState('')
  const [filteredCoffees, setFilteredCoffees] = useState<Coffee[]>([])

  useEffect(() => {
    if (coffeeCategories && coffeeCategories.length > 0) {
      setSelectedOption(coffeeCategories[0].title)
    }
  }, [coffeeCategories])

  useEffect(() => {
    if (coffees && coffees.length) {
      console.log('data', coffees)
      const data = coffees.filter(coffee =>
        selectedOption === 'All Coffee'
          ? true
          : coffee.category.title == selectedOption
      )
      console.log('filtered data', data)
      setFilteredCoffees(data)
    }
  }, [coffees, selectedOption])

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
                  value=''
                  onChangeText={() => {}}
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

              <View style={styles.filterIconContainer}>
                <Ionicons name='filter' size={s(20)} color={AppColors.white} />
              </View>
            </View>

            {/* Promo Banner */}
            <View style={styles.promoBannerContainer}>
              <PromoBanner />
            </View>
          </LinearGradient>
        </View>

        {/* Badge Selector Slider */}
        <View style={{ marginTop: vs(80) }}>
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
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.white
  },
  headingContainer: {
    height: vs(280),
    width: '100%'
  },
  background: {
    height: vs(280),
    width: '100%',
    padding: sharedPaddingHorizontal,
    paddingVertical: vs(60)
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
    bottom: vs(-70),
    left: sharedPaddingHorizontal,
    right: sharedPaddingHorizontal
  }
})
