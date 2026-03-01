import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { ScrollView, StyleSheet, View } from 'react-native';

// Mock data
const TRANSACTIONS = [
  { id: '1', date: '2023-10-24', description: 'Starbucks Coffee', amount: '-£4.50', type: 'expense' },
  { id: '2', date: '2023-10-23', description: 'Tesco Superstore', amount: '-£42.10', type: 'expense' },
  { id: '3', date: '2023-10-22', description: 'Salary Transfer', amount: '+£2,400.00', type: 'income' },
  { id: '4', date: '2023-10-21', description: 'Netflix Subscription', amount: '-£10.99', type: 'expense' },
  { id: '5', date: '2023-10-20', description: 'Uber Rides', amount: '-£15.00', type: 'expense' },
  { id: '6', date: '2023-10-18', description: 'Amazon.co.uk', amount: '-£89.99', type: 'expense' },
  { id: '7', date: '2023-10-15', description: 'Refund - ASOS', amount: '+£34.50', type: 'income' },
];

export default function TransactionsScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <ThemedView style={styles.headerContainer}>
        <ThemedText type="title">Transactions</ThemedText>
      </ThemedView>

      <View style={styles.listContainer}>
        {TRANSACTIONS.map((tx) => (
          <View key={tx.id} style={styles.transactionItem}>
            <View style={styles.iconContainer}>
              <MaterialIcons
                name={tx.type === 'income' ? 'arrow-downward' : 'arrow-upward'}
                size={20}
                color={tx.type === 'income' ? '#4ade80' : '#f87171'}
              />
            </View>
            <View style={styles.detailsContainer}>
              <ThemedText type="defaultSemiBold">{tx.description}</ThemedText>
              <ThemedText style={styles.dateText}>{tx.date}</ThemedText>
            </View>
            <View style={styles.amountContainer}>
              <ThemedText type="defaultSemiBold" style={{ color: tx.type === 'income' ? '#16a34a' : '#000' }}>
                {tx.amount}
              </ThemedText>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    padding: 20,
    paddingTop: 60, // Give space for status bar
  },
  headerContainer: {
    marginBottom: 24,
  },
  listContainer: {
    gap: 16,
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#eee',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  detailsContainer: {
    flex: 1,
  },
  dateText: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 4,
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
});
