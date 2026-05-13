import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Categories from './pages/Categories';
import Budgets from './pages/Budgets';

export default function App() {
  return <AuthProvider><BrowserRouter><Navbar/><Routes>
    <Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/>
    <Route path="/" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
    <Route path="/transactions" element={<ProtectedRoute><Transactions/></ProtectedRoute>}/>
    <Route path="/categories" element={<ProtectedRoute><Categories/></ProtectedRoute>}/>
    <Route path="/budgets" element={<ProtectedRoute><Budgets/></ProtectedRoute>}/>
  </Routes></BrowserRouter></AuthProvider>;
}
