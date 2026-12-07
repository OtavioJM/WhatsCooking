import { useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import useApiData from '../hooks/useApiData';
import SearchBar from '../components/SearchBar';
import MealCard from '../components/MealCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function MealListScreen({ route, navigation }) {
  const { search, category } = route.params;
  const [filterText, setFilterText] = useState('');

  let url = '';
  if (search) {
    url = '/search.php?s=' + encodeURIComponent(search);
  } else {
    url = '/filter.php?c=' + encodeURIComponent(category);
  }

  const { data, loading, error } = useApiData(url);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  const meals = data && data.meals ? data.meals : [];
  const filteredMeals = meals.filter((meal) =>
    meal.strMeal.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <SearchBar value={filterText} onChangeText={setFilterText} placeholder="Filter results" />
      <FlatList
        data={filteredMeals}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) => (
          <MealCard
            meal={item}
            onPress={() => navigation.navigate('MealDetails', { id: item.idMeal })}
          />
        )}
        ListEmptyComponent={
          <ErrorMessage message="No meals found. Try another search." icon="restaurant-outline" />
        }
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 15,
  },
});
