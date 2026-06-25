import { useState } from 'react'
import { ActivityIndicator, Modal, Pressable, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native'
import { s, vs } from 'react-native-size-matters'
import { AppColors } from '@/src/styles/colors'
import AppText from '@/src/components/texts/AppText'
import { Ionicons } from '@expo/vector-icons'
import { PickupLocation } from '@/src/models/PickupLocation'
import { usePickupLocations } from '@/src/hooks/pickup'

interface PickupLocationDropdownProps {
    selectedLocation: PickupLocation | null
    onSelect: (location: PickupLocation) => void
}

const PickupLocationDropdown = ({ selectedLocation, onSelect }: PickupLocationDropdownProps) => {
    const [expanded, setExpanded] = useState(false)
    const { data: locations, isLoading } = usePickupLocations()

    const handleSelect = (location: PickupLocation) => {
        onSelect(location)
        setExpanded(false)
    }

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.selector}
                onPress={() => setExpanded(!expanded)}
                activeOpacity={0.7}
            >
                <View style={styles.selectorContent}>
                    <Ionicons name='location-outline' size={s(18)} color={AppColors.primary} />
                    <View style={styles.selectorText}>
                        {selectedLocation ? (
                            <>
                                <AppText style={styles.locationName}>{selectedLocation.name}</AppText>
                                <AppText style={styles.locationAddress}>{selectedLocation.address}</AppText>
                            </>
                        ) : (
                            <AppText style={styles.placeholder}>Select a pickup location</AppText>
                        )}
                    </View>
                </View>
                <Ionicons
                    name={expanded ? 'chevron-up' : 'chevron-down'}
                    size={s(18)}
                    color={AppColors.textGray}
                />
            </TouchableOpacity>

            <Modal
                visible={expanded}
                transparent
                animationType='fade'
                onRequestClose={() => setExpanded(false)}
            >
                <Pressable style={styles.modalBackdrop} onPress={() => setExpanded(false)}>
                    <View style={styles.dropdown}>
                        <View style={styles.dropdownHeader}>
                            <AppText style={styles.dropdownTitle} variant='bold'>Select Pickup Location</AppText>
                            <TouchableOpacity onPress={() => setExpanded(false)}>
                                <Ionicons name='close' size={s(20)} color={AppColors.textGray} />
                            </TouchableOpacity>
                        </View>
                        {isLoading ? (
                            <ActivityIndicator size='small' color={AppColors.primary} style={styles.loader} />
                        ) : (
                            <ScrollView showsVerticalScrollIndicator>
                                {locations?.map((item) => (
                                    <TouchableOpacity
                                        key={item.id}
                                        style={[
                                            styles.dropdownItem,
                                            selectedLocation?.id === item.id && styles.dropdownItemSelected
                                        ]}
                                        onPress={() => handleSelect(item)}
                                        activeOpacity={0.7}
                                    >
                                        <Ionicons
                                            name={selectedLocation?.id === item.id ? 'radio-button-on' : 'radio-button-off'}
                                            size={s(16)}
                                            color={selectedLocation?.id === item.id ? AppColors.primary : AppColors.medGray}
                                        />
                                        <View style={styles.itemText}>
                                            <AppText style={[
                                                styles.itemName,
                                                selectedLocation?.id === item.id && { color: AppColors.primary }
                                            ]}>{item.name}</AppText>
                                            <AppText style={styles.itemAddress}>{item.address}</AppText>
                                        </View>
                                        <AppText style={styles.distance}>{item.distance}</AppText>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        )}
                    </View>
                </Pressable>
            </Modal>
        </View>
    )
}

export default PickupLocationDropdown

const styles = StyleSheet.create({
    container: {
        marginTop: vs(12),
        zIndex: 10,
    },
    selector: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: AppColors.medGray,
        borderRadius: s(12),
        paddingHorizontal: s(12),
        paddingVertical: vs(12),
        backgroundColor: AppColors.white,
    },
    selectorContent: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: s(10),
    },
    selectorText: {
        flex: 1,
    },
    locationName: {
        fontSize: s(14),
        fontWeight: '600',
        color: AppColors.textFieldBg2,
    },
    locationAddress: {
        fontSize: s(11),
        color: AppColors.textGray,
        marginTop: vs(2),
    },
    placeholder: {
        fontSize: s(13),
        color: AppColors.medGray,
    },
    dropdown: {
        backgroundColor: AppColors.white,
        borderTopLeftRadius: s(20),
        borderTopRightRadius: s(20),
        paddingTop: vs(16),
        paddingBottom: vs(30),
        maxHeight: '60%',
    },
    dropdownHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: s(20),
        marginBottom: vs(8),
    },
    dropdownTitle: {
        fontSize: s(16),
        color: AppColors.textFieldBg2,
    },
    modalBackdrop: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    loader: {
        paddingVertical: vs(16),
    },
    dropdownItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: s(20),
        paddingVertical: vs(12),
        gap: s(10),
        borderBottomWidth: 1,
        borderBottomColor: AppColors.lightGray,
    },
    dropdownItemSelected: {
        backgroundColor: `${AppColors.primary}10`,
    },
    itemText: {
        flex: 1,
    },
    itemName: {
        fontSize: s(13),
        fontWeight: '500',
        color: AppColors.textFieldBg2,
    },
    itemAddress: {
        fontSize: s(11),
        color: AppColors.textGray,
        marginTop: vs(2),
    },
    distance: {
        fontSize: s(11),
        color: AppColors.medGray,
    },
})
