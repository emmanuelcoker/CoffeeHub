import { StatusBar } from 'expo-status-bar'
import { Animated, Image, Keyboard, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useEffect, useRef, useState } from 'react'

import { useRouter } from 'expo-router'
import AppSafeView from '@/src/components/views/AppSafeView'
import AppButton from '@/src/components/buttons/AppButton'
import { AppColors } from '@/src/styles/colors'
import { s, vs } from 'react-native-size-matters'
import { textStyles } from '@/src/styles/sharedStyle'
import AppTextInput from '@/src/components/input/AppTextInput'
import { KeyboardType } from '@/src/types/KeyboardType'
import AppText from '@/src/components/texts/AppText'
import { useLogin } from '@/src/hooks/auth'
import LoadingOverlay from '@/src/components/loading/LoadingOverlay'
import ErrorBottomSheet from '@/src/components/bottomsheet/ErrorBottomSheet'

const SignInScreen = () => {
 const router = useRouter()
 const [email, setEmail] = useState('')
 const [password, setPassword] = useState('')
 const { mutate: login, isPending } = useLogin()
 const [errorMessage, setErrorMessage] = useState<string | null>(null)
 const [emailError, setEmailError] = useState<string | null>(null)
 const [passwordError, setPasswordError] = useState<string | null>(null)
 const translateY = useRef(new Animated.Value(0)).current
 const overlayOpacity = useRef(new Animated.Value(0)).current

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow'
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide'

    const onShow = Keyboard.addListener(showEvent, (e) => {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: -e.endCoordinates.height,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(overlayOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start()
    })

    const onHide = Keyboard.addListener(hideEvent, () => {
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(overlayOpacity, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start()
    })

    return () => {
      onShow.remove()
      onHide.remove()
    }
  }, [])

  const validate = (): boolean => {
    let valid = true
    setEmailError(null)
    setPasswordError(null)

    if (!email.trim()) {
      setEmailError('Email or username is required')
      valid = false
    }
    if (!password.trim()) {
      setPasswordError('Password is required')
      valid = false
    }
    return valid
  }

  const handleSignIn = () => {
    if (!validate()) return

    login({ email, password }, {
      onSuccess: () => {
        router.replace('/dashboard')
      },
      onError: (error) => {
        setErrorMessage(error.message)
      },
    })
  }

  const handleGetStarted = () => {
    router.push('/auth/signup')
  }

  const handleForgotPassword = () => {
    // Implement forgot password functionality here
  }

  return (
    <AppSafeView style={styles.container}>
      {/* background image */}
      <Image
        source={require('../../../assets/img/landing_banner.png')}
        style={styles.backgroundImage}
        resizeMode='cover'
      />
      <Animated.View
        style={[styles.overlay, { opacity: overlayOpacity }]}
        pointerEvents='none'
      />

      <Animated.View style={{ flex: 1, transform: [{ translateY }] }}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, justifyContent: 'flex-end' }}
          keyboardShouldPersistTaps='handled'
        >
          <View style={styles.textContainer}>

            <AppText style={styles.bannerTitle} variant='bold'>
              Welcome Back
            </AppText>

            {/* Input fields for email and password */}
            <View style={{ width: '100%' }}>
              <AppTextInput 
                  value={email}
                  style={styles.input}
                  placeholder='email or username'
                  backgroundColor='transparent'
                  onChangeText={(text) => { setEmail(text); setEmailError(null) }}
                  keyboardType={KeyboardType.EMAIL_ADDRESS}
                  borderColor={emailError ? 'red' : undefined}
              />
              {emailError && <AppText style={styles.errorText}>{emailError}</AppText>}
            </View>

            <View style={{ width: '100%' }}>
              <AppTextInput 
                  value={password}
                  style={styles.input}
                  placeholder='password'
                  onChangeText={(text) => { setPassword(text); setPasswordError(null) }}
                  backgroundColor='transparent'
                  keyboardType={KeyboardType.DEFAULT}
                  secureTextEntry={true}
                  borderColor={passwordError ? 'red' : undefined}
              />
              {passwordError && <AppText style={styles.errorText}>{passwordError}</AppText>}
            </View>

            <View style={styles.button}>
              <AppButton
                title={isPending ? 'Signing In...' : 'Sign In'}
                backgroundColor={AppColors.primary}
                style={{ borderRadius: s(10), height: vs(45) }}
                onPress={handleSignIn}
              />
              <TouchableOpacity onPress={handleForgotPassword}>
                <AppText style={styles.link}>Forgot Password?</AppText>
              </TouchableOpacity>

              <View style={styles.getStartedContainer}>
                <AppText style={styles.getStartedText}>Don't have an account? </AppText>
                <TouchableOpacity onPress={handleGetStarted}>
                  <AppText style={styles.getStartedLink}>Get Started</AppText>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </Animated.View>

      <LoadingOverlay visible={isPending} />
      <ErrorBottomSheet
        visible={!!errorMessage}
        message={errorMessage ?? ''}
        onDismiss={() => setErrorMessage(null)}
      />
    </AppSafeView>
  )
}

export default SignInScreen

const styles = StyleSheet.create({
      container: {
        flex: 1,
        backgroundColor: AppColors.black
      },
      backgroundImage: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '50%',
        width: '100%',
      },
      overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '50%',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
      },
      textContainer: {
        flex: 1,
        gap: vs(10),
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingHorizontal: s(20),
        paddingBottom: vs(40),
        backgroundColor: 'transparent'
      },
      bannerTitle: {
        ...textStyles.primaryText,
        fontSize: s(24),
        color: AppColors.white,
      },
      bannerSubtitle: {
        ...textStyles.secondaryText
      },

      input: {
        marginVertical: vs(10),
      },
      button: {
        width: '100%',
        marginHorizontal: s(20),
        justifyContent: 'flex-end',
        alignItems: 'center',
        marginBottom: vs(50),
        marginTop: vs(20)
      },
      link: {
        color: AppColors.primary,
        fontSize: s(13),
        marginTop: vs(12),
      },
      getStartedContainer: {
        flexDirection: 'row',
        marginTop: vs(10),
      },
      getStartedText: {
        color: AppColors.white,
        fontSize: s(13),
      },
      getStartedLink: {
        color: AppColors.primary,
        fontSize: s(13),
      },
      errorText: {
        color: 'red',
        fontSize: s(11),
        marginTop: vs(2),
        marginLeft: s(4),
      }
})