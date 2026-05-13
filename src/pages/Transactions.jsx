import React from "react";
import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Transactions() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ title:'', amount:'', category:'', type:'Expense', date:new Date().toISOString().slice(0,10), note:'' });
  const [editing, setEditing] = useState(null);
  const load = async () => { 
    setItems((await api.get('/transactions')).data); 
    setCategories((await api.get('/categories')).data); };
  useEffect(()=>{ load(); },[]);
  const submit = async e => {
     e.preventDefault(); 
     editing ? await api.put(`/transactions/${editing}`, form) : await api.post('/transactions', form); 
     setEditing(null); 
     setForm({ title:'', amount:'', category:'', type:'Expense', date:new Date().toISOString().slice(0,10), note:'' }); 
     load(); 
    };
  const edit = t => { setEditing(t._id); setForm({ title:t.title, amount:t.amount, category:t.category, type:t.type, date:t.date.slice(0,10), note:t.note||'' }); };
  const del = async id => { if(confirm('Delete transaction?')) { await api.delete(`/transactions/${id}`); load(); } };

  return <main className="mx-auto max-w-7xl p-4 grid lg:grid-cols-3 gap-4">
    <form onSubmit={submit} className="card space-y-3"><h1 className="text-xl font-bold">{editing?'Edit':'Add'} Transaction</h1>
      <input className="input" placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/>
      <input className="input" placeholder="Amount" type="number" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})}/>
      <select className="input" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option>Income</option><option>Expense</option></select>
      <select className="input" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option value="">Select Category</option>{categories.filter(c=>c.type===form.type).map(c=><option key={c._id}>{c.name}</option>)}</select>
      <input className="input" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/>
      <textarea className="input" placeholder="Note" value={form.note} onChange={e=>setForm({...form,note:e.target.value})}/>
      <button className="btn w-full">Save</button>
    </form>
    <section className="lg:col-span-2 card"><h1 className="text-xl font-bold mb-3">Transactions</h1>
      <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left border-b"><th>Title</th><th>Type</th><th>Category</th><th>Amount</th><th>Date</th><th></th></tr></thead><tbody>{items.map(t=><tr className="border-b" key={t._id}><td className="py-2">{t.title}</td><td>{t.type}</td><td>{t.category}</td><td>Rs. {t.amount}</td><td>{t.date.slice(0,10)}</td><td className="space-x-2"><button onClick={()=>edit(t)} className="text-blue-600">Edit</button><button onClick={()=>del(t._id)} className="text-red-600">Delete</button></td></tr>)}</tbody></table></div>
    </section>
  </main>;
}
