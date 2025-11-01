import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

export default function ErrorPage(){
  const nav = useNavigate()
  const loc = useLocation()
  const msg = loc.state?.message || 'Something went wrong.'
  return (
    <div className="container" style={{display:'grid',placeItems:'center',minHeight:'60vh'}}>
      <div className="card" style={{textAlign:'center', maxWidth:520}}>
        <h2>Oops!</h2>
        <p>{msg}</p>
        <button className="btn" onClick={()=>nav(-1)}>Retry</button>
      </div>
    </div>
  )
}
