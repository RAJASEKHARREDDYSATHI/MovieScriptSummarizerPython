import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { apiPost, setToken } from '../lib/api'

export default function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [err,setErr]=useState('')
  const nav = useNavigate()
  const loc = useLocation()
  const msg = loc.state?.msg

  async function onSubmit(e){
    e.preventDefault()
    setErr('')
    try{
      const res = await apiPost('/login',{email,password})
      if(res?.token){ setToken(res.token); nav('/upload') }
    }catch(ex){ setErr(String(ex)) }
  }

  return (
    <div className="container" style={{display:'grid',placeItems:'center',minHeight:'70vh'}}>
      <div className="card" style={{width:420}}>
        <h2 style={{textAlign:'center'}}>Login</h2>
        {msg && <div style={{color:'green',marginBottom:8}}>{msg}</div>}
        <form onSubmit={onSubmit}>
          <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
          {err && <div style={{color:'crimson',marginBottom:8}}>{err}</div>}
          <button className="btn" type="submit" style={{width:'100%'}}>Login</button>
        </form>
        <div style={{marginTop:10,textAlign:'center'}}>
          Don’t have an account? <Link to="/register">Register</Link>
        </div>
        <div style={{marginTop:6,textAlign:'center'}}>
          <button className="btn" onClick={()=>nav('/upload')} style={{background:'#6b7280'}}>Continue as Guest</button>
        </div>
      </div>
    </div>
  )
}
