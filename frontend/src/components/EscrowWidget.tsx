import React, { useState, useEffect } from 'react';
import { trustApi } from '../services/api';
import { ShieldCheck, Landmark, ArrowRight } from 'lucide-react';

const EscrowWidget: React.FC = () => {
  const [escrows, setEscrows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEscrow = async () => {
      try {
        const res = await trustApi.getEscrow();
        setEscrows(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchEscrow();
  }, []);

  if (loading) return <div className="p-4 animate-pulse bg-gray-50 rounded-lg">Loading financial ledger...</div>;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
        <h3 className="font-bold text-gray-700 flex items-center">
          <Landmark className="mr-2 text-green-600" size={18} />
          Escrow Ledger (Financial Trust)
        </h3>
      </div>
      <div className="max-h-[300px] overflow-auto">
        {escrows.length === 0 ? (
          <div className="p-8 text-center text-gray-500 italic">No transactions in escrow.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {escrows.map((item) => (
              <div key={item.id} className="p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-sm font-bold text-gray-800">Order {item.order_number}</p>
                    <p className="text-xs text-gray-500">{item.product_name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-900">${item.amount}</p>
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                      item.status === 'released' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EscrowWidget;
