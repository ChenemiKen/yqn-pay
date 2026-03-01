import { HelloWave } from '@/components/hello-wave';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function PaymentScreen() {
  const [amount, setAmount] = useState('');

  const handlePress = (val: string) => {
    if (val === 'del') {
      setAmount(prev => prev.slice(0, -1));
    } else if (val === '.') {
      if (!amount.includes('.')) setAmount(prev => prev + '.');
    } else if (val === '00') {
      if (amount === '' || amount === '0') setAmount('0');
      else setAmount(prev => prev + '00');
    } else {
      if (amount === '0') setAmount(val);
      else setAmount(prev => prev + val);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="subtitle">Make a Payment</ThemedText>
        <HelloWave />
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="defaultSemiBold">Enter amount: </ThemedText>
        <View style={styles.amountContainer}>
          <View style={styles.amountDisplay}>
            <ThemedText type="title" style={{ opacity: amount ? 1 : 0.5 }}>
              £{amount || '0.00'}
            </ThemedText>
          </View>
          <TouchableOpacity style={styles.deleteButton} onPress={() => handlePress('del')}>
            <MaterialIcons name="backspace" size={28} color="#000" />
          </TouchableOpacity>
        </View>
      </ThemedView>

      <View style={styles.keypadContainer}>
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '.', '0'].map((key) => (
          <TouchableOpacity key={key} style={styles.keypadButton} onPress={() => handlePress(key)}>
            <ThemedText type="title" style={{ color: '#000' }}>{key}</ThemedText>
          </TouchableOpacity>
        ))}
      </View>

      <ThemedView style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, (!amount || parseFloat(amount) <= 0) && styles.buttonDisabled]}
          disabled={!amount || parseFloat(amount) <= 0}
          onPress={() => router.push({ pathname: '/(tabs)/(payment)/card', params: { amount } })}>
          <ThemedText type="subtitle" style={{ color: '#fff' }}>Checkout - £{amount || '0.00'}</ThemedText>
        </TouchableOpacity>
      </ThemedView>
      <ThemedText style={styles.footerText}>Powered by YQN Pay</ThemedText>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 20,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
    width: '100%',
    justifyContent: 'center',
  },
  stepContainer: {
    gap: 8,
    marginBottom: 20,
    width: '100%',
    justifyContent: 'center',
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    gap: 12,
  },
  amountDisplay: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9f9f9',
  },
  deleteButton: {
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
  },
  keypadContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
    maxWidth: 320,
    marginTop: 35,
  },
  keypadButton: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: '#f0f0f0',
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonContainer: {
    gap: 8,
    marginBottom: 10,
    width: '100%',
    justifyContent: 'center',
    marginTop: -100,
  },
  button: {
    backgroundColor: '#000',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    width: '100%',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  footerText: {
    position: 'absolute',
    bottom: -20,
    left: 0,
    right: 0,
    textAlign: 'center',
    fontSize: 10,
    color: '#aaa',
  },
});
