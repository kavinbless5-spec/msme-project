import React, { useState } from 'react';
import { useCapacity } from '../hooks/useCapacity';
import { Factory, Settings2, Save, X } from 'lucide-react';

const CapacityView: React.FC = () => {
  const { capacities, loading, updateCapacity } = useCapacity();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValues, setEditValues] = useState<any>({});

  const startEdit = (cap: any) => {
    setEditingId(cap.product_id);
    setEditValues({
      daily_capacity: cap.daily_capacity,
      shift_hours: cap.shift_hours,
      setup_time_minutes: cap.setup_time_minutes
    });
  };

  const handleSave = async (id: number) => {
    const success = await updateCapacity(id, editValues);
    if (success) setEditingId(null);
  };

  if (loading) return <div className="p-8">Loading capacity configurations...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Production Capacity</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {capacities.map((cap) => (
          <div key={cap.product_id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
            <div className="p-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
              <h3 className="font-bold text-gray-700 truncate">{cap.product_name}</h3>
              <Factory size={18} className="text-blue-600" />
            </div>
            
            <div className="p-6 flex-1 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Daily Capacity</span>
                {editingId === cap.product_id ? (
                  <input 
                    type="number"
                    value={editValues.daily_capacity}
                    onChange={(e) => setEditValues({...editValues, daily_capacity: parseInt(e.target.value)})}
                    className="w-20 p-1 border rounded text-right"
                  />
                ) : (
                  <span className="font-bold text-gray-800">{cap.daily_capacity} units</span>
                )}
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Shift Hours</span>
                {editingId === cap.product_id ? (
                  <input 
                    type="number"
                    value={editValues.shift_hours}
                    onChange={(e) => setEditValues({...editValues, shift_hours: parseInt(e.target.value)})}
                    className="w-20 p-1 border rounded text-right"
                  />
                ) : (
                  <span className="text-gray-700">{cap.shift_hours}h</span>
                )}
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Setup Time</span>
                {editingId === cap.product_id ? (
                  <input 
                    type="number"
                    value={editValues.setup_time_minutes}
                    onChange={(e) => setEditValues({...editValues, setup_time_minutes: parseInt(e.target.value)})}
                    className="w-20 p-1 border rounded text-right"
                  />
                ) : (
                  <span className="text-gray-700">{cap.setup_time_minutes} min</span>
                )}
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
              {editingId === cap.product_id ? (
                <div className="flex gap-2">
                  <button 
                    onClick={() => setEditingId(null)}
                    className="p-2 text-gray-500 hover:bg-gray-200 rounded"
                  >
                    <X size={18} />
                  </button>
                  <button 
                    onClick={() => handleSave(cap.product_id)}
                    className="p-2 bg-blue-600 text-white hover:bg-blue-700 rounded"
                  >
                    <Save size={18} />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => startEdit(cap)}
                  className="flex items-center gap-1 text-sm text-blue-600 font-medium hover:text-blue-800"
                >
                  <Settings2 size={16} />
                  Configure
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CapacityView;
