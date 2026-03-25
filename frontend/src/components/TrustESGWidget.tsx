import React, { useState, useEffect } from 'react';
import { trustApi } from '../services/api';
import { ShieldCheck, Leaf, TrendingUp, AlertTriangle } from 'lucide-react';

const TrustESGWidget: React.FC = () => {
  const [summary, setSummary] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const response = await trustApi.getSummary();
        setSummary(response.data.data);
      } catch (err) {
        console.error('Failed to fetch trust summary:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  if (loading) return <div className="p-4 animate-pulse bg-gray-50 rounded-lg">Loading trust data...</div>;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
        <h3 className="font-bold text-gray-700 flex items-center">
          <ShieldCheck className="mr-2 text-blue-600" size={18} />
          Trust & ESG Index
        </h3>
      </div>
      <div className="p-4 flex-1">
        <div className="space-y-4">
          {summary.slice(0, 3).map((s) => (
            <div key={s.id} className="border-b border-gray-50 pb-3 last:border-0">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-gray-700">{s.supplier_name}</span>
                <span className={`text-sm font-bold ${s.current_score > 70 ? 'text-green-600' : 'text-blue-600'}`}>
                  {parseFloat(s.current_score).toFixed(1)}
                </span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${s.current_score > 70 ? 'bg-green-500' : 'bg-blue-500'}`} 
                  style={{ width: `${Math.min(s.current_score, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-bold text-gray-500 uppercase flex items-center">
              <Leaf className="mr-1 text-green-500" size={14} />
              Sustainability Status
            </h4>
            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded">
              Compliant
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-3 rounded-lg text-center">
              <p className="text-2xl font-bold text-gray-800">12.4</p>
              <p className="text-[10px] text-gray-500 uppercase font-bold">Avg Carbon/Unit</p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg text-center">
              <p className="text-2xl font-bold text-gray-800">85%</p>
              <p className="text-[10px] text-gray-500 uppercase font-bold">Green Sourcing</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustESGWidget;
