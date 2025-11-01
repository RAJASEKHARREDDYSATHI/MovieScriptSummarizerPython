import React from 'react'

export default function Loading(){
  return (
    <div className="container" style={{display:'grid',placeItems:'center',minHeight:'60vh'}}>
      <div className="card" style={{textAlign:'center'}}>
        <div style={{fontSize:24, marginBottom:8}}>Generating summary... please wait.</div>
        <div className="spinner" style={{margin:'0 auto',width:40,height:40,border:'4px solid #e5e7eb',borderTopColor:'#2563eb',borderRadius:'50%',animation:'spin 1s linear infinite'}} />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    </div>
  )
}
