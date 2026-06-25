import { ActivityIndicator, Modal, StyleSheet, View } from 'react-native'
import { AppColors } from '@/src/styles/colors'

interface LoadingOverlayProps {
    visible: boolean
}

const LoadingOverlay = ({ visible }: LoadingOverlayProps) => {
    return (
        <Modal visible={visible} transparent animationType='fade'>
            <View style={styles.container}>
                <ActivityIndicator size='large' color={AppColors.primary} />
            </View>
        </Modal>
    )
}

export default LoadingOverlay

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
})
