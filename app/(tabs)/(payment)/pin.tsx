import { ThemedText } from "@/components/themed-text";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router } from 'expo-router';
import { useRef, useState } from "react";
import { ActivityIndicator, Animated, Keyboard, StyleSheet, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";

export default function PinScreen() {
    const [pin, setPin] = useState(['', '', '', '']);
    const inputs = useRef<Array<TextInput | null>>([]);

    const [isLoading, setIsLoading] = useState(false);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [toastType, setToastType] = useState<'success' | 'error'>('success');
    const toastOpacity = useRef(new Animated.Value(0)).current;

    const handleChange = (text: string, index: number) => {
        const newPin = [...pin];
        newPin[index] = text;
        setPin(newPin);

        // Move to next input if typing a number
        if (text && index < 3) {
            inputs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        // Move to previous input on backspace if current is empty
        if (e.nativeEvent.key === 'Backspace' && !pin[index] && index > 0) {
            inputs.current[index - 1]?.focus();
        }
    };

    const handleProceed = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            const enteredPin = pin.join('');
            if (enteredPin === '1234') {
                showToastMessage('Payment Successful!', 'success');
            } else {
                showToastMessage('Invalid PIN', 'error');
            }
        }, 5000);
    };

    const showToastMessage = (message: string, type: 'success' | 'error') => {
        setToastMessage(message);
        setToastType(type);
        setShowToast(true);
        Animated.sequence([
            Animated.timing(toastOpacity, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }),
            Animated.delay(2000),
            Animated.timing(toastOpacity, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            })
        ]).start(() => {
            setShowToast(false);
            if (type === 'success') {
                if (router.canDismiss()) {
                    router.dismissAll();
                }
                router.replace('/(tabs)/transactions');
            }
        });
    };

    return (
        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
            <View style={styles.container}>
                <ThemedText type="defaultSemiBold" style={styles.title}>Enter your PIN</ThemedText>
                <View style={styles.pinContainer}>
                    {[0, 1, 2, 3].map((index) => (
                        <TextInput
                            key={index}
                            ref={(ref) => { inputs.current[index] = ref; }}
                            style={styles.pinBox}
                            keyboardType="number-pad"
                            maxLength={1}
                            value={pin[index]}
                            onChangeText={(text) => handleChange(text, index)}
                            onKeyPress={(e) => handleKeyPress(e, index)}
                            secureTextEntry
                        />
                    ))}
                </View>
                <TouchableOpacity style={styles.proceedButton} onPress={handleProceed} disabled={isLoading}>
                    {isLoading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <ThemedText type="subtitle" style={{ color: '#fff' }}>Proceed</ThemedText>
                    )}
                </TouchableOpacity>

                {showToast && (
                    <Animated.View style={[styles.toastContainer, { opacity: toastOpacity }]}>
                        <MaterialIcons name={toastType === 'success' ? "check-circle" : "error"} size={24} color={toastType === 'success' ? "#4ade80" : "#ef4444"} />
                        <ThemedText style={styles.toastText}>{toastMessage}</ThemedText>
                    </Animated.View>
                )}
                <ThemedText style={styles.footerText}>Powered by YQN Pay</ThemedText>
            </View>
        </TouchableWithoutFeedback>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        padding: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        marginBottom: 30,
    },
    pinContainer: {
        flexDirection: 'row',
        gap: 16,
    },
    pinBox: {
        width: 50,
        height: 60,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        fontSize: 24,
        textAlign: 'center',
        backgroundColor: '#f9f9f9',
    },
    proceedButton: {
        marginTop: 200,
        backgroundColor: '#000',
        padding: 14,
        borderRadius: 20,
        alignItems: 'center',
        width: '50%'
    },
    toastContainer: {
        position: 'absolute',
        top: 80,
        backgroundColor: '#333',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 30,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
        elevation: 5,
    },
    toastText: {
        color: '#fff',
        fontWeight: '600',
    },
    footerText: {
        position: 'absolute',
        bottom: 20,
        fontSize: 10,
        color: '#aaa',
    },
});