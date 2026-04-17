import {
  FlatList,
  StyleSheet,
  Text,
  Touchable,
  TouchableOpacity,
  View
} from 'react-native'
import React from 'react'
import { s } from 'react-native-size-matters'
import SimpleBadge from '../badge/SimpleBadge'
import { AppColors } from '@/src/styles/colors'

interface BadgeSelectorSliderProps {
  options: string[]
  selectedOption: string
  onSelectOption: (option: string) => void
}

const BadgeSelectorSlider: React.FC<BadgeSelectorSliderProps> = ({
  options,
  selectedOption,
  onSelectOption
}) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={options}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={item => item}
        renderItem={({ item }) => {
          const isSelected = item === selectedOption
          return (
            <TouchableOpacity onPress={() => onSelectOption(item)}>
              <SimpleBadge
                text={item}
                style={{
                  backgroundColor: isSelected
                    ? AppColors.primary
                    : AppColors.lightGray,
                  marginRight: s(10),
                    paddingVertical: s(4),
                    paddingHorizontal: s(8)
                }}
                textStyle = {{
                  color: isSelected ? AppColors.white : AppColors.textFieldBg2,
                  fontWeight: isSelected ? '700' : '400',
                  fontSize: s(14)
                }}
              />
            </TouchableOpacity>
          )
        }}
      />
    </View>
  )
}

export default BadgeSelectorSlider

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: s(10)
  }
})
