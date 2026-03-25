import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import InventoryView from './pages/InventoryView';
import OrdersView from './pages/OrdersView';
import SuppliersView from './pages/SuppliersView';
import CapacityView from './pages/CapacityView';
import AlertsView from './pages/AlertsView';
import VerificationView from './pages/VerificationView';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="inventory" element={<InventoryView />} />
          <Route path="orders" element={<OrdersView />} />
          <Route path="suppliers" element={<SuppliersView />} />
          <Route path="capacity" element={<CapacityView />} />
          <Route path="alerts" element={<AlertsView />} />
          <Route path="verification" element={<VerificationView />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
