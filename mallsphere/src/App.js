import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Login from './pages/login';
import Register from './pages/Register';
import PublicHome from './pages/PublicHome';
import AdminDashboard from './pages/admin/AdminDashboard';
import ShopOwnerDashboard from './pages/shopowner/ShopOwnerDashboard';
import CustomerDashboard from './pages/customer/CustomerDashboard';

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user } = useAuth();
  if (!user.token) return <Navigate to="/login" />;
  if (user.role !== allowedRole) return <Navigate to="/login" />;
  return children;
};

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicHome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } />

          {/* Shop Owner Routes */}
          <Route path="/shopowner/dashboard" element={
            <ProtectedRoute allowedRole="shopowner">
              <ShopOwnerDashboard />
            </ProtectedRoute>
          } />

          {/* Customer Routes */}
          <Route path="/customer/home" element={
            <ProtectedRoute allowedRole="customer">
              <CustomerDashboard />
            </ProtectedRoute>
          } />

          {/* Default */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;