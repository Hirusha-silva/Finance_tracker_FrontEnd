import React from "react";
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  return <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
    <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
      <Link to="/" className="font-bold text-xl text-blue-700 hover:scale-150 transition:scale duration-300">Finance Tracker</Link>
      {user && <div className="flex gap-4 items-center text-sm">
        {['Dashboard','Transactions','Budgets','Categories'].map(x => <NavLink key={x} to={x==='Dashboard'?'/':'/'+x.toLowerCase()} className={({isActive})=>isActive?'text-blue-700 font-semibold':'text-slate-600'}>{x}</NavLink>)}
        <span className="text-slate-500">{user.name}</span>
        <button onClick={logout} className="rounded-lg bg-slate-900 text-white px-3 py-1.5">Logout</button>
      </div>}
    </div>
  </nav>;
}
