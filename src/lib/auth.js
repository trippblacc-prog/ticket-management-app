// src/lib/auth.js
export const SESSION_KEY = 'ticketapp_session';

export function loginMock(email, password) {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (email === 'user@example.com' && password === 'Password123') {
        const token = btoa(email + ':' + Date.now());
        localStorage.setItem(SESSION_KEY, token);
        res({ token, user: { email } });
      } else {
        rej({ message: 'Invalid credentials' });
      }
    }, 400);
  });
}

export function signupMock(email, password) {
  return new Promise((res) => {
    setTimeout(() => {
      const token = btoa(email + ':' + Date.now());
      localStorage.setItem(SESSION_KEY, token);
      res({ token, user: { email } });
    }, 400);
  });
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export function getSession() {
  return localStorage.getItem(SESSION_KEY);
}
