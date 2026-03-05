import React from 'react';
import { Gift, Share2, Copy, Star } from 'lucide-react';

const ReferralPortal = ({ userType = 'CUSTOMER' }) => {
  const shareCode = "KARGGO_OXNARD_2026";

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <Gift size={32} color="#39ff14" />
        <h2 style={styles.title}>GIVE_$20_GET_$20</h2>
        <p style={styles.sub}>Help the 805 move better. Share your code with neighbors.</p>
      </div>

      <div style={styles.codeBox}>
        <span style={styles.code}>{shareCode}</span>
        <Copy size={18} color="#39ff14" style={{cursor: 'pointer'}} />
      </div>

      <button style={styles.shareBtn}>
        <Share2 size={18} /> SEND_TO_CONTACTS
      </button>

      <div style={styles.stats}>
        <div style={styles.statItem}>
          <span style={styles.sLabel}>TOTAL_EARNED</span>
          <span style={styles.sValue}>$140.00</span>
        </div>
        <div style={styles.statItem}>
          <Star size={14} color="#39ff14" />
          <span style={styles.sLabel}>RECRUITS</span>
          <span style={styles.sValue}>7</span>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#080808', padding: '30px', borderRadius: '25px', border: '1px solid #111', textAlign: 'center', color: '#fff' },
  header: { marginBottom: '30px' },
  title: { fontSize: '20px', fontWeight: '900', letterSpacing: '2px', marginTop: '15px' },
  sub: { fontSize: '10px', color: '#444', lineHeight: '1.5' },
  codeBox: { background: '#000', border: '1px dashed #39ff14', padding: '20px', borderRadius: '15px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', marginBottom: '20px' },
  code: { fontSize: '18px', fontWeight: 'bold', color: '#39ff14' },
  shareBtn: { width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '18px', borderRadius: '12px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '30px' },
  stats: { display: 'flex', justifyContent: 'space-around', borderTop: '1px solid #111', paddingTop: '20px' },
  statItem: { display: 'flex', flexDirection: 'column', gap: '5px' },
  sLabel: { fontSize: '8px', color: '#444' },
  sValue: { fontSize: '16px', fontWeight: 'bold' }
};

export default ReferralPortal;