import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { commonStyles, textStyles } from '@/src/styles/sharedStyle'
import AppText from '../texts/AppText'


interface SelectableItemChipProps {
    selectedItem: string,
    isSelected?: boolean,
    setSelectedItem: (item: string) => void
}

const SelectableItemChip: React.FC<SelectableItemChipProps> = ({selectedItem, setSelectedItem, isSelected }) => {
  return (
    <View
      key={selectedItem}
      style={
        isSelected
          ? commonStyles.selectedChipStyle
          : commonStyles.unSelectedChipStyle
      }
      onTouchStart={() => setSelectedItem(selectedItem)}
    >
      <AppText
        style={
          isSelected
            ? textStyles.selectedChipTextStyle
            : textStyles.unselectedChipTextStyle
        }
      >
        {selectedItem}
      </AppText>
    </View>
  )
}

export default SelectableItemChip

const styles = StyleSheet.create({})
