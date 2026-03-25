import React from 'react';
import { useRecommendations } from '../hooks/useRecommendations';
import { Lightbulb, CheckCircle } from 'lucide-react';

const RecommendationsWidget: React.FC = () => {
  const { recommendations, loading, approveRecommendation } = useRecommendations({ approval_status: 'pending' });

  if (loading) return <div className="p-4 animate-pulse bg-gray-50 rounded-lg">Loading suggestions...</div>;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
        <h3 className="font-bold text-gray-700 flex items-center">
          <Lightbulb className="mr-2 text-yellow-500" size={18} />
          Smart Recommendations
        </h3>
      </div>
      <div className="max-h-[300px] overflow-auto">
        {recommendations.length === 0 ? (
          <div className="p-8 text-center text-gray-500 italic">No recommendations at this time.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {recommendations.map((rec) => (
              <div key={rec.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800 uppercase">
                        {rec.action_type}
                      </span>
                      {rec.priority >= 2 && (
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-red-100 text-red-800 uppercase">
                          Priority
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-800 mt-2 font-medium">{rec.suggestion}</p>
                    {rec.suggested_quantity && (
                      <div className="mt-2 flex gap-4 text-xs font-semibold">
                        <span className="text-blue-600 bg-blue-50 px-2 py-1 rounded">Suggested Qty: {rec.suggested_quantity}</span>
                        {rec.suggested_supplier_id && (
                          <span className="text-purple-600 bg-purple-50 px-2 py-1 rounded">Supplier ID: {rec.suggested_supplier_id}</span>
                        )}
                      </div>
                    )}
                    <p className="text-xs text-gray-500 mt-1">{rec.product_name} ({rec.product_sku})</p>
                  </div>
                  <button
                    onClick={() => approveRecommendation(rec.id)}
                    className="shrink-0 p-2 text-green-600 hover:bg-green-50 rounded-full transition-colors"
                    title="Approve Recommendation"
                  >
                    <CheckCircle size={24} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecommendationsWidget;
