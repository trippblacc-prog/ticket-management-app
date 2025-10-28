import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginMock } from '../lib/auth';

export default function AuthLogin() {
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [toast, setToast] = useState(null);

  const validate = () => {
    const e = {};
    if (!email) e.email = 'Email is required';
    if (!password) e.password = 'Password is required';
    setFieldErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    try {
      await loginMock(email, password);
      setToast('Logged in — redirecting...');
      setTimeout(() => nav('/dashboard'), 600);
    } catch (err) {
      setToast(err.message || 'Login failed');
    }
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <div className="card" style={{
    maxWidth: 520,
    margin: "0 Auto",
  }}>
      <h2>Login</h2>
      <form style={{ maxWidth: "400px",
        margin: "4rem auto",
        background: "#fff",
        padding: "2rem",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        textAlign: "center"}} onSubmit={submit} noValidate>

        <div className="form-row" style={{}}>
          <label htmlFor="email">Email</label>
          <input id="email" className="input" value={email} onChange={e => setEmail(e.target.value)} />
          {fieldErrors.email && <div className="error-text">{fieldErrors.email}</div>}
        </div>

        <div className="form-row">
          <label htmlFor="password">Password</label>
          <input id="password" type="password" className="input" value={password} onChange={e => setPassword(e.target.value)} />
          {fieldErrors.password && <div className="error-text">{fieldErrors.password}</div>}
        </div>

        <div style={{marginTop:12}}>
          <button className="btn" type="submit">Login</button>
        </div>
      </form>

      {toast && <div className="toast" role="status" aria-live="polite">{toast}</div>}
      <div style={{marginTop:10, color:'#6b7280', fontSize:13}}>
        Example account: user@example.com / Password123
      </div>
    </div>
  );
}
