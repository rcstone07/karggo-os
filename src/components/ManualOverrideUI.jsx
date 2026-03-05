import React, { useState } from 'react';
import { ShieldAlert, Users, Zap, Check } from 'lucide-react';

const ManualOverrideUI = ({ mission, onOverrideSubmit }) => {
  const [requestCount, setRequestCount] = useState(1);

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <ShieldAlert color="#39ff14" size={24} />
          <h2 style={styles.title}>EMERGENCY_REINFORCEMENT</h2>
        </div>
        
        <p style={styles.desc}>
          The AI assigned {mission.titanCount} Titans. If the item requires more muscle, 
          request backup below. Admin approval is required.
        </p>

        <div style={styles.selector}>
          <button 
            style={requestCount === 1 ? styles.btnActive : styles.btn}
            onClick={() => setRequestCount(1)}
          >
            +1 TITAN (DUO ➔ TRIO)
          </button>
          <button 
            style={requestCount === 2 ? styles.btnActive : styles.btn}
            onClick={() => setRequestCount(2)}
            disabled={mission.titanCount >= 3}
          >
            +2 TITANS (DUO ➔ QUAD)
          </button>
        </div>

        <button 
          style={styles.submit}
          onClick={() => onOverrideSubmit(requestCount)}
        >
          SIGNAL_FOR_BACKUP <Zap size={14} fill="#000" />
        </button>
      </div>
    </div>
  );
};

const styles = {
  overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px' },
  modal: { background: '#080808', border: '1px solid #39ff14', padding: '30px', borderRadius: '24px', width: '100%', maxWidth: '400px' },
  header: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' },
  title: { fontSize: '14px', letterSpacing: '2px', color: '#fff', margin: 0 },
  desc: { fontSize: '11px', color: '#666', lineHeight: '1.6', marginBottom: '25px' },
  selector: { display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px' },
  btn: { padding: '15px', background: 'transparent', border: '1px solid #222', color: '#444', borderRadius: '12px', cursor: 'pointer', fontSize: '11px', fontWeight: 'bold' },
  btnActive: { padding: '15px', background: 'rgba(57,255,20,0.1)', border: '1px solid #39ff14', color: '#39ff14', borderRadius: '12px', cursor: 'pointer', fontSize: '11px', fontWeight: 'bold' },
  submit: { width: '100%', padding: '20px', background: '#39ff14', color: '#000', border: 'none', borderRadius: '15px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer' }
};

export default ManualOverrideUI;