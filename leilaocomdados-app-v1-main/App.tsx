import React, { useState } from 'react';
import { HashRouter, Routes, Route, NavLink, Navigate, Outlet, useLocation } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Projecao from './components/Projecao';
import FluxoDeCaixa from './components/FluxoDeCaixa';
import StatusPage from './components/StatusPage';
import { ProjetadoExecutadoPage, VendidoPage } from './components/Placeholders';
import { LogOut, LayoutDashboard, TrendingUp, DollarSign, Activity, PieChart, CheckCircle } from 'lucide-react';

function Layout() {
  const { signOut } = useAuth();
  const linkClasses = ({ isActive }: { isActive: boolean }) =>
    `flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-cyan-600 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`;

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <header className="bg-gray-800 shadow-md p-4 z-10 relative">
        <nav className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <LayoutDashboard className="text-cyan-500 w-6 h-6" />
            <h1 className="text-xl font-bold text-white hidden md:block">Gestão Imobiliária</h1>
          </div>
          <div className="flex items-center space-x-2 overflow-x-auto">
            <NavLink to="/projecao" className={linkClasses} title="Projeção">
              <TrendingUp className="w-4 h-4 md:mr-2" />
              <span className="hidden md:inline">Projeção</span>
            </NavLink>
            <NavLink to="/fluxo-caixa" className={linkClasses} title="Fluxo de Caixa">
              <DollarSign className="w-4 h-4 md:mr-2" />
              <span className="hidden md:inline">Fluxo</span>
            </NavLink>
            <NavLink to="/status" className={linkClasses} title="Status">
              <Activity className="w-4 h-4 md:mr-2" />
              <span className="hidden md:inline">Status</span>
            </NavLink>
            <NavLink to="/projetado-executado" className={linkClasses} title="Projetado x Executado">
              <PieChart className="w-4 h-4 md:mr-2" />
              <span className="hidden md:inline">PxE</span>
            </NavLink>
            <NavLink to="/vendido" className={linkClasses} title="Vendido">
              <CheckCircle className="w-4 h-4 md:mr-2" />
              <span className="hidden md:inline">Vendido</span>
            </NavLink>
            <button
              onClick={signOut}
              className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-red-300 hover:bg-gray-700 hover:text-red-100 transition-colors ml-4"
              title="Sair"
            >
              <LogOut className="w-4 h-4 md:mr-2" />
              <span className="hidden md:inline">Sair</span>
            </button>
          </div>
        </nav>
      </header>
      <main className="flex-grow container mx-auto relative overflow-hidden p-4">
        <Outlet />
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <HashRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/" element={<Navigate to="/projecao" />} />
              <Route path="/projecao" element={<Projecao />} />
              <Route path="/fluxo-caixa" element={<FluxoDeCaixa />} />
              <Route path="/status" element={<StatusPage />} />
              <Route path="/projetado-executado" element={<ProjetadoExecutadoPage />} />
              <Route path="/vendido" element={<VendidoPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </HashRouter>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;