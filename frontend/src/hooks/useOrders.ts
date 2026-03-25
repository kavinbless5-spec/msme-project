import { useState, useEffect, useCallback } from 'react';
import { orderApi } from '../services/api';

export const useOrders = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      const response = await orderApi.getAll();
      setOrders(response.data.data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const createOrder = async (data: any) => {
    try {
      await orderApi.create(data);
      await fetchOrders();
      return true;
    } catch (err) {
      console.error('Failed to create order:', err);
      return false;
    }
  };

  const deleteOrder = async (id: number) => {
    if (!window.confirm('Delete this order?')) return false;
    try {
      await orderApi.delete(id);
      await fetchOrders();
      return true;
    } catch (err) {
      return false;
    }
  };

  return { orders, loading, error, refresh: fetchOrders, createOrder, deleteOrder };
};
