import React, { useEffect, useState } from 'react'
import {
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  TextStyle,
  ViewStyle
} from 'react-native'
import AppText from './AppText'
import { s } from 'react-native-size-matters'
import { AppColors } from '@/src/styles/colors'

interface ReadMoreTextProps {
  text: string
  numberOfLines?: number
  style?: ViewStyle
}

const ReadMoreText = ({
  text,
  numberOfLines = 3,
  style = {}
}: ReadMoreTextProps) => {
  const [expanded, setExpanded] = useState(false)
  const [showReadMore, setShowReadMore] = useState(false)

  useEffect(() => {
    setShowReadMore(false) // Reset showReadMore when text changes
    if (text.length > 100) {
      setShowReadMore(true)
    }
  }, [text])

  return (
    <View>
      <AppText
        numberOfLines={expanded ? undefined : numberOfLines}
        style={[style, styles.text]}
      >
        {text}
      </AppText>

      {showReadMore && (
        <TouchableOpacity onPress={() => setExpanded(!expanded)}>
          <AppText style={styles.readMore}>
            {expanded ? 'Read less' : 'Read more'}
          </AppText>
        </TouchableOpacity>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  text: {
    fontSize: s(14),
    lineHeight: s(20)
  },
  readMore: {
    color: AppColors.primary,
    marginTop: s(4),
    fontWeight: '600',
  }
})

export default ReadMoreText
