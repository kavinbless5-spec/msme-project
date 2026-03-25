import { useState, useEffect, useCallback } from 'react';
import { supplierApi } from '../services/api';

export const useSuppliers = () => {
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [pos, setPos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [suppliersRes, posRes] = await Promise.all([
        supplierApi.getAll(),
        supplierApi.getAllPOs()
      ]);
      setSuppliers(suppliersRes.data.data);
      setPos(posRes.data.data);
    } catch (err) {
      console.error('Failed to fetch supplier data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const createSupplier = async (data: any) => {
    try {
      await supplierApi.create(data);
      await fetchData();
      return true;
    } catch (err) {
      return false;
    }
  };

  const createPO = async (data: any) => {
    try {
      await supplierApi.createPO(data);
      await fetchData();
      return true;
    } catch (err) {
      return false;
    }
  };

  const updatePOStatus = async (id: number, status: string) => {
    try {
      await supplierApi.updatePOStatus(id, status);
      await fetchData();
      return true;
    } catch (err) {
      return false;
    }
  };

  const deletePO = async (id: number) => {
    if (!window.confirm('Delete this purchase order?')) return false;
    try {
      await supplierApi.deletePO(id);
      await fetchData();
      return true;
    } catch (err) {
      return false;
    }
  };

  const reportDamage = async (poId: number) => {
    if (!window.confirm('Mark this shipment as damaged? This will claim insurance and trigger a replacement.')) return false;
    try {
      await supplierApi.reportDamage(poId);
      await fetchData();
      return true;
    } catch (err) {
      return false;
    }
  };

  return { suppliers, pos, loading, refresh: fetchData, createSupplier, createPO, updatePOStatus, deletePO, reportDamage };
};
