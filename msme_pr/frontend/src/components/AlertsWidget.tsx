import React from 'react';
import { useAlerts } from '../hooks/useAlerts';
import { AlertCircle, AlertTriangle, Info, CheckCircle2 } from 'lucide-react';
import { clsx } from 'clsx';

const AlertsWidget: React.FC = () => {
  const { alerts, loading } = useAlerts({ status: 'open' });

  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-50 text-red-700 border-red-200';
      case 'high': return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'medium': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      default: return 'bg-blue-50 text-blue-700 border-blue-200';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return <AlertCircle className="shrink-0" size={18} />;
      case 'high': return <AlertTriangle className="shrink-0" size={18} />;
      case 'medium': return <Info className="shrink-0" size={18} />;
      default: return <CheckCircle2 className="shrink-0" size={18} />;
    }
  };

  if (loading) return <div className="p-4 animate-pulse bg-gray-50 rounded-lg">Loading alerts...</div>;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
        <h3 className="font-bold text-gray-700 flex items-center">
          <Bell className="mr-2 text-blue-600" size={18} />
          Active Alerts
        </h3>
        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
          {alerts.length}
        </span>
      </div>
      <div className="max-h-[300px] overflow-auto">
        {alerts.length === 0 ? (
          <div className="p-8 text-center text-gray-500 italic">No active alerts. System healthy.</div>
        ) : (
          <div className="divide-y divide-gray-100">
            {alerts.map((alert) => (
              <div key={alert.id} className={clsx("p-4 border-l-4", getSeverityStyles(alert.severity))}>
                <div className="flex gap-3">
                  {getSeverityIcon(alert.severity)}
                  <div>
                    <p className="font-semibold text-sm">{alert.alert_type.toUpperCase()}</p>
                    <p className="text-sm mt-1">{alert.message}</p>
                    <p className="text-xs mt-2 opacity-70">
                      {new Date(alert.alert_date).toLocaleString()} • {alert.product_name}
                    </p>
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

import { Bell } from 'lucide-react';
export default AlertsWidget;
