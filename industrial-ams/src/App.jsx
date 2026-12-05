import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import AppLayout from './components/layout/AppLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import AssetManagement from './pages/AssetManagement';
import AssetDetails from './pages/AssetDetails';
import WorkOrderManagement from './pages/WorkOrderManagement';
import BreakdownReporting from './pages/BreakdownReporting';
import PreventiveMaintenance from './pages/PreventiveMaintenance';
import CorrectiveMaintenance from './pages/CorrectiveMaintenance';
import TechnicianAssignment from './pages/TechnicianAssignment';
import MaintenanceHistory from './pages/MaintenanceHistory';
import Analytics from './pages/Analytics';
import DowntimeAnalysis from './pages/DowntimeAnalysis';
import Reports from './pages/Reports';
import UserManagement from './pages/UserManagement';
import Settings from './pages/Settings';
import ToastContainer from './components/ui/ToastContainer';

function AuthenticatedApp() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/assets" element={<AssetManagement />} />
          <Route path="/assets/:id" element={<AssetDetails />} />
          <Route path="/work-orders" element={<WorkOrderManagement />} />
          <Route path="/breakdowns" element={<BreakdownReporting />} />
          <Route path="/preventive" element={<PreventiveMaintenance />} />
          <Route path="/corrective" element={<CorrectiveMaintenance />} />
          <Route path="/technicians" element={<TechnicianAssignment />} />
          <Route path="/history" element={<MaintenanceHistory />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/downtime" element={<DowntimeAnalysis />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/users" element={<UserManagement />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AppLayout>
      <ToastContainer />
    </BrowserRouter>
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <AppProvider>
      {isAuthenticated ? (
        <AuthenticatedApp />
      ) : (
        <>
          <Login onLogin={() => setIsAuthenticated(true)} />
          <ToastContainer />
        </>
      )}
    </AppProvider>
  );
}
