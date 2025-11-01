import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiPost } from '../lib/api'

export default function Upload(){
  const [tab,setTab]=useState('text')
  const [text,setText]=useState('')
  const [language,setLanguage]=useState('English')
  const [title,setTitle]=useState('')
  const [loading,setLoading]=useState(false)
  const [err,setErr]=useState('')
  const nav = useNavigate()

  async function onSummarizeText(){
    setErr(''); setLoading(true)
    try{
      const res = await apiPost('/upload-text',{ text, language, title })
      nav(`/summary/${res.id}`)
    }catch(ex){ setErr(String(ex)) } finally { setLoading(false) }
  }

  return (
    <div className="card">
      <h2>Upload or Paste Script</h2>
      <div style={{marginTop:10, marginBottom:10}}>
        <button className="btn" onClick={()=>setTab('file')} style={{background: tab==='file'?'#2563eb':'#6b7280', marginRight:8}}>Upload File</button>
        <button className="btn" onClick={()=>setTab('text')} style={{background: tab==='text'?'#2563eb':'#6b7280'}}>Paste Text</button>
      </div>

      {tab==='file' && (
        <div className="card" style={{marginTop:10}}>
          <p><b>Note:</b> For MVP demo, please use Paste Text tab. File upload (PDF/TXT/DOCX) UI is stubbed here.</p>
          <input className="input" type="file" accept=".pdf,.txt,.doc,.docx" />
          <select className="input" value={language} onChange={e=>setLanguage(e.target.value)}>
            <option>English</option>
            <option>Hindi</option>
            <option>Telugu</option>
          </select>
          <button className="btn" disabled>Upload & Summarize</button>
          <div style={{marginTop:8,color:'#666'}}>Supported formats: PDF, TXT, DOCX — up to 5MB</div>
        </div>
      )}

      {tab==='text' && (
        <div className="card" style={{marginTop:10}}>
          <input className="input" placeholder="Optional Title" value={title} onChange={e=>setTitle(e.target.value)} />
          <textarea className="input" rows={10} placeholder="Paste your script text here..." value={text} onChange={e=>setText(e.target.value)} />
          <select className="input" value={language} onChange={e=>setLanguage(e.target.value)}>
            <option>English</option>
            <option>Hindi</option>
            <option>Telugu</option>
          </select>
          {err && <div style={{color:'crimson',marginBottom:8}}>{err}</div>}
          <button className="btn" onClick={onSummarizeText} disabled={loading || !text.trim()}>{loading? 'Processing...' : 'Summarize Text'}</button>
        </div>
      )}
    </div>
  )
}
