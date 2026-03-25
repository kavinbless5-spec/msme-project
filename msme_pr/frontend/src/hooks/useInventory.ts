import { useState, useEffect, useCallback } from 'react';
import { inventoryApi, productApi } from '../services/api';

export const useInventory = () => {
  const [inventory, setInventory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchInventory = useCallback(async () => {
    try {
      setLoading(true);
      const response = await inventoryApi.getAll();
      setInventory(response.data.data);
      setError(null);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch inventory');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInventory();
  }, [fetchInventory]);

  const updateStock = async (productId: number, data: any) => {
    try {
      await inventoryApi.update(productId, data);
      await fetchInventory();
      return true;
    } catch (err) {
      console.error('Failed to update inventory:', err);
      return false;
    }
  };

  const createProduct = async (data: any) => {
    try {
      await productApi.create(data);
      await fetchInventory();
      return true;
    } catch (err) {
      console.error('Failed to create product:', err);
      return false;
    }
  };

  const updateProduct = async (id: number, data: any) => {
    try {
      await productApi.update(id, data);
      await fetchInventory();
      return true;
    } catch (err) {
      console.error('Failed to update product:', err);
      return false;
    }
  };

  const deleteProduct = async (id: number) => {
    if (!window.confirm('Are you sure? This will delete all related orders and history.')) return false;
    try {
      await productApi.delete(id);
      await fetchInventory();
      return true;
    } catch (err) {
      console.error('Failed to delete product:', err);
      return false;
    }
  };

  return { 
    inventory, 
    loading, 
    error, 
    refresh: fetchInventory, 
    updateStock, 
    createProduct, 
    updateProduct, 
    deleteProduct 
  };
};
