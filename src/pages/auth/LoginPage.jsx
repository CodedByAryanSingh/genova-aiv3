import { useState } from 'react'
import { Eye, EyeOff, LockKeyhole, ArrowLeft } from 'lucide-react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

export default function LoginPage() {
  const { role='student' } = useParams()
  const [show,setShow]=useState(false)
  const [email,setEmail]=useState(`${role}@campus.edu`)
  const [password,setPassword]=useState('demo1234')
  const [loading,setLoading]=useState(false)
  const { setRole }=useApp()
  const navigate=useNavigate()
  const title=role==='staff'?'Maintenance Staff':role==='admin'?'Administrator':'Student'
  const submit=(e)=>{e.preventDefault(); setLoading(true); setTimeout(()=>{setRole(role); setLoading(false); navigate(`/${role}`)},650)}
  return <div className="login-page"><div className="login-left"><Link className="public-brand light" to="/"><img className="brand-logo" src="/images/genova-ai-logo.png" alt="GENOVA AI" /></Link><div className="login-copy"><div className="eyebrow"><span></span> Campus Operations</div><h1>Work together.<br/>Keep campus ready.</h1><p>One secure workspace for reporting and resolving campus operations.</p></div></div><main className="login-card-wrap"><Link className="back-home" to="/"><ArrowLeft size={16}/> Return to home</Link><div className="login-card"><div className="login-icon"><LockKeyhole size={22}/></div><div><span className="demo-label">DEMO AUTHENTICATION</span><h2>{title} login</h2><p>Use the sample credentials to explore this role.</p></div><form onSubmit={submit}><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label>Password<div className="password-field"><input type={show?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} required/><button type="button" onClick={()=>setShow(v=>!v)} aria-label={show?'Hide password':'Show password'}>{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></label><div className="form-row"><label className="check"><input type="checkbox" defaultChecked/> Remember me</label><button type="button" className="text-button">Forgot password?</button></div><button className="login-submit" disabled={loading}>{loading?'Opening workspace…':'Enter demo dashboard'}</button></form><div className="role-switch"><span>Switch role</span><Link to="/login/student">Student</Link><Link to="/login/staff">Staff</Link><Link to="/login/admin">Admin</Link></div><small className="demo-disclaimer">Demo only — no real authentication or secure access control.</small></div></main></div>
}
