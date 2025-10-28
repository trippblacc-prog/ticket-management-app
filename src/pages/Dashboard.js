import React, { useEffect, useState } from 'react';
import { getTickets } from '../lib/tickets';
import { useNavigate } from 'react-router-dom';

export default function Dashboard(){
  const nav = useNavigate();
  const [stats, setStats] = useState({ total:0, open:0, in_progress:0, closed:0});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    getTickets().then(list => {
      setLoading(false);
      const total = list.length;
      const open = list.filter(t=>t.status==='open').length;
      const in_progress = list.filter(t=>t.status==='in_progress').length;
      const closed = list.filter(t=>t.status==='closed').length;
      setStats({ total, open, in_progress, closed });
    }).catch(() => {
      setLoading(false);
      setError('Failed to load tickets. Please retry.');
    });
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      {error && <div className="error-text">{error}</div>}
      <div className="grid cols-3" style={{marginTop:12}}>
        <div className="card">
          <div>Total tickets</div>
          <div style={{fontSize:22, fontWeight:700}}>{loading ? '—' : stats.total}</div>
        </div>
        <div className="card">
          <div>Open tickets</div>
          <div style={{fontSize:22, fontWeight:700, color:'#16a34a'}}>{loading ? '—' : stats.open}</div>
        </div>
        <div className="card">
          <div>Resolved (closed)</div>
          <div style={{fontSize:22, fontWeight:700, color:'#6b7280'}}>{loading ? '—' : stats.closed}</div>
        </div>
      </div>

      <div style={{marginTop:16}}>
        <button className="btn" onClick={()=>nav('/tickets')}>Go to Tickets</button>
      </div>
    </div>
  );
}
