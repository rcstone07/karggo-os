import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, Mic, Phone, ShieldCheck, 
  MapPin, MessageSquare, UserCheck, AlertTriangle 
} from 'lucide-react';

const TitanIntercom = ({ missionId, partnerName }) => {
  const [messages, setMessages] = useState([
    { id: 1, sender: 'SYSTEM', text: 'COMM_LINK_ESTABLISHED_SECTOR_805', type: 'system' },
    { id: 2, sender: partnerName, text: 'I am at the loading dock. Backing in now.', type: 'partner' }
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = () => {
    if (!input) return;
    setMessages([...messages, { id: Date.now(), sender: 'YOU', text: input, type: 'user' }]);
    setInput('');
  };

  return (
    <div style={styles.container}>
      {/* --- COMMS HEADER --- */}
      <header style={styles.header}>
        <div style={styles.partnerInfo}>
          <div style={styles.avatar}>{partnerName.charAt(0)}</div>
          <div>
            <h4 style={styles.partnerName}>{partnerName}</h4>
            <span style={styles.statusText}>TITAN_SUPPORT // ON_MISSION</span>
          </div>
        </div>
        <div style={styles.actionIcons}>
          <button style={styles.iconBtn}><Phone size={18} /></button>
          <button style={styles.iconBtn}><MapPin size={18} /></button>
        </div>
      </header>

      {/* --- ENCRYPTION BANNER --- */}
      <div style={styles.securityBanner}>
        <ShieldCheck size={12} color="#39ff14" />
        <span>END_TO_END_ENCRYPTED_MISSION_LOG</span>
      </div>

      {/* --- CHAT FEED --- */}
      <div style={styles.chatFeed} ref={scrollRef}>
        {messages.map((msg) => (
          <div key={msg.id} style={{
            ...styles.messageWrap,
            alignItems: msg.type === 'user' ? 'flex-end' : 'flex-start'
          }}>
            <div style={{
              ...styles.bubble,
              backgroundColor: msg.type === 'user' ? '#39ff14' : '#0a0a0a',
              color: msg.type === 'user' ? '#000' : '#fff',
              border: msg.type === 'system' ? '1px solid #111' : 'none',
              borderRadius: msg.type === 'user' ? '15px 15px 2px 15px' : '15px 15px 15px 2px'
            }}>
              {msg.type === 'system' && <span style={styles.sysLabel}>[SYSTEM] </span>}
              <p style={styles.msgText}>{msg.text}</p>
            </div>
            <span style={styles.timestamp}>10:54 AM</span>
          </div>
        ))}
      </div>

      {/* --- TACTICAL INPUT --- */}
      <div style={styles.inputArea}>
        <button style={styles.utilityBtn}><AlertTriangle size={18} color="#ffaa00" /></button>
        <div style={styles.inputWrapper}>
          <input 
            style={styles.textInput} 
            placeholder="TYPE_MESSAGE..." 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          />
          <button style={styles.micBtn}><Mic size={18} /></button>
        </div>
        <button style={styles.sendBtn} onClick={sendMessage}><Send size={18} /></button>
      </div>
    </div>
  );
};

const styles = {
  container: { height: '100vh', display: 'flex', flexDirection: 'column', background: '#000', color: '#fff', fontFamily: 'monospace' },
  header: { padding: '50px 25px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #111' },
  partnerInfo: { display: 'flex', alignItems: 'center', gap: '12px' },
  avatar: { width: '35px', height: '35px', background: '#39ff14', borderRadius: '50%', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' },
  partnerName: { fontSize: '14px', margin: 0, letterSpacing: '1px' },
  statusText: { fontSize: '8px', color: '#444' },
  actionIcons: { display: 'flex', gap: '15px' },
  iconBtn: { background: '#0a0a0a', border: '1px solid #111', color: '#fff', padding: '10px', borderRadius: '12px', cursor: 'pointer' },

  securityBanner: { background: '#050505', padding: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '8px', color: '#333', letterSpacing: '1px' },
  
  chatFeed: { flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' },
  messageWrap: { display: 'flex', flexDirection: 'column', maxWidth: '80%' },
  bubble: { padding: '12px 18px' },
  msgText: { margin: 0, fontSize: '13px', lineHeight: '1.4' },
  sysLabel: { fontSize: '10px', fontWeight: 'bold', color: '#39ff14' },
  timestamp: { fontSize: '8px', color: '#222', marginTop: '5px', letterSpacing: '1px' },

  inputArea: { padding: '20px 20px 40px', display: 'flex', alignItems: 'center', gap: '12px', background: '#000', borderTop: '1px solid #111' },
  utilityBtn: { background: 'none', border: 'none', cursor: 'pointer' },
  inputWrapper: { flex: 1, position: 'relative', display: 'flex', alignItems: 'center' },
  textInput: { width: '100%', background: '#0a0a0a', border: '1px solid #111', borderRadius: '15px', padding: '15px 45px 15px 15px', color: '#fff', outline: 'none', fontSize: '12px' },
  micBtn: { position: 'absolute', right: '15px', background: 'none', border: 'none', color: '#444', cursor: 'pointer' },
  sendBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '15px', borderRadius: '15px', cursor: 'pointer' }
};

export default TitanIntercom;