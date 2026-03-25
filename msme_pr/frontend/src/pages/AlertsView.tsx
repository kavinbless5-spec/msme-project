import React from 'react';
import { useAlerts } from '../hooks/useAlerts';
import { Bell, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';
import { clsx } from 'clsx';

const AlertsView: React.FC = () => {
  const { alerts, loading, updateAlertStatus } = useAlerts();

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return <AlertCircle className="text-red-500" size={24} />;
      case 'high': return <AlertTriangle className="text-orange-500" size={24} />;
      case 'medium': return <Info className="text-yellow-500" size={24} />;
      default: return <Bell className="text-blue-500" size={24} />;
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'acknowledged': return 'bg-blue-100 text-blue-800';
      default: return 'bg-red-100 text-red-800';
    }
  };

  if (loading) return <div className="p-8">Loading system alerts...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">System Alerts Log</h1>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-auto">
          {alerts.length === 0 ? (
            <div className="p-12 text-center text-gray-500 italic">No alerts found.</div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="p-4 font-semibold text-gray-600 text-sm">Severity</th>
                  <th className="p-4 font-semibold text-gray-600 text-sm">Type</th>
                  <th className="p-4 font-semibold text-gray-600 text-sm">Message</th>
                  <th className="p-4 font-semibold text-gray-600 text-sm">Product</th>
                  <th className="p-4 font-semibold text-gray-600 text-sm">Status</th>
                  <th className="p-4 font-semibold text-gray-600 text-sm text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {alerts.map((alert) => (
                  <tr key={alert.id} className="hover:bg-gray-50 transition-colors">
                    <td className="p-4">
                      {getSeverityIcon(alert.severity)}
                    </td>
                    <td className="p-4">
                      <span className="text-xs font-bold uppercase text-gray-500">{alert.alert_type}</span>
                    </td>
                    <td className="p-4 text-sm text-gray-800">{alert.message}</td>
                    <td className="p-4 text-sm font-medium">{alert.product_name}</td>
                    <td className="p-4">
                      <span className={clsx("px-2 py-0.5 rounded text-xs font-bold uppercase", getStatusStyle(alert.status))}>
                        {alert.status}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      {alert.status === 'open' && (
                        <button 
                          onClick={() => updateAlertStatus(alert.id, 'resolved')}
                          className="text-green-600 hover:bg-green-50 p-2 rounded-full transition-colors"
                          title="Mark as Resolved"
                        >
                          <CheckCircle size={20} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default AlertsView;
