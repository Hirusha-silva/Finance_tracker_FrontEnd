import React from "react";
import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Budgets() {
  const [items,setItems]=useState([]); 
  const [categories,setCategories]=useState([]); 
  const [form,setForm]=useState({category:'',amount:'',month:new Date().toISOString().slice(0,7)}); 
  const [editing,setEditing]=useState(null);
  const load=async()=>{
    setItems((await api.get('/budgets')).data);
     setCategories((await api.get('/categories')).data.filter(c=>c.type==='Expense'));
    }; 
    useEffect(()=>{load()},[]);

  const submit = async e=>{
    e.preventDefault();
     editing?await api.put(`/budgets/${editing}`,form):await api.post('/budgets',form);
      setEditing(null); 
      setForm({category:'',amount:'',month:new Date().toISOString().slice(0,7)}); 
      load();
    };
  const edit=b=>{
    setEditing(b._id); 
    setForm({category:b.category,amount:b.amount,month:b.month});
  };
  const del=async id=>{
    if(confirm('Delete budget?')){await api.delete(`/budgets/${id}`);
     load();}
    };
  return <main className="mx-auto max-w-6xl p-4 grid lg:grid-cols-3 gap-4">
    <form onSubmit={submit} className="card space-y-3">
      <h1 className="text-xl font-bold">Budget</h1>
      <select className="input" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>
        <option value="">Select Category</option>{categories.map(c=><option key={c._id}>{c.name}</option>)}</select>
        <input className="input" type="number" placeholder="Amount" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/><input className="input" type="month" value={form.month} onChange={e=>setForm({...form,month:e.target.value})}/>
        <button className="btn w-full">Save</button>
    </form>
        <section className="lg:col-span-2 card">
          <h1 className="text-xl font-bold mb-3">Budgets</h1>{items.map(b=><div key={b._id} className="border-b py-3">
            <div className="flex justify-between">
              <b>{b.category}</b><span>Rs. {b.spent} / Rs. {b.amount}</span></div>
              <div className="h-3 bg-slate-200 rounded-full my-2">
                <div className={`h-3 rounded-full ${b.exceeded?'bg-red-600':'bg-blue-600'}`} style={{width:`${Math.min(b.percentage,100)}%`}}></div></div>
                <div className="flex justify-between text-sm"><span>{b.month} - {b.percentage}% {b.exceeded && <b className="text-red-600">Exceeded</b>}</span><span className="space-x-2">
                  <button onClick={()=>edit(b)} className="text-blue-600">Edit</button>
                  <button onClick={()=>del(b._id)} className="text-red-600">Delete</button>
                  </span></div></div>)}
                  </section>
            </main>;
}
