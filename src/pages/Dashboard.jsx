import React from "react";
import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import api from '../api/axios';

export default function Dashboard() {
  const [data, setData] = useState(null);
  useEffect(() => { api.get('/dashboard/summary').then(res => setData(res.data)); }, []);
  if (!data) return <main className="p-6">Loading...</main>;
  const cards = [ ['Total Income', data.totalIncome], ['Total Expenses', data.totalExpenses], ['Balance', data.balance] ];
  return <main className="mx-auto max-w-7xl p-4 space-y-6">
    <h1 className="text-3xl font-bold">Dashboard</h1>
    <div className="grid md:grid-cols-3 gap-4">{cards.map(([t,v])=><div className="card" key={t}><p className="text-slate-500">{t}</p><h2 className="text-2xl font-bold">Rs. {v.toLocaleString()}</h2></div>)}</div>
    <div className="grid lg:grid-cols-2 gap-4">
      <div className="card"><h2 className="font-bold mb-3">Expense by Category</h2><ResponsiveContainer width="100%" height={280}><PieChart><Pie data={data.expenseByCategory} dataKey="value" nameKey="name" label>{data.expenseByCategory.map((_,i)=><Cell key={i}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer></div>
      <div className="card"><h2 className="font-bold mb-3">Monthly Income vs Expenses</h2><ResponsiveContainer width="100%" height={280}><BarChart data={data.monthly}><XAxis dataKey="month"/><YAxis/><Tooltip/><Legend/><Bar dataKey="income"/><Bar dataKey="expenses"/></BarChart></ResponsiveContainer></div>
      <div className="card"><h2 className="font-bold mb-3">Budget vs Actual</h2><ResponsiveContainer width="100%" height={280}><BarChart data={data.budgetVsActual}><XAxis dataKey="category"/><YAxis/><Tooltip/><Legend/><Bar dataKey="budget"/><Bar dataKey="actual"/></BarChart></ResponsiveContainer></div>
      <div className="card"><h2 className="font-bold mb-3">Recent Transactions</h2>{data.recentTransactions.map(t=><div className="flex justify-between border-b py-2" key={t._id}><span>{t.title}<small className="block text-slate-500">{t.category}</small></span><b className={t.type==='Income'?'text-green-600':'text-red-600'}>{t.type==='Income'?'+':'-'} Rs. {t.amount}</b></div>)}</div>
    </div>
  </main>;
}
