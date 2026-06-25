import { Modal, Pressable, StyleSheet, TouchableOpacity, View } from 'react-native'
import { s, vs } from 'react-native-size-matters'
import { AppColors } from '@/src/styles/colors'
import AppText from '@/src/components/texts/AppText'
import AppButton from '../buttons/AppButton'
import AppTextInput from '../input/AppTextInput'

interface OrderAddressBottomSheetProps {
    visible: boolean
    address: string,
    note: string,
    onAddressChange: (address: string) => void,
    onNoteChange: (note: string) => void,
    onDismiss: () => void
}

const OrderAddressBottomSheet = ({ visible, address, note, onAddressChange, onNoteChange, onDismiss }: OrderAddressBottomSheetProps) => {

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

                       <AppText style={styles.title} variant='bold'>Edit Address</AppText>

                    {/* Text content */}
                    <AppTextInput placeholder='Enter your address details' placeholderTextColor={AppColors.disabledGray} style={styles.input} value={address} onChangeText={onAddressChange} />
                    <AppTextInput numberOfLines={10} multiline returnKeyType='default' placeholder='Enter any notes' placeholderTextColor={AppColors.disabledGray} style={styles.noteInput} value={note} onChangeText={onNoteChange} />

                    {/* Okay button */}
                    <AppButton title='Submit' backgroundColor={AppColors.primary} textColor={AppColors.white} style={styles.okayButton} onPress={onDismiss} />    
                </Pressable>
            </Pressable>
        </Modal>
    )
}

export default OrderAddressBottomSheet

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
    title: {
        fontSize: s(18),
        color: AppColors.textFieldBg2,
        marginBottom: vs(12),
        marginTop: vs(20),
        textAlign: 'left',
        width: '100%',  
    },
    input: {
        fontSize: s(14),
        color: AppColors.textFieldBg2,
        opacity: 0.7,
        marginVertical: vs(12),
    },
    noteInput: {
        fontSize: s(14),
        color: AppColors.textFieldBg2,
        opacity: 0.7,
        marginVertical: vs(12),
        height: vs(100),
        textAlignVertical: 'top',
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
