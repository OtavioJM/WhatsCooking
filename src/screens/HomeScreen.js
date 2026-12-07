import { useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import mealApi from '../api/mealApi';
import useApiData from '../hooks/useApiData';
import SearchBar from '../components/SearchBar';
import CategoryCard from '../components/CategoryCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function HomeScreen({ navigation }) {
  const [searchText, setSearchText] = useState('');
  const { data, loading, error } = useApiData('/categories.php');

  function handleSearch() {
    const text = searchText.trim();
    if (text === '') return;
    navigation.navigate('MealList', { search: text });
  }

  async function handleSurprise() {
    try {
      const response = await mealApi.get('/random.php');
      const meal = response.data.meals[0];
      navigation.navigate('MealDetails', { id: meal.idMeal });
    } catch (err) {
      Alert.alert('Oops', 'Could not load a random meal. Please try again.');
    }
  }

  function renderCategories() {
    if (loading) {
      return <LoadingSpinner />;
    }

    if (error) {
      return <ErrorMessage message={error} />;
    }

    return (
      <FlatList
        data={data.categories}
        keyExtractor={(item) => item.idCategory}
        numColumns={2}
        renderItem={({ item }) => (
          <CategoryCard
            category={item}
            onPress={() => navigation.navigate('MealList', { category: item.strCategory })}
          />
        )}
        ListFooterComponent={
          <TouchableOpacity style={styles.surpriseButton} onPress={handleSurprise}>
            <Ionicons name="shuffle" size={20} color="#FFFFFF" />
            <Text style={styles.surpriseText}>Surprise me (random meal)</Text>
          </TouchableOpacity>
        }
        keyboardShouldPersistTaps="handled"
      />
    );
  }

  return (
    <View style={styles.container}>
      <SearchBar
        value={searchText}
        onChangeText={setSearchText}
        onSubmit={handleSearch}
        placeholder="Search meals (e.g. pasta)"
      />
      <Text style={styles.title}>Categories</Text>
      {renderCategories()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 15,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 6,
  },
  surpriseButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2E9E5B',
    borderRadius: 10,
    paddingVertical: 14,
    marginTop: 10,
    marginBottom: 20,
  },
  surpriseText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
