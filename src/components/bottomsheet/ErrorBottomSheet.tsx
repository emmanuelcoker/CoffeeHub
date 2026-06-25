import { Modal, Pressable, StyleSheet, TouchableOpacity, View } from 'react-native'
import { s, vs } from 'react-native-size-matters'
import { AppColors } from '@/src/styles/colors'
import AppText from '@/src/components/texts/AppText'
import AppButton from '../buttons/AppButton'

export type BottomSheetType = 'error' | 'success'

interface ErrorBottomSheetProps {
    visible: boolean
    type?: BottomSheetType
    title?: string
    message: string
    onDismiss: () => void
}

const ErrorBottomSheet = ({ visible, type = 'error', title, message, onDismiss }: ErrorBottomSheetProps) => {
    const isError = type === 'error'
    const displayTitle = title ?? (isError ? 'Error' : 'Success')
    const iconText = isError ? '✕' : '✓'
    const iconColor = isError ? '#FF4D4D' : '#4CAF50'

    return (
        <Modal
            visible={visible}
            transparent
            animationType='slide'
            onRequestClose={onDismiss}
        >
            <Pressable style={styles.backdrop} onPress={onDismiss}>
                <Pressable style={styles.sheet}>
                    {/* Close icon top right */}
                    <TouchableOpacity style={styles.closeButton} onPress={onDismiss}>
                        <AppText style={styles.closeIcon}>✕</AppText>
                    </TouchableOpacity>

                    {/* Icon */}
                    <View style={[styles.iconContainer, { borderColor: iconColor }]}>
                        <AppText style={[styles.icon, { color: iconColor }]}>{iconText}</AppText>
                    </View>

                    {/* Text content */}
                    <AppText style={styles.title} variant='bold'>{displayTitle}</AppText>
                    <AppText style={styles.message}>{message}</AppText>

                    {/* Okay button */}
                    <AppButton title='Okay' backgroundColor={AppColors.primary} textColor={AppColors.white} style={styles.okayButton} onPress={onDismiss} />    
                </Pressable>
            </Pressable>
        </Modal>
    )
}

export default ErrorBottomSheet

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
        paddingBottom: vs(40),
        paddingTop: vs(20),
        minHeight: vs(280),
        alignItems: 'center',
    },
    closeButton: {
        position: 'absolute',
        top: vs(16),
        right: s(20),
        padding: s(4),
    },
    closeIcon: {
        fontSize: s(18),
        color: AppColors.textFieldBg2,
        opacity: 0.6,
    },
    iconContainer: {
        width: s(60),
        height: s(60),
        borderRadius: s(30),
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: vs(16),
        marginBottom: vs(16),
    },
    icon: {
        fontSize: s(28),
    },
    title: {
        fontSize: s(18),
        color: AppColors.textFieldBg2,
        marginBottom: vs(8),
        textAlign: 'center',
    },
    message: {
        fontSize: s(14),
        color: AppColors.textFieldBg2,
        opacity: 0.7,
        textAlign: 'center',
    },
    okayButton: {
        marginTop: vs(24),
        paddingVertical: vs(10),
        paddingHorizontal: s(40),
        borderRadius: s(10),
        borderWidth: 1,
        borderColor: AppColors.primary,
    },
    okayText: {
        color: AppColors.primary,
        fontSize: s(14),
    },
})
