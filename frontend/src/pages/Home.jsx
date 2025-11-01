import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { getToken } from '../lib/api'

export default function Home(){
  const nav = useNavigate()
  const loggedIn = !!getToken()
  return (
    <div className="card">
      <h1>Summarize Movie Scripts Instantly</h1>
      <p>Upload your movie script and get AI-generated summaries in seconds.</p>
      <button className="btn" onClick={()=> nav(loggedIn? '/upload' : '/login')}>Get Started</button>
      <div className="grid grid-3" style={{marginTop:20}}>
        <div className="card"><h3>🎯 Fast AI Summaries</h3><p>Quick concise summaries.</p></div>
        <div className="card"><h3>🧠 Character & Emotion</h3><p>Extract characters & sentiment.</p></div>
        <div className="card"><h3>☁️ Any Script Format</h3><p>PDF, TXT, DOCX support.</p></div>
      </div>
    </div>
  )
}
