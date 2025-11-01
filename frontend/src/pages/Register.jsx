import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiPost } from '../lib/api'

export default function Register(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [confirm,setConfirm]=useState('')
  const [err,setErr]=useState('')
  const nav = useNavigate()

  async function onSubmit(e){
    e.preventDefault()
    setErr('')
    if(password!==confirm){ setErr('Passwords do not match'); return }
    try{
      await apiPost('/register',{name,email,password})
      nav('/login', { state:{ msg:'Account created successfully' } })
    }catch(ex){ setErr(String(ex)) }
  }

  return (
    <div className="container" style={{display:'grid',placeItems:'center',minHeight:'70vh'}}>
      <div className="card" style={{width:420}}>
        <h2 style={{textAlign:'center'}}>Create Account</h2>
        <form onSubmit={onSubmit}>
          <input className="input" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
          <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
          <input className="input" type="password" placeholder="Confirm Password" value={confirm} onChange={e=>setConfirm(e.target.value)} />
          {err && <div style={{color:'crimson',marginBottom:8}}>{err}</div>}
          <button className="btn" type="submit" style={{width:'100%'}}>Sign Up</button>
        </form>
        <div style={{marginTop:10,textAlign:'center'}}>
          Already have an account? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  )
}
