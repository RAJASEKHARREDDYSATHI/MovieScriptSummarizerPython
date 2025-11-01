import React, { useEffect, useState } from 'react'
import { apiGet } from '../lib/api'

export default function Admin(){
  const [items,setItems]=useState([])
  useEffect(()=>{ (async()=>{ try{ setItems(await apiGet('/history')) }catch{} })() },[])
  const totalSummaries = items.length
  const avgMs = totalSummaries? Math.round(items.reduce((a,b)=>a+(b.processingMs||0),0)/totalSummaries) : 0
  const errors = 0

  return (
    <div className="grid" style={{gridTemplateColumns:'1fr', gap:16}}>
      <div className="grid" style={{gridTemplateColumns:'repeat(4,1fr)', gap:16}}>
        <div className="card"><b>Total Users</b><div style={{fontSize:22,marginTop:6}}>N/A</div></div>
        <div className="card"><b>Total Summaries</b><div style={{fontSize:22,marginTop:6}}>{totalSummaries}</div></div>
        <div className="card"><b>Avg Processing Time</b><div style={{fontSize:22,marginTop:6}}>{avgMs} ms</div></div>
        <div className="card"><b>Error Count</b><div style={{fontSize:22,marginTop:6}}>{errors}</div></div>
      </div>
      <div className="card">
        <h3>Recent Jobs</h3>
        <table className="table" style={{marginTop:10}}>
          <thead><tr><th>ID</th><th>Title</th><th>Duration</th><th>Date</th></tr></thead>
          <tbody>
            {items.slice(0,20).map(x => (
              <tr key={x.id}><td>{x.id}</td><td>{x.title}</td><td>{x.processingMs} ms</td><td>{new Date(x.createdAt).toLocaleString()}</td></tr>
            ))}
            {items.length===0 && <tr><td colSpan="4" style={{textAlign:'center',color:'#666'}}>No jobs</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}
