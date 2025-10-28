import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signupMock } from '../lib/auth';

export default function AuthSignup(){
  const nav = useNavigate();
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [fieldErrors,setFieldErrors] = useState({});
  const [toast,setToast] = useState(null);

  function validate(){
    const e = {};
    if(!email) e.email = 'Email required';
    if(!password || password.length < 8) e.password = 'Password must be at least 8 characters';
    setFieldErrors(e);
    return Object.keys(e).length === 0;
  }

  async function submit(ev){
    ev.preventDefault();
    if(!validate()) return;
    try {
      await signupMock(email,password);
      setToast('Signed up — redirecting...');
      setTimeout(()=>nav('/dashboard'), 600);
    } catch(err){
      setToast(err.message || 'Signup failed');
    }
    setTimeout(()=>setToast(null),2500);
  }

  return (
    <div className="card" style={{
    maxWidth: 520,
    margin: "0 Auto",
  }}>
      <h2>Create account</h2>
      <form onSubmit={submit}>
        <div className="form-row">
          <label>Email</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)}/>
          {fieldErrors.email && <div className="error-text">{fieldErrors.email}</div>}
        </div>
        <div className="form-row">
          <label>Password</label>
          <input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)}/>
          {fieldErrors.password && <div className="error-text">{fieldErrors.password}</div>}
        </div>
        <div style={{marginTop:12}}>
          <button className="btn" type="submit">Create account</button>
        </div>
      </form>
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
