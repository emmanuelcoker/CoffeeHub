import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { s, vs } from 'react-native-size-matters'
import { sharedPaddingHorizontal, textStyles } from '@/src/styles/sharedStyle'
import { MaterialCommunityIcons } from '@expo/vector-icons'
import { AppColors } from '@/src/styles/colors'
import AppText from '../texts/AppText'

interface AppTopBarProps {
    title: string,
    rightIcon?: React.ReactNode,
    onBackPress?: () => void
}


const AppTopBar: React.FC<AppTopBarProps> = ({ title, rightIcon, onBackPress }) => {
  return (
    <View style={styles.container}>

      <TouchableOpacity onPress={onBackPress} style={{flex: 0.5}}>
         <MaterialCommunityIcons name='chevron-left' size={s(24)} color={AppColors.textFieldBg}/>
      </TouchableOpacity>
     

      <AppText style={styles.title}>{title}</AppText>

        {/* Placeholder for right icon */}
        {rightIcon ? rightIcon : <View style={{ flex: 0.5 }} />}
    </View>
  )
}

export default AppTopBar

const styles = StyleSheet.create({
    container: {
        width: '100%',
        paddingVertical: vs(10),
        paddingHorizontal: sharedPaddingHorizontal,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    title: {
        ...textStyles.primaryText,
        fontSize: s(16),
        color: AppColors.textFieldBg2,
        width: 'auto',
        paddingHorizontal: 0,
        flex:  4,
    }
})
