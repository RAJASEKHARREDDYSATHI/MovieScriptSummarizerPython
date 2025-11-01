import React from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import Upload from './pages/Upload'
import Summary from './pages/Summary'
import History from './pages/History'
import Admin from './pages/Admin'
import Loading from './pages/Loading'
import ErrorPage from './pages/Error'
import Logout from './pages/Logout'
import { getToken } from './lib/api'

function Header(){
  const nav = useNavigate()
  const loggedIn = !!getToken()
  return (
    <div className="header">
      <div>🎞️ Movie Script Summarizer</div>
      <div className="nav">
        <Link to="/">Home</Link>
        <Link to="/history">History</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <div>
        {loggedIn ? (
          <>
            <button className="btn" onClick={()=>nav('/upload')}>Upload Script</button>
            <Link style={{marginLeft:8}} to="/logout">Logout</Link>
          </>
        ) : (
          <>
            <button className="btn" onClick={()=>nav('/login')}>Login</button>
          </>
        )}
      </div>
    </div>
  )
}

function Footer(){
  return (
    <div className="footer">
      <div>
        <a href="#">About</a> | <a href="#">Privacy</a> | <a href="#">Terms</a> | <a href="#">Contact</a>
      </div>
      <div>© Movie Script Summarizer 2025</div>
    </div>
  )
}

export default function App(){
  return (
    <>
      <Header />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/summary/:id" element={<Summary />} />
          <Route path="/history" element={<History />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/loading" element={<Loading />} />
          <Route path="/error" element={<ErrorPage />} />
          <Route path="/logout" element={<Logout />} />
        </Routes>
      </div>
      <Footer />
    </>
  )
}
