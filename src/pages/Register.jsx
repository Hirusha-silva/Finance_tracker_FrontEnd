import React from "react";
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try { 
      await register(form.name, form.email, form.password); navigate('/'); 
    } catch (err) {
       setError(err.response?.data?.message || 'Register failed');
      }
  };
  return <div className="min-h-screen flex items-center justify-center p-4"><form onSubmit={submit} className="card w-full max-w-md space-y-4">
    <h1 className="text-2xl font-bold">Create Account</h1>{error && <p className="text-red-600">{error}</p>}
    <input className="input" placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})}/>
    <input className="input" placeholder="Email" type="email" onChange={e=>setForm({...form,email:e.target.value})}/>
    <input className="input" placeholder="Password" type="password" onChange={e=>setForm({...form,password:e.target.value})}/>
    <button className="btn w-full">Register</button>
    <p className="text-sm">Have account? <Link className="text-blue-700" to="/login">Login</Link></p>
  </form></div>;
}
