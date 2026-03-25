import { useState, useEffect, useCallback } from 'react';
import { alertApi } from '../services/api';

export const useAlerts = (params = {}) => {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAlerts = useCallback(async () => {
    try {
      setLoading(true);
      const response = await alertApi.getAll(params);
      setAlerts(response.data.data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch alerts');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => {
    fetchAlerts();
  }, [fetchAlerts]);

  const updateAlertStatus = async (id: number, status: string) => {
    try {
      await alertApi.updateStatus(id, status);
      await fetchAlerts(); // Refresh
      return true;
    } catch (err) {
      console.error('Failed to update alert:', err);
      return false;
    }
  };

  return { alerts, loading, error, refresh: fetchAlerts, updateAlertStatus };
};
