// src/widget-sdk/WidgetApp.tsx
import React, { useEffect, useState } from 'react';
import io, { Socket } from 'socket.io-client';
import './styles.css';

export default function WidgetApp({ initialInits = [] }: { initialInits?: any[] }) {
  const [open, setOpen] = useState(false);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [session, setSession] = useState<any>(null);
  const [opts, setOpts] = useState(initialInits[0] || null);

  useEffect(() => {
    // If more inits pushed later, they can be listened too (omitted for brevity)
    if (!opts) return;
    // Step 1: get token + session from REST
    (async ()=>{
      const res = await fetch(`${opts.baseUrl}/api/widget/session`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': opts.apiKey },
        body: JSON.stringify({ orgId: opts.orgId, user: opts.user })
      });
      const data = await res.json();
      setSession(data.session);
      // Step 2: connect socket
      const s = io(opts.baseUrl, {
        auth: { token: data.token, sessionId: data.session.id }
      });
      setSocket(s);
      s.on('connect', ()=> console.log('widget socket connected'));
      s.on('message', (m:any) => setMessages(prev => [...prev, m]));
      s.on('session:history', (hist:any[]) => setMessages(hist));
    })();
  }, [opts]);

  const sendMessage = (text:string) => {
    if (!socket || !session) return;
    const msg = { text, createdAt: new Date().toISOString(), sender: 'customer' };
    socket.emit('message', { sessionId: session.id, text });
    setMessages(prev => [...prev, msg]);
  };

  return (
    <div className={`ai-widget ${open ? 'open' : ''}`}>
      <div className="ai-widget-bubble" onClick={()=> setOpen(v => !v)}>Chat</div>
      {open && (
        <div className="ai-widget-panel">
          <div className="ai-widget-header">Support</div>
          <div className="ai-widget-messages">
            {messages.map((m,i)=> <div key={i} className={`msg ${m.sender}`}>{m.text}</div>)}
          </div>
          <div className="ai-widget-input">
            <input id="ai-msg" placeholder="Type..." />
            <button onClick={()=>{
              const el:any = document.getElementById('ai-msg');
              sendMessage(el.value);
              el.value = '';
            }}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
}
