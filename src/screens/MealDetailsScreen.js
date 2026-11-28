import { StyleSheet, Text, View } from 'react-native';

export default function MealDetailsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Meal Details</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  text: {
    fontSize: 18,
    color: '#222222',
  },
});