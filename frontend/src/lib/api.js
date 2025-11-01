const API = 'http://localhost:8083/api'

export function getToken(){
  return localStorage.getItem('token')
}

export function setToken(t){
  localStorage.setItem('token', t)
}

export async function apiPost(path, body){
  const r = await fetch(`${API}${path}`,{
    method:'POST',
    headers:{'Content-Type':'application/json', 'Authorization': `Bearer ${getToken()||''}`},
    body: JSON.stringify(body)
  })
  if(!r.ok) throw new Error(await r.text())
  return r.json().catch(()=>({}))
}

export async function apiGet(path){
  const r = await fetch(`${API}${path}`,{ headers:{'Authorization': `Bearer ${getToken()||''}`} })
  if(!r.ok) throw new Error(await r.text())
  return r.json()
}

export async function apiDelete(path){
  const r = await fetch(`${API}${path}`,{ method:'DELETE', headers:{'Authorization': `Bearer ${getToken()||''}`} })
  if(!r.ok) throw new Error(await r.text())
  return true
}
