import { Stack } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PaymentStack() {

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            <Stack>
                <Stack.Screen name="index" options={{ headerShown: false }} />
                <Stack.Screen name="card" options={{ headerShown: false }} />
                <Stack.Screen name="pin" options={{ headerShown: false }} />
            </Stack>
        </SafeAreaView>
    );
}
