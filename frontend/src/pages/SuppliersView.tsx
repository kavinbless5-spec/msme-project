import React, { useState } from 'react';
import { useSuppliers } from '../hooks/useSuppliers';
import { useInventory } from '../hooks/useInventory';
import { Truck, Plus, Trash2, X, Save, CheckCircle2, ShoppingBag, Leaf, ShieldCheck, AlertTriangle } from 'lucide-react';
import { clsx } from 'clsx';

const SuppliersView: React.FC = () => {
  const { pos, suppliers, loading, createSupplier, createPO, updatePOStatus, deletePO, reportDamage } = useSuppliers();
  const { inventory } = useInventory();
  
  const [isSupplierModalOpen, setIsSupplierModalOpen] = useState(false);
  const [supplierFormData, setSupplierFormData] = useState({ supplier_name: '', contact_person: '', email: '', phone: '' });

  const [isPOModalOpen, setIsPOModalOpen] = useState(false);
  const [poFormData, setPoFormData] = useState({ product_id: '', supplier_id: '', quantity: 0, expected_date: '' });

  const getPOStatusStyle = (status: string) => {
    switch (status) {
      case 'received': return 'bg-green-100 text-green-800';
      case 'delayed': return 'bg-red-100 text-red-800';
      case 'cancelled': return 'bg-gray-100 text-gray-800';
      case 'damaged': return 'bg-orange-100 text-orange-800';
      default: return 'bg-blue-100 text-blue-800';
    }
  };

  const getInsuranceStyle = (status: string) => {
    switch (status) {
      case 'applied': return 'text-blue-600';
      case 'claimed': return 'text-green-600';
      default: return 'text-gray-400';
    }
  };

  const handleSupplierSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (await createSupplier(supplierFormData)) setIsSupplierModalOpen(false);
  };

  const handlePOSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (await createPO(poFormData)) setIsPOModalOpen(false);
  };

  if (loading) return <div className="p-8">Loading supplier and PO data...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Suppliers & Purchase Orders</h1>
        <div className="flex gap-3">
          <button onClick={() => setIsSupplierModalOpen(true)} className="bg-gray-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-bold hover:bg-black transition-colors"><Plus size={20}/> Add Supplier</button>
          <button onClick={() => setIsPOModalOpen(true)} className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-bold hover:bg-blue-700 transition-colors"><Plus size={20}/> New Purchase Order</button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50"><h3 className="font-bold text-gray-700 flex items-center"><ShoppingBag className="mr-2 text-blue-600" size={18} />Active Purchase Orders</h3></div>
        <div className="overflow-auto">
          {pos.length === 0 ? <div className="p-12 text-center text-gray-500 italic">No purchase orders found.</div> : (
            <table className="w-full text-left border-collapse">
              <thead><tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-4 text-sm font-semibold text-gray-600">PO #</th>
                <th className="p-4 text-sm font-semibold text-gray-600">Product</th>
                <th className="p-4 text-sm font-semibold text-gray-600">Supplier</th>
                <th className="p-4 text-sm font-semibold text-gray-600 text-center">Quantity</th>
                <th className="p-4 text-sm font-semibold text-gray-600">Carbon (kg)</th>
                <th className="p-4 text-sm font-semibold text-gray-600">Insurance</th>
                <th className="p-4 text-sm font-semibold text-gray-600">Status</th>
                <th className="p-4 text-sm font-semibold text-gray-600 text-center">Actions</th>
              </tr></thead>
              <tbody className="divide-y divide-gray-100">{pos.map((po) => (
                <tr key={po.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4 font-medium text-gray-700">PO-{po.id}</td>
                  <td className="p-4 text-gray-800">{po.product_name}</td>
                  <td className="p-4 text-gray-600">{po.supplier_name}</td>
                  <td className="p-4 text-center font-bold text-blue-600">{po.quantity}</td>
                  <td className="p-4 text-gray-600 text-sm">
                    <span className="flex items-center gap-1"><Leaf size={12} className="text-green-500" /> {po.carbon_footprint}</span>
                  </td>
                  <td className="p-4 text-xs font-bold uppercase">
                    <span className={clsx("flex items-center gap-1", getInsuranceStyle(po.insurance_status))}>
                      <ShieldCheck size={14} /> {po.insurance_status}
                    </span>
                  </td>
                  <td className="p-4"><span className={clsx("px-2.5 py-0.5 rounded-full text-xs font-bold uppercase", getPOStatusStyle(po.status))}>{po.status}</span></td>
                  <td className="p-4 text-center"><div className="flex items-center justify-center gap-2">
                    {po.status === 'open' && (
                      <>
                        <button onClick={() => updatePOStatus(po.id, 'received')} className="text-green-600 hover:bg-green-50 p-1.5 rounded" title="Mark Received"><CheckCircle2 size={18}/></button>
                        <button onClick={() => reportDamage(po.id)} className="text-orange-600 hover:bg-orange-50 p-1.5 rounded" title="Report Damage"><AlertTriangle size={18}/></button>
                      </>
                    )}
                    <button onClick={() => deletePO(po.id)} className="text-red-500 hover:bg-red-50 p-1.5 rounded" title="Delete PO"><Trash2 size={18}/></button>
                  </div></td>
                </tr>
              ))}</tbody>
            </table>
          )}
        </div>
      </div>

      {/* Supplier Modal */}
      {isSupplierModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-4"><h3 className="text-xl font-bold">Add New Supplier</h3><button onClick={() => setIsSupplierModalOpen(false)}><X size={20} /></button></div>
            <form onSubmit={handleSupplierSubmit} className="space-y-4">
              <div><label className="block text-sm font-medium mb-1">Supplier Name</label><input required value={supplierFormData.supplier_name} onChange={e => setSupplierFormData({...supplierFormData, supplier_name: e.target.value})} className="w-full p-2 border rounded" /></div>
              <div><label className="block text-sm font-medium mb-1">Contact Person</label><input value={supplierFormData.contact_person} onChange={e => setSupplierFormData({...supplierFormData, contact_person: e.target.value})} className="w-full p-2 border rounded" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Email</label><input type="email" value={supplierFormData.email} onChange={e => setSupplierFormData({...supplierFormData, email: e.target.value})} className="w-full p-2 border rounded" /></div>
                <div><label className="block text-sm font-medium mb-1">Phone</label><input value={supplierFormData.phone} onChange={e => setSupplierFormData({...supplierFormData, phone: e.target.value})} className="w-full p-2 border rounded" /></div>
              </div>
              <button type="submit" className="w-full bg-gray-800 text-white py-2 rounded font-bold flex items-center justify-center gap-2"><Save size={18}/> Save Supplier</button>
            </form>
          </div>
        </div>
      )}

      {/* PO Modal */}
      {isPOModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-4"><h3 className="text-xl font-bold">Create Purchase Order</h3><button onClick={() => setIsPOModalOpen(false)}><X size={20} /></button></div>
            <form onSubmit={handlePOSubmit} className="space-y-4">
              <div><label className="block text-sm font-medium mb-1">Product</label><select required value={poFormData.product_id} onChange={e => setPoFormData({...poFormData, product_id: e.target.value})} className="w-full p-2 border rounded"><option value="">-- Select Product --</option>{inventory.map(p => (<option key={p.product_id} value={p.product_id}>{p.name}</option>))}</select></div>
              <div><label className="block text-sm font-medium mb-1">Supplier</label><select required value={poFormData.supplier_id} onChange={e => setPoFormData({...poFormData, supplier_id: e.target.value})} className="w-full p-2 border rounded"><option value="">-- Select Supplier --</option>{suppliers.map(s => (<option key={s.id} value={s.id}>{s.supplier_name}</option>))}</select></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Quantity</label><input type="number" required value={poFormData.quantity} onChange={e => setPoFormData({...poFormData, quantity: parseInt(e.target.value)})} className="w-full p-2 border rounded" /></div>
                <div><label className="block text-sm font-medium mb-1">Expected Date</label><input type="date" required value={poFormData.expected_date} onChange={e => setPoFormData({...poFormData, expected_date: e.target.value})} className="w-full p-2 border rounded" /></div>
              </div>
              <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded font-bold flex items-center justify-center gap-2"><Save size={18}/> Create PO</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuppliersView;
