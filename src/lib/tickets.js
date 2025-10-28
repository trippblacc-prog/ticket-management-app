// src/lib/tickets.js
const KEY = 'ticketapp_tickets';

function readAll() {
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : [];
}
function writeAll(list) {
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function getTickets() {
  return new Promise((res) => setTimeout(() => res(readAll()), 300));
}

export function createTicket(t) {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (!t.title || !t.status) return rej({ message: 'Title and status required' });
      const allowed = ['open', 'in_progress', 'closed'];
      if (!allowed.includes(t.status)) return rej({ message: 'Invalid status value' });
      const items = readAll();
      const newT = { id: Date.now().toString(), ...t, createdAt: new Date().toISOString() };
      items.unshift(newT);
      writeAll(items);
      res(newT);
    }, 400);
  });
}

export function updateTicket(id, patch) {
  return new Promise((res, rej) => {
    setTimeout(() => {
      const items = readAll();
      const idx = items.findIndex(x => x.id === id);
      if (idx === -1) return rej({ message: 'Ticket not found' });
      items[idx] = { ...items[idx], ...patch, updatedAt: new Date().toISOString() };
      writeAll(items);
      res(items[idx]);
    }, 400);
  });
}

export function deleteTicket(id) {
  return new Promise((res, rej) => {
    setTimeout(() => {
      let items = readAll();
      const exists = items.find(x => x.id === id);
      if (!exists) return rej({ message: 'Ticket not found' });
      items = items.filter(x => x.id !== id);
      writeAll(items);
      res({ success: true });
    }, 300);
  });
}
