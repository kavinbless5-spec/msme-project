import { useState, useEffect, useCallback } from 'react';
import { capacityApi } from '../services/api';

export const useCapacity = () => {
  const [capacities, setCapacities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCapacities = useCallback(async () => {
    try {
      setLoading(true);
      const response = await capacityApi.getAll();
      setCapacities(response.data.data);
    } catch (err) {
      console.error('Failed to fetch capacities:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCapacities();
  }, [fetchCapacities]);

  const updateCapacity = async (id: number, data: any) => {
    try {
      await capacityApi.update(id, data);
      await fetchCapacities();
      return true;
    } catch (err) {
      return false;
    }
  };

  return { capacities, loading, refresh: fetchCapacities, updateCapacity };
};
