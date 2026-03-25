import React, { useState } from 'react';
import { useInventory } from '../hooks/useInventory';
import { engineApi } from '../services/api';
import { clsx } from 'clsx';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine 
} from 'recharts';
import { 
  TrendingUp, Eye, ShieldCheck, AlertCircle, Plus, Edit, Trash2, X, Save 
} from 'lucide-react';

const InventoryView: React.FC = () => {
  const { inventory, loading, createProduct, updateProduct, deleteProduct, updateStock } = useInventory();
  
  // Selection & Projections
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [projections, setProjections] = useState<any[]>([]);
  const [loadingProjections, setLoadingProjections] = useState(false);

  // Form Modals
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [formData, setFormData] = useState({
    sku: '', name: '', safety_stock: 0, lead_time_days: 3, unit: 'pcs'
  });

  const [isStockModalOpen, setIsStockModalOpen] = useState(false);
  const [stockData, setStockData] = useState({ on_hand: 0, wip: 0, reserved: 0 });

  const viewProjections = async (item: any) => {
    setSelectedProduct(item);
    setLoadingProjections(true);
    try {
      const response = await engineApi.getProjections(item.product_id);
      setProjections(response.data.data);
    } catch (err) {
      console.error('Failed to fetch projections:', err);
    } finally {
      setLoadingProjections(false);
    }
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({ sku: '', name: '', safety_stock: 0, lead_time_days: 3, unit: 'pcs' });
    setIsModalOpen(true);
  };

  const openEditModal = (product: any) => {
    setEditingProduct(product);
    setFormData({
      sku: product.sku,
      name: product.name,
      safety_stock: product.safety_stock,
      lead_time_days: product.lead_time_days,
      unit: product.unit
    });
    setIsModalOpen(true);
  };

  const openStockModal = (product: any) => {
    setEditingProduct(product);
    setStockData({
      on_hand: product.on_hand,
      wip: product.wip,
      reserved: product.reserved
    });
    setIsStockModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = editingProduct 
      ? await updateProduct(editingProduct.product_id, formData)
      : await createProduct(formData);
    
    if (success) setIsModalOpen(false);
  };

  const handleStockUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    const success = await updateStock(editingProduct.product_id, stockData);
    if (success) setIsStockModalOpen(false);
  };

  if (loading) return <div className="p-8">Loading inventory data...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Inventory Management</h1>
        <button 
          onClick={openAddModal}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-bold hover:bg-blue-700"
        >
          <Plus size={20} /> Add New Product
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-4 font-semibold text-gray-600">Product</th>
                <th className="p-4 font-semibold text-gray-600 text-center">Stock Info</th>
                <th className="p-4 font-semibold text-gray-600 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {inventory.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <div className="font-medium text-gray-800">{item.name}</div>
                      <span className={clsx(
                        "text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1",
                        item.risk_status === 'At Risk' ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
                      )}>
                        {item.risk_status === 'At Risk' ? <AlertCircle size={10} /> : <ShieldCheck size={10} />}
                        {item.risk_status || 'Safe'}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500">{item.sku} • {item.safety_stock} Safety Stock</div>
                  </td>
                  <td className="p-4 text-center">
                    <div className="text-sm font-bold text-blue-600">{item.on_hand} {item.unit}</div>
                    <div className="text-[10px] text-gray-400">WIP: {item.wip} | Res: {item.reserved}</div>
                    <button 
                      onClick={() => openStockModal(item)}
                      className="text-[10px] text-blue-500 hover:underline mt-1"
                    >
                      Update Stock
                    </button>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-3">
                      <button onClick={() => viewProjections(item)} className="text-blue-600 hover:bg-blue-50 p-1.5 rounded" title="View Projections"><Eye size={18} /></button>
                      <button onClick={() => openEditModal(item)} className="text-gray-600 hover:bg-gray-50 p-1.5 rounded" title="Edit Product"><Edit size={18} /></button>
                      <button onClick={() => deleteProduct(item.product_id)} className="text-red-600 hover:bg-red-50 p-1.5 rounded" title="Delete Product"><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Projection Chart */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col h-[500px]">
          <h3 className="font-bold text-gray-700 flex items-center mb-4">
            <TrendingUp className="mr-2 text-blue-600" size={18} />
            Stock Projection
          </h3>
          {!selectedProduct ? (
            <div className="flex-1 flex items-center justify-center text-gray-400 bg-gray-50 rounded-lg border-2 border-dashed">Select a product</div>
          ) : (
            <div className="flex-1 flex flex-col">
              <div className="mb-4">
                <p className="text-sm font-semibold">{selectedProduct.name}</p>
                <p className="text-xs text-gray-500">Current Stock: {selectedProduct.on_hand}</p>
              </div>
              <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={projections}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="date" tick={{fontSize: 10}} tickFormatter={(v) => v.split('-').slice(1).join('/')} />
                    <YAxis tick={{fontSize: 10}} />
                    <Tooltip />
                    <Line type="monotone" dataKey="projectedStock" name="Projected" stroke="#2563eb" strokeWidth={2} dot={{ r: 3 }} />
                    <ReferenceLine y={0} stroke="#ef4444" strokeDasharray="3 3" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
              <button onClick={() => setIsModalOpen(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">SKU</label>
                <input required value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} className="w-full p-2 border rounded" disabled={!!editingProduct}/>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Product Name</label>
                <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-2 border rounded" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Safety Stock</label>
                  <input type="number" value={formData.safety_stock} onChange={e => setFormData({...formData, safety_stock: parseInt(e.target.value)})} className="w-full p-2 border rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Lead Time (Days)</label>
                  <input type="number" value={formData.lead_time_days} onChange={e => setFormData({...formData, lead_time_days: parseInt(e.target.value)})} className="w-full p-2 border rounded" />
                </div>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded font-bold flex items-center justify-center gap-2">
                <Save size={18}/> {editingProduct ? 'Update Product' : 'Save Product'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Stock Modal */}
      {isStockModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Update Inventory</h3>
              <button onClick={() => setIsStockModalOpen(false)}><X size={20} /></button>
            </div>
            <p className="text-sm text-gray-500 mb-4">{editingProduct?.name}</p>
            <form onSubmit={handleStockUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">On Hand Quantity</label>
                <input type="number" value={stockData.on_hand} onChange={e => setStockData({...stockData, on_hand: parseInt(e.target.value)})} className="w-full p-2 border rounded" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">WIP Quantity</label>
                <input type="number" value={stockData.wip} onChange={e => setStockData({...stockData, wip: parseInt(e.target.value)})} className="w-full p-2 border rounded" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Reserved Quantity</label>
                <input type="number" value={stockData.reserved} onChange={e => setStockData({...stockData, reserved: parseInt(e.target.value)})} className="w-full p-2 border rounded" />
              </div>
              <button type="submit" className="w-full bg-green-600 text-white py-2 rounded font-bold">Update Stock Levels</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryView;
