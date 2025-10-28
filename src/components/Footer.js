import React from 'react';

export default function Footer() {
  return (
    <footer style={{marginTop:24, paddingTop:12, borderTop:'1px solid #eef2f6'}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{color:'#6b7280'}}>© {new Date().getFullYear()} Ticketly</div>
        <div style={{color:'#6b7280'}}><p>© 2025 Ticketly. All rights reserved.</p></div>
      </div>
    </footer>
  );
}
