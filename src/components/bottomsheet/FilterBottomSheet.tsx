import { useState } from 'react'
import { Modal, Pressable, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native'
import { s, vs } from 'react-native-size-matters'
import { AppColors } from '@/src/styles/colors'
import AppText from '@/src/components/texts/AppText'
import AppButton from '@/src/components/buttons/AppButton'
import Slider from '@react-native-community/slider'

export interface FilterOptions {
    category: string
    minPrice: number
    maxPrice: number
    minRating: number
}

interface FilterBottomSheetProps {
    visible: boolean
    categories: string[]
    onDismiss: () => void
    onApply: (filters: FilterOptions) => void
}

const RATING_OPTIONS = [1, 2, 3, 4, 5]

const FilterBottomSheet = ({ visible, categories, onDismiss, onApply }: FilterBottomSheetProps) => {
    const [selectedCategory, setSelectedCategory] = useState('All Coffee')
    const [minPrice, setMinPrice] = useState(0)
    const [maxPrice, setMaxPrice] = useState(20)
    const [minRating, setMinRating] = useState(1)

    const handleApply = () => {
        onApply({ category: selectedCategory, minPrice, maxPrice, minRating })
        onDismiss()
    }

    const handleReset = () => {
        setSelectedCategory('All Coffee')
        setMinPrice(0)
        setMaxPrice(20)
        setMinRating(1)
    }

    return (
        <Modal
            visible={visible}
            transparent
            animationType='slide'
            onRequestClose={onDismiss}
        >
            <Pressable style={styles.backdrop} onPress={onDismiss}>
                <View />
            </Pressable>
            <View style={styles.sheet}>
                    {/* Header */}
                    <View style={styles.header}>
                        <AppText style={styles.title} variant='bold'>Filters</AppText>
                        <TouchableOpacity onPress={onDismiss}>
                            <AppText style={styles.closeIcon}>✕</AppText>
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false} nestedScrollEnabled bounces={false}>
                        {/* Category */}
                        <AppText style={styles.sectionTitle} variant='bold'>Category</AppText>
                        <View style={styles.chipContainer}>
                            {categories.map((cat) => (
                                <TouchableOpacity
                                    key={cat}
                                    style={[
                                        styles.chip,
                                        selectedCategory === cat && styles.chipSelected
                                    ]}
                                    onPress={() => setSelectedCategory(cat)}
                                >
                                    <AppText style={[
                                        styles.chipText,
                                        selectedCategory === cat && styles.chipTextSelected
                                    ]}>{cat}</AppText>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Price Range */}
                        <AppText style={styles.sectionTitle} variant='bold'>Price Range</AppText>
                        <View style={styles.sliderRow}>
                            <AppText style={styles.sliderLabel}>${minPrice.toFixed(1)}</AppText>
                            <AppText style={styles.sliderLabel}> - </AppText>
                            <AppText style={styles.sliderLabel}>${maxPrice.toFixed(1)}</AppText>
                        </View>
                        <AppText style={styles.sliderSubLabel}>Min Price</AppText>
                        <Slider
                            style={styles.slider}
                            minimumValue={0}
                            maximumValue={20}
                            step={0.5}
                            value={minPrice}
                            onValueChange={setMinPrice}
                            minimumTrackTintColor={AppColors.primary}
                            maximumTrackTintColor={AppColors.medGray}
                            thumbTintColor={AppColors.primary}
                        />
                        <AppText style={styles.sliderSubLabel}>Max Price</AppText>
                        <Slider
                            style={styles.slider}
                            minimumValue={0}
                            maximumValue={20}
                            step={0.5}
                            value={maxPrice}
                            onValueChange={setMaxPrice}
                            minimumTrackTintColor={AppColors.primary}
                            maximumTrackTintColor={AppColors.medGray}
                            thumbTintColor={AppColors.primary}
                        />

                        {/* Rating */}
                        <AppText style={styles.sectionTitle} variant='bold'>Minimum Rating</AppText>
                        <View style={styles.ratingContainer}>
                            {RATING_OPTIONS.map((rating) => (
                                <TouchableOpacity
                                    key={rating}
                                    style={[
                                        styles.ratingChip,
                                        minRating === rating && styles.ratingChipSelected
                                    ]}
                                    onPress={() => setMinRating(rating)}
                                >
                                    <AppText style={[
                                        styles.ratingText,
                                        minRating === rating && styles.ratingTextSelected
                                    ]}>★ {rating}+</AppText>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </ScrollView>

                    {/* Action buttons */}
                    <View style={styles.buttonRow}>
                        <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
                            <AppText style={styles.resetText}>Reset</AppText>
                        </TouchableOpacity>
                        <View style={{ flex: 1 }}>
                            <AppButton
                                title='Apply Filters'
                                backgroundColor={AppColors.primary}
                                style={{ borderRadius: s(10), height: vs(45) }}
                                onPress={handleApply}
                            />
                        </View>
                    </View>
                </View>
        </Modal>
    )
}

export default FilterBottomSheet

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    sheet: {
        backgroundColor: AppColors.white,
        borderTopLeftRadius: s(20),
        borderTopRightRadius: s(20),
        paddingHorizontal: s(24),
        paddingBottom: vs(30),
        paddingTop: vs(16),
        maxHeight: '70%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: vs(16),
    },
    title: {
        fontSize: s(18),
        color: AppColors.black,
    },
    closeIcon: {
        fontSize: s(18),
        color: AppColors.black,
        opacity: 0.6,
    },
    sectionTitle: {
        fontSize: s(14),
        color: AppColors.black,
        marginTop: vs(16),
        marginBottom: vs(8),
    },
    chipContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: s(8),
    },
    chip: {
        paddingHorizontal: s(14),
        paddingVertical: vs(6),
        borderRadius: s(20),
        borderWidth: 1,
        borderColor: AppColors.medGray,
    },
    chipSelected: {
        backgroundColor: AppColors.primary,
        borderColor: AppColors.primary,
    },
    chipText: {
        fontSize: s(12),
        color: AppColors.black,
    },
    chipTextSelected: {
        color: AppColors.white,
    },
    sliderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: vs(4),
    },
    sliderLabel: {
        fontSize: s(13),
        color: AppColors.black,
    },
    sliderSubLabel: {
        fontSize: s(11),
        color: AppColors.medGray,
        marginTop: vs(8),
    },
    slider: {
        width: '100%',
        height: vs(30),
    },
    ratingContainer: {
        flexDirection: 'row',
        gap: s(8),
    },
    ratingChip: {
        paddingHorizontal: s(12),
        paddingVertical: vs(6),
        borderRadius: s(20),
        borderWidth: 1,
        borderColor: AppColors.medGray,
    },
    ratingChipSelected: {
        backgroundColor: AppColors.primary,
        borderColor: AppColors.primary,
    },
    ratingText: {
        fontSize: s(12),
        color: AppColors.black,
    },
    ratingTextSelected: {
        color: AppColors.white,
    },
    buttonRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: s(12),
        marginTop: vs(20),
    },
    resetButton: {
        paddingVertical: vs(10),
        paddingHorizontal: s(20),
        borderRadius: s(10),
        borderWidth: 1,
        borderColor: AppColors.medGray,
        height: vs(45),
        justifyContent: 'center',
    },
    resetText: {
        fontSize: s(14),
        color: AppColors.black,
    },
})
