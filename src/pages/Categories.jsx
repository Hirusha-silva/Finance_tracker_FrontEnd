import React from "react";
import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Categories() {
  const [items,setItems]=useState([]); const [form,setForm]=useState({name:'',type:'Expense'}); const [editing,setEditing]=useState(null);
  const load=async()=>setItems((await api.get('/categories')).data); useEffect(()=>{load()},[]);
  const submit=async e=>{e.preventDefault(); editing?await api.put(`/categories/${editing}`,form):await api.post('/categories',form); setEditing(null); setForm({name:'',type:'Expense'}); load();};
  const edit=c=>{setEditing(c._id); setForm({name:c.name,type:c.type});};
  const del=async id=>{if(confirm('Delete category?')){await api.delete(`/categories/${id}`); load();}};
  return <main className="mx-auto max-w-5xl p-4 grid md:grid-cols-3 gap-4">
    <form onSubmit={submit} className="card space-y-3">
      <h1 className="text-xl font-bold">Category</h1><
        input className="input" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
        <select className="input" value={form.type} onChange={e=>setForm({...form,type:e.target.value})}>
          <option>Income</option>
          <option>Expense</option>
          </select>
          <button className="btn w-full">Save</button>
          </form>
          <section className="md:col-span-2 card">
            <h1 className="text-xl font-bold mb-3">Categories</h1>{items.map(c=><div key={c._id} className="flex justify-between border-b py-2">
              <span>{c.name}
                 <small className="text-slate-500">({c.type})</small>
                 </span><span className="space-x-2">
                  <button onClick={()=>edit(c)} className="text-blue-600">Edit</button>
                  <button onClick={()=>del(c._id)} className="text-red-600">Delete</button>
                  </span></div>)}
          </section>
  </main>;
}
