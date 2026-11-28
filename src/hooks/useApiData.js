import { useEffect, useState } from 'react';
import mealApi from '../api/mealApi';

export default function useApiData(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const response = await mealApi.get(url);
        setData(response.data);
      } catch (err) {
        setError('Something went wrong. Please check your connection and try again.');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [url]);

  return { data, loading, error };
}
