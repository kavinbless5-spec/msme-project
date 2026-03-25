import React, { useState, useEffect } from 'react';
import AlertsWidget from '../components/AlertsWidget';
import RecommendationsWidget from '../components/RecommendationsWidget';
import EscrowWidget from '../components/EscrowWidget';
import TrustESGWidget from '../components/TrustESGWidget';
import { engineApi } from '../services/api';
import { Play, RotateCcw } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [isRunning, setIsRunning] = useState(false);

  const runBalancing = async () => {
    setIsRunning(true);
    try {
      await engineApi.run();
      // Force refresh widgets by reloading or using a global state
      window.location.reload(); 
    } catch (err) {
      console.error('Failed to run engine:', err);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <p className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-1">Escrow Edge Intelligence</p>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Operational Control Hub</h1>
        </div>
        <button 
          onClick={runBalancing}
          disabled={isRunning}
          className="flex items-center gap-2 bg-gray-900 hover:bg-black text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-lg hover:-translate-y-0.5 active:translate-y-0 disabled:bg-gray-300 disabled:translate-y-0"
        >
          {isRunning ? <RotateCcw className="animate-spin" size={18} /> : <Play size={18} />}
          {isRunning ? 'Balancing Engine Running...' : 'Run Intelligence Engine'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <AlertsWidget />
        <RecommendationsWidget />
        <EscrowWidget />
        <TrustESGWidget />
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h3 className="font-bold text-gray-700 mb-4">Short-term Stock Projection</h3>
        <div className="h-64 flex items-center justify-center text-gray-400 bg-gray-50 rounded-lg border-2 border-dashed">
          Select a product in the Inventory view to see projections.
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
