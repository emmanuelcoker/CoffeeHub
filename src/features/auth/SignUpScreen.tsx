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
import { useCreateProfile } from '@/src/hooks/auth'
import LoadingOverlay from '@/src/components/loading/LoadingOverlay'
import ErrorBottomSheet from '@/src/components/bottomsheet/ErrorBottomSheet'

const SignUpScreen = () => {
 const router = useRouter()
 const [name, setName] = useState('')
 const [email, setEmail] = useState('')
 const [password, setPassword] = useState('')
 const { mutate: createProfile, isPending } = useCreateProfile()
 const [errorMessage, setErrorMessage] = useState<string | null>(null)
 const [nameError, setNameError] = useState<string | null>(null)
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
    setNameError(null)
    setEmailError(null)
    setPasswordError(null)

    if (!name.trim()) {
      setNameError('Username is required')
      valid = false
    }
    if (!email.trim()) {
      setEmailError('Email is required')
      valid = false
    }
    if (!password.trim()) {
      setPasswordError('Password is required')
      valid = false
    }
    return valid
  }

  const handleSignUp = () => {
    if (!validate()) return

    createProfile({ name, email, password }, {
      onSuccess: () => {
        router.replace('/dashboard')
      },
      onError: (error) => {
        setErrorMessage(error.message)
      },
    })
  }

  const handleSignIn = () => {
    router.push('/auth/signin')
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
              Get Started
            </AppText>

            {/* Input fields for sign up */}
            <View style={{ width: '100%' }}>
              <AppTextInput 
                  value={name}
                  style={styles.input}
                  placeholder='username'
                  backgroundColor='transparent'
                  onChangeText={(text) => { setName(text); setNameError(null) }}
                  keyboardType={KeyboardType.DEFAULT}
                  borderColor={nameError ? 'red' : undefined}
              />
              {nameError && <AppText style={styles.errorText}>{nameError}</AppText>}
            </View>

            <View style={{ width: '100%' }}>
              <AppTextInput 
                  value={email}
                  style={styles.input}
                  placeholder='email'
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
                title={isPending ? 'Signing Up...' : 'Sign Up'}
                backgroundColor={AppColors.primary}
                style={{ borderRadius: s(10), height: vs(45) }}
                onPress={handleSignUp}
              />

              <View style={styles.signInContainer}>
                <AppText style={styles.signInText}>Already have an account? </AppText>
                <TouchableOpacity onPress={handleSignIn}>
                  <AppText style={styles.signInLink}>Sign In</AppText>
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

export default SignUpScreen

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
      signInContainer: {
        flexDirection: 'row',
        marginTop: vs(10),
      },
      signInText: {
        color: AppColors.white,
        fontSize: s(13),
      },
      signInLink: {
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
