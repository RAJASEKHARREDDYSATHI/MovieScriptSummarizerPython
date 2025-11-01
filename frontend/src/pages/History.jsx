import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiGet, apiDelete } from '../lib/api'

export default function History(){
  const [items,setItems]=useState([])
  const [q,setQ]=useState('')
  const [err,setErr]=useState('')

  async function load(){
    try{ setItems(await apiGet('/history')) }catch(ex){ setErr(String(ex)) }
  }
  useEffect(()=>{ load() },[])

  const filtered = items.filter(x => (x.title||'').toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="card">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h2>History</h2>
        <input className="input" style={{maxWidth:260}} placeholder="Search by title..." value={q} onChange={e=>setQ(e.target.value)} />
      </div>
      {err && <div style={{color:'crimson'}}>{err}</div>}
      <table className="table" style={{marginTop:10}}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Date</th>
            <th>Sentiment</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(row => (
            <tr key={row.id}>
              <td>{row.title}</td>
              <td>{new Date(row.createdAt).toLocaleString()}</td>
              <td>{row.sentiment}</td>
              <td>
                <Link to={`/summary/${row.id}`}>👁 View</Link>
                <a style={{marginLeft:8}} href="#" onClick={(e)=>{e.preventDefault(); window.print()}}>⬇ Download</a>
                <a style={{marginLeft:8,color:'crimson'}} href="#" onClick={async(e)=>{e.preventDefault(); await apiDelete(`/summary/${row.id}`); load()}}>🗑 Delete</a>
              </td>
            </tr>
          ))}
          {filtered.length===0 && (
            <tr><td colSpan="4" style={{textAlign:'center',color:'#666'}}>No items</td></tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
