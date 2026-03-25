import { useState, useEffect, useCallback } from 'react';
import { recommendationApi } from '../services/api';

export const useRecommendations = (params = {}) => {
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRecommendations = useCallback(async () => {
    try {
      setLoading(true);
      const response = await recommendationApi.getAll(params);
      setRecommendations(response.data.data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch recommendations');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => {
    fetchRecommendations();
  }, [fetchRecommendations]);

  const approveRecommendation = async (id: number) => {
    try {
      await recommendationApi.approve(id);
      await fetchRecommendations();
      return true;
    } catch (err) {
      console.error('Failed to approve recommendation:', err);
      return false;
    }
  };

  return { recommendations, loading, error, refresh: fetchRecommendations, approveRecommendation };
};
