import { Image, StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function CategoryCard({ category, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: category.strCategoryThumb }} style={styles.image} resizeMode="contain" />
      <Text style={styles.name}>{category.strCategory}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    padding: 10,
    margin: 6,
  },
  image: {
    width: '100%',
    height: 80,
  },
  name: {
    marginTop: 8,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222222',
  },
});
