import React, { useState } from 'react';
import { useOrders } from '../hooks/useOrders';
import { useInventory } from '../hooks/useInventory';
import { Calendar, ShoppingBag, Plus, Trash2, X, Save } from 'lucide-react';
import { clsx } from 'clsx';

const OrdersView: React.FC = () => {
  const { orders, loading, createOrder, deleteOrder } = useOrders();
  const { inventory } = useInventory();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    product_id: '', order_number: '', quantity: 0, due_date: ''
  });

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await createOrder(formData);
    if (success) setIsModalOpen(false);
  };

  if (loading) return <div className="p-8">Loading orders...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Customer Orders (Demand)</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-bold hover:bg-blue-700"
        >
          <Plus size={20} /> Create New Order
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-4 font-semibold text-gray-600 text-sm">Order #</th>
                <th className="p-4 font-semibold text-gray-600 text-sm">Product</th>
                <th className="p-4 font-semibold text-gray-600 text-sm text-center">Quantity</th>
                <th className="p-4 font-semibold text-gray-600 text-sm">Due Date</th>
                <th className="p-4 font-semibold text-gray-600 text-sm">Status</th>
                <th className="p-4 font-semibold text-gray-600 text-sm text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-medium text-gray-700">{order.order_number || `ORD-${order.id}`}</td>
                  <td className="p-4 text-gray-800">{order.product_name}</td>
                  <td className="p-4 text-center font-semibold">{order.quantity}</td>
                  <td className="p-4 flex items-center text-gray-600">
                    <Calendar size={14} className="mr-2" />
                    {new Date(order.due_date).toLocaleDateString()}
                  </td>
                  <td className="p-4">
                    <span className={clsx("px-2.5 py-0.5 rounded-full text-xs font-bold uppercase", getStatusStyle(order.status))}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <button onClick={() => deleteOrder(order.id)} className="text-red-500 hover:text-red-700 p-1 rounded transition-colors"><Trash2 size={18}/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Create New Order</h3>
              <button onClick={() => setIsModalOpen(false)}><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Product</label>
                <select required value={formData.product_id} onChange={e => setFormData({...formData, product_id: e.target.value})} className="w-full p-2 border rounded">
                  <option value="">-- Select Product --</option>
                  {inventory.map(p => (
                    <option key={p.product_id} value={p.product_id}>{p.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Order Number</label>
                <input required value={formData.order_number} onChange={e => setFormData({...formData, order_number: e.target.value})} className="w-full p-2 border rounded" placeholder="ORD-2026-XYZ"/>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Quantity</label>
                  <input type="number" required value={formData.quantity} onChange={e => setFormData({...formData, quantity: parseInt(e.target.value)})} className="w-full p-2 border rounded" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Due Date</label>
                  <input type="date" required value={formData.due_date} onChange={e => setFormData({...formData, due_date: e.target.value})} className="w-full p-2 border rounded" />
                </div>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded font-bold flex items-center justify-center gap-2">
                <Save size={18}/> Create Order
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersView;
