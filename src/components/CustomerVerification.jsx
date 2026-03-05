import React, { useState } from 'react';
import { Star, CheckCircle2, ShieldAlert } from 'lucide-react';

const CustomerVerification = ({ missionId, onConfirm }) => {
  const [rating, setRating] = useState(0);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>MISSION_RELEASE_AUTHORIZATION</h2>
      <p style={styles.text}>Mission #MSN_{missionId} is complete. Rate your Titans to release payment.</p>
      
      <div style={styles.starRow}>
        {[1, 2, 3, 4, 5].map((s) => (
          <Star 
            key={s} 
            size={32} 
            fill={rating >= s ? "#39ff14" : "none"} 
            color={rating >= s ? "#39ff14" : "#444"}
            onClick={() => setRating(s)}
            style={{cursor: 'pointer'}}
          />
        ))}
      </div>

      <button 
        style={rating > 0 ? styles.confirmBtn : styles.disabledBtn}
        disabled={rating === 0}
        onClick={() => onConfirm(rating)}
      >
        CONFIRM_SATISFACTION & PAY
      </button>

      <div style={styles.disputeLink}>
        <ShieldAlert size={14} /> Report an Issue / Dispute Mission
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#0a0a0a', padding: '30px', borderRadius: '20px', border: '1px solid #1a1a1a', textAlign: 'center' },
  title: { color: '#39ff14', fontSize: '14px', letterSpacing: '2px', marginBottom: '20px' },
  text: { color: '#888', fontSize: '12px', marginBottom: '30px' },
  starRow: { display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '40px' },
  confirmBtn: { width: '100%', padding: '15px', background: '#39ff14', color: '#000', fontWeight: 'bold', border: 'none', borderRadius: '10px', cursor: 'pointer' },
  disabledBtn: { width: '100%', padding: '15px', background: '#111', color: '#333', fontWeight: 'bold', border: 'none', borderRadius: '10px' },
  disputeLink: { marginTop: '20px', color: '#ff4444', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', cursor: 'pointer' }
};

export default CustomerVerification;