import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router, useLocalSearchParams } from 'expo-router';
import LottieView from "lottie-react-native";
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function CardScreen() {
    const params = useLocalSearchParams();
    const amount = params.amount;

    const baseText = "Insert or tap card to pay";
    const [dots, setDots] = useState("");

    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        let count = 0;
        const interval = setInterval(() => {
            count = (count + 1) % 6; // cycles 0 through 5
            setDots(".".repeat(count));
        }, 300); // speed of dots
        return () => clearInterval(interval);
    }, []);

    // Wait 5 seconds to simulate reading card, then show loader for 1s, then navigate
    useEffect(() => {
        const readTimer = setTimeout(() => {
            setIsLoading(true);
            const loadTimer = setTimeout(() => {
                setIsLoading(false);
                router.push({ pathname: '/(tabs)/(payment)/pin', params: { amount } });
            }, 3000); // 1 second loading
            return () => clearTimeout(loadTimer);
        }, 6000); // 5 seconds waiting for card
        return () => clearTimeout(readTimer);
    }, []);

    return (
        <View style={styles.container}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                <MaterialIcons name="arrow-back" size={28} color="#000" />
            </TouchableOpacity>
            <ScrollView contentContainerStyle={styles.contentContainer}>
                <ThemedView style={styles.stepContainer}>
                    <ThemedText type="title">£{amount}</ThemedText>
                </ThemedView>
                <ThemedText type="defaultSemiBold">
                    {baseText}{dots}
                </ThemedText>

                {isLoading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#000" />
                        <ThemedText style={{ marginTop: 20 }}>Processing Payment...</ThemedText>
                    </View>
                ) : (
                    <>
                        <View style={styles.cardLogosContainer}>
                            <FontAwesome name="cc-visa" size={20} color="#1434CB" />
                            <FontAwesome name="cc-mastercard" size={20} color="#EB001B" />
                            <FontAwesome name="cc-amex" size={20} color="#002663" />
                            <FontAwesome name="cc-discover" size={20} color="#FF6000" />
                        </View>
                        <LottieView
                            source={require('@/assets/images/payment-with-card.json')}
                            loop
                            autoPlay
                            style={styles.animation}
                        />
                    </>
                )}
            </ScrollView>
            <ThemedText style={styles.footerText}>Powered by YQN Pay</ThemedText>
        </View >
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        flex: 1,
        paddingHorizontal: 20,
    },
    backButton: {
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
    contentContainer: {
        flexGrow: 1,
        alignItems: 'center',
        paddingBottom: 50,
    },
    stepContainer: {
        gap: 28,
        marginBottom: 12,
        alignItems: 'center',
    },
    animation: {
        width: 350,
        height: 350,
    },
    cardLogosContainer: {
        flexDirection: 'row',
        gap: 25,
        marginTop: 20,
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    loadingContainer: {
        marginTop: 60,
        alignItems: 'center',
        justifyContent: 'center',
    },
    footerText: {
        position: 'absolute',
        bottom: 20,
        left: 0,
        right: 0,
        textAlign: 'center',
        fontSize: 10,
        color: '#aaa',
    },
});
