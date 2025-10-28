import React, { useEffect, useState } from 'react';
import { getTickets, createTicket, updateTicket, deleteTicket } from '../lib/tickets';

const allowedStatuses = ['open','in_progress','closed'];

function StatusTag({ status }) {
  return <div className={`status ${status}`}>{status.replace('_',' ')}</div>;
}

export default function Tickets(){
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({ title:'', status:'open', description:'', priority:''});
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);

  function load(){
    setLoading(true);
    getTickets().then(list => { setTickets(list); setLoading(false); }).catch(()=> {
      setLoading(false);
      setToast('Failed to load tickets. Please retry.');
      setTimeout(()=>setToast(null),2500);
    });
  }

  useEffect(()=>{ load(); }, []);

  function validateForm(data){
    const e = {};
    if(!data.title || data.title.trim()==='') e.title = 'Title is required';
    if(!data.status) e.status = 'Status is required';
    if(data.status && !allowedStatuses.includes(data.status)) e.status = 'Invalid status';
    if(data.description && data.description.length > 1000) e.description = 'Description is too long';
    return e;
  }

  async function handleCreate(ev){
    ev.preventDefault();
    const errs = validateForm(form);
    setErrors(errs);
    if(Object.keys(errs).length) return;
    try {
      await createTicket(form);
      setToast('Ticket created');
      setForm({ title:'', status:'open', description:'', priority:'' });
      load();
    } catch(err){
      setToast(err.message || 'Failed to create ticket');
    }
    setTimeout(()=>setToast(null),2500);
  }

  function startEdit(ticket){
    setEditingId(ticket.id);
    setForm({ title: ticket.title, status: ticket.status, description: ticket.description || '', priority: ticket.priority || ''});
    setErrors({});
  }

  async function handleUpdate(ev){
    ev.preventDefault();
    const errs = validateForm(form);
    setErrors(errs);
    if(Object.keys(errs).length) return;
    try {
      await updateTicket(editingId, form);
      setToast('Ticket updated');
      setEditingId(null);
      setForm({ title:'', status:'open', description:'', priority:''});
      load();
    } catch(err){
      setToast(err.message || 'Failed to update');
    }
    setTimeout(()=>setToast(null),2500);
  }

  async function handleDelete(id){
    if(!window.confirm('Delete this ticket? This action is permanent.')) return;
    try {
      await deleteTicket(id);
      setToast('Ticket deleted');
      load();
    } catch(err) {
      setToast(err.message || 'Failed to delete');
    }
    setTimeout(()=>setToast(null),2500);
  }

  return (
    <div>
      <h2>Tickets</h2>

      <div className="card" style={{marginBottom:12}}>
        <h3>{editingId ? 'Edit ticket' : 'Create ticket'}</h3>
        <form onSubmit={editingId ? handleUpdate : handleCreate}>
          <div className="form-row">
            <label>Title</label>
            <input className="input" value={form.title} onChange={e=>setForm({...form, title:e.target.value})}/>
            {errors.title && <div className="error-text">{errors.title}</div>}
          </div>

          <div className="form-row">
            <label>Status</label>
            <select className="input" value={form.status} onChange={e=>setForm({...form, status:e.target.value})}>
              {allowedStatuses.map(s => <option key={s} value={s}>{s.replace('_',' ')}</option>)}
            </select>
            {errors.status && <div className="error-text">{errors.status}</div>}
          </div>

          <div className="form-row">
            <label>Description (optional)</label>
            <textarea className="input" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
            {errors.description && <div className="error-text">{errors.description}</div>}
          </div>

          <div>
            <button className="btn" type="submit">{editingId ? 'Save changes' : 'Create ticket'}</button>
            {editingId && <button className="btn ghost" type="button" onClick={()=>{ setEditingId(null); setForm({ title:'', status:'open', description:'', priority:''}); setErrors({}); }}>Cancel</button>}
          </div>
        </form>
      </div>

      <div style={{marginTop:8}}>
        <h3>All tickets</h3>
        {loading ? <div>Loading…</div> : (
          <div className="grid cols-2" style={{marginTop:12}}>
            {tickets.length === 0 && <div className="card">No tickets yet.</div>}
            {tickets.map(t => (
              <div className="card ticket-card" key={t.id}>
                <div className="ticket-meta">
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', gap:12}}>
                    <div>
                      <div style={{fontWeight:700}}>{t.title}</div>
                      <div style={{color:'#6b7280', fontSize:13}}>{t.description ? (t.description.length>120 ? t.description.slice(0,120)+'...' : t.description) : '—'}</div>
                    </div>
                    <div style={{minWidth:120, textAlign:'right'}}>
                      <StatusTag status={t.status}/>
                    </div>
                  </div>
                  <div style={{marginTop:8, display:'flex', gap:8}}>
                    <button className="btn ghost" onClick={()=> startEdit(t)}>Edit</button>
                    <button className="btn ghost" onClick={()=> handleDelete(t.id)}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
