import React from "react";
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try { await login(form.email, form.password); navigate('/'); } catch (err) { setError(err.response?.data?.message || 'Login failed'); }
  };
  return <div className="min-h-screen flex items-center justify-center p-4"><form onSubmit={submit} className="card w-full max-w-md space-y-4">
    <h1 className="text-2xl font-bold">Login</h1>{error && <p className="text-red-600">{error}</p>}
    <input className="input" placeholder="Email" type="email" onChange={e=>setForm({...form,email:e.target.value})}/>
    <input className="input" placeholder="Password" type="password" onChange={e=>setForm({...form,password:e.target.value})}/>
    <button className="btn w-full">Login</button>
    <p className="text-sm">No account? <Link className="text-blue-700" to="/register">Register</Link></p>
  </form></div>;
}
