import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { apiGet, apiDelete } from '../lib/api'

export default function Summary(){
  const { id } = useParams()
  const nav = useNavigate()
  const [data,setData]=useState(null)
  const [err,setErr]=useState('')
  useEffect(()=>{
    (async()=>{
      try{ setData(await apiGet(`/summary/${id}`)) }catch(ex){ setErr(String(ex)) }
    })()
  },[id])

  if(err) return <div className="card"><h2>Error</h2><p>{String(err)}</p></div>
  if(!data) return <div className="card"><h2>Loading</h2><p>Generating summary... please wait.</p></div>

  return (
    <div className="grid" style={{gridTemplateColumns:'2fr 1fr', gap:20}}>
      <div className="card">
        <h2>Summary Result</h2>
        <div style={{whiteSpace:'pre-wrap',maxHeight:400,overflow:'auto',marginTop:10}}>{data.summaryText}</div>
        <div style={{marginTop:10,color:'#666'}}>Word count: {data.summaryText?.split(/\s+/).filter(Boolean).length || 0} · Reading time: {Math.max(1, Math.round((data.summaryText||'').split(/\s+/).length/200))} min</div>
        <div style={{marginTop:14}}>
          <button className="btn" onClick={()=>window.print()}>Download as PDF</button>
          <button className="btn" style={{marginLeft:8, background:'#16a34a'}} onClick={()=>nav('/history')}>Save to History</button>
          <button className="btn" style={{marginLeft:8, background:'#ef4444'}} onClick={async()=>{ await apiDelete(`/summary/${id}`); nav('/history') }}>Delete Summary</button>
          <button className="btn" style={{marginLeft:8, background:'#6b7280'}} onClick={()=>nav('/upload')}>Back to Upload</button>
        </div>
      </div>
      <div className="card">
        <h3>Characters Identified</h3>
        {(data.characters||[]).length===0 && <div style={{color:'#666'}}>No characters extracted</div>}
        <ul>
          {(data.characters||[]).map((c,i)=> (<li key={i}>{c}</li>))}
        </ul>
        <h3>Sentiment Analysis</h3>
        <div><span style={{padding:'4px 8px',borderRadius:6,background:'#eef'}}>{data.sentiment}</span></div>
        <div style={{marginTop:10}}>
          <div><b>Processing Time:</b> {data.processingMs} ms</div>
          <div><b>Language:</b> {data.language}</div>
          <div><b>Model Used:</b> Python heuristic v0</div>
        </div>
      </div>
    </div>
  )
}
