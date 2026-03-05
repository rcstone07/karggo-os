import React, { useState } from 'react';
import { AlertCircle, Scale, ChevronRight, Image as ImageIcon } from 'lucide-react';

const AdminDisputeModule = ({ disputeData, onResolve }) => {
  const [deduction, setDeduction] = useState(0);

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <AlertCircle color="#ff4444" size={20} />
        <h3 style={styles.title}>DISPUTE_UNDER_REVIEW: #MSN_{disputeData.id}</h3>
      </div>

      <div style={styles.body}>
        <div style={styles.infoSection}>
          <p style={styles.label}>CUSTOMER_CLAIM:</p>
          <p style={styles.claimText}>"{disputeData.customerComment || "No comment provided."}"</p>
          <div style={styles.evidenceGrid}>
             <div style={styles.evidenceBox}><ImageIcon size={20}/> PHOTO_1.JPG</div>
             <div style={styles.evidenceBox}><ImageIcon size={20}/> PHOTO_2.JPG</div>
          </div>
        </div>

        <div style={styles.resolutionSection}>
          <p style={styles.label}>PROPOSED_RESOLUTION:</p>
          <div style={styles.inputGroup}>
            <span>DEDUCT FROM TITAN: $</span>
            <input 
              type="number" 
              value={deduction} 
              onChange={(e) => setDeduction(e.target.value)}
              style={styles.input}
            />
          </div>
          <p style={styles.calcText}>
            NEW_TITAN_PAYOUT: <span style={{color: '#39ff14'}}>${((disputeData.totalPrice * 0.75) - deduction).toFixed(2)}</span>
          </p>
        </div>
      </div>

      <button style={styles.resolveBtn} onClick={() => onResolve(deduction)}>
        EXECUTE_FINAL_SETTLEMENT <Scale size={16} />
      </button>
    </div>
  );
};

const styles = {
  card: { background: '#080808', border: '1px solid #ff4444', borderRadius: '15px', padding: '20px', marginTop: '20px' },
  header: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' },
  title: { fontSize: '12px', letterSpacing: '2px', color: '#ff4444', margin: 0 },
  body: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '20px' },
  label: { fontSize: '9px', color: '#666', marginBottom: '10px', textTransform: 'uppercase' },
  claimText: { fontSize: '13px', color: '#eee', fontStyle: 'italic' },
  evidenceGrid: { display: 'flex', gap: '10px', marginTop: '10px' },
  evidenceBox: { padding: '10px', background: '#111', border: '1px solid #222', borderRadius: '5px', fontSize: '10px', display: 'flex', alignItems: 'center', gap: '5px' },
  inputGroup: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px' },
  input: { background: '#000', border: '1px solid #333', color: '#39ff14', padding: '5px', width: '80px', borderRadius: '4px' },
  calcText: { fontSize: '11px', marginTop: '10px', color: '#888' },
  resolveBtn: { width: '100%', padding: '12px', background: '#ff4444', color: '#000', fontWeight: 'bold', border: 'none', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }
};

export default AdminDisputeModule;