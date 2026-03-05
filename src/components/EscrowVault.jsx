import React from 'react';
import { DollarSign, ShieldCheck, Landmark } from 'lucide-react';

const EscrowVault = ({ missionTotal = 0, isVerified = false }) => {
  const moverShare = (missionTotal * 0.85).toFixed(2);
  const karggoFee = (missionTotal * 0.15).toFixed(2);

  return (
    <div style={styles.vaultContainer}>
      <div style={styles.header}>
        <Landmark size={20} color="#39ff14" />
        <span>ESCROW_VAULT_SETTLEMENT</span>
      </div>

      <div style={styles.grid}>
        <div style={styles.statBox}>
          <span style={styles.label}>MOVER_PAYOUT (85%)</span>
          <span style={styles.value}>${moverShare}</span>
        </div>
        <div style={styles.statBox}>
          <span style={styles.label}>KARGGO_FEE (15%)</span>
          <span style={styles.value}>${karggoFee}</span>
        </div>
      </div>

      <div style={styles.statusSection}>
        {isVerified ? (
          <div style={styles.verified}><ShieldCheck size={16} /> FUNDS_RELEASE_AUTHORIZED</div>
        ) : (
          <div style={styles.locked}><DollarSign size={16} /> AWAITING_805B_COMPLIANCE</div>
        )}
      </div>
    </div>
  );
};

const styles = {
  vaultContainer: { background: '#050505', border: '1px solid #111', padding: '25px', borderRadius: '20px', fontFamily: 'monospace' },
  header: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px', marginBottom: '20px', color: '#fff' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' },
  statBox: { background: '#111', padding: '15px', borderRadius: '10px', display: 'flex', flexDirection: 'column' },
  label: { fontSize: '8px', color: '#666', marginBottom: '5px', letterSpacing: '1px' },
  value: { fontSize: '18px', fontWeight: '900', color: '#fff' },
  statusSection: { borderTop: '1px solid #222', paddingTop: '20px' },
  verified: { color: '#39ff14', fontSize: '10px', display: 'flex', alignItems: 'center', gap: '8px' },
  locked: { color: '#666', fontSize: '10px', display: 'flex', alignItems: 'center', gap: '8px' }
};

export default EscrowVault;