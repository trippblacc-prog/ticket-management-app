import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const nav = useNavigate();
  return (
    <section className="hero card" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div id="hero-div">
          <h1 id="hero-title">Ticketly - Manage Your Tickets Effortlessly</h1>
          <p>Track, update, and resolve tickets with simplicity and speed.</p>
          <div style={{marginTop:16}} id="button-style">
            <button className="btn" onClick={() => nav('/auth/login')}>Login</button>
            <button className="btn ghost" onClick={() => nav('/auth/signup')} style={{marginLeft:10}}>Get Started</button>
          </div>
        </div>
        <div aria-hidden style={{minWidth:220, textAlign:'right'}}>
          <div style={{width:200, height:140}}>
            <div style={{width:120,height:120, borderRadius:12, background:'#eef2ff', display:'inline-block'}} />
          </div>
        </div>
      </div>

      <div className="decor-circle circle-1" aria-hidden />
      <div className="decor-circle circle-2" aria-hidden />
       <section class="features container">
    <div class="feature-card">
      <h3>Track</h3>
      <p>Monitor all your open and closed tickets at a glance.</p>
    </div>
    <div className="feature-card">
      <h3>Collaborate</h3>
      <p>Work seamlessly with your team to resolve issues faster.</p>
    </div>
    <div className="feature-card">
      <h3>Analyze</h3>
      <p>Gain insights into your support performance.</p>
    </div>
  </section>

      <svg className="hero-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" height="80" aria-hidden>
        <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80Z" fill="#f7f8fc"/>
      </svg>
    </section>
  );
}
