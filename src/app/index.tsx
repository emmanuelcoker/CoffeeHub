import { StatusBar } from 'expo-status-bar'
import { Image, StyleSheet, Text, View } from 'react-native'
import AppSafeView from '../components/views/AppSafeView'
import { AppColors } from '../styles/colors'
import AppText from '../components/texts/AppText'
import { s, vs } from 'react-native-size-matters'
import AppButton from '../components/buttons/AppButton'
import { useRouter } from 'expo-router'
import { textStyles } from '../styles/sharedStyle'

export default function App () {
  const router = useRouter()

  const handleGetStarted = () => {
    router.push('/auth/signup')
  }

  const handleSignIn = () => {
    router.push('/auth/signin')
  }

  return (
    <AppSafeView style={styles.container}>
      {/* background container */}
      <View style={styles.imageContainer}>
        <Image
          source={require('../../assets/img/landing_banner.png')}
          style={styles.banner}
          resizeMode='contain'
        />
      </View>

      <View style={styles.textContainer}>
        <AppText style={styles.bannerTitle} variant='bold'>
          Fall in Love with Coffee in Blissful Delight!
        </AppText>

        <AppText style={styles.bannerSubtitle} variant='medium'>
          Welcome to our cozy coffee corner, where every cup is a delightful for
          you.
        </AppText>

        <View style={styles.button}>
          <AppButton
            title='Get Started'
            backgroundColor={AppColors.primary}
            style={{ borderRadius: s(10), height: vs(45), flex: 1, marginRight: s(10)}}
            onPress={handleGetStarted}
          />

           <AppButton
            title='Sign In'
            backgroundColor={AppColors.black}
            textColor={AppColors.primary}
            style={{ borderRadius: s(10), height: vs(45), borderWidth: s(1), borderColor: AppColors.primary, flex: 1}}
            onPress={handleSignIn}
          />
        </View>
      </View>
    </AppSafeView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.black
  },
  imageContainer: {
    flex: 0.6,
    backgroundColor: AppColors.black
  },
  textContainer: {
    flex: 1,
    position: 'absolute',
    bottom: vs(20),
    left: s(0),
    right: s(0),
    gap: vs(10),
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: s(20),
    backgroundColor: 'transparent'
  },
  banner: { width: '100%', height: '100%', },
  bannerTitle: {
    ...textStyles.primaryText,
  },
  bannerSubtitle: {
    ...textStyles.secondaryText
  },
  button: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: vs(50),
    marginTop: vs(20)
  }
})
