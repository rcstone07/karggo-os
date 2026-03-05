import React from 'react';
import { Download, Share2, CheckCircle, ShieldCheck } from 'lucide-react';

const FinalInvoice = ({ receipt }) => {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <CheckCircle color="#39ff14" size={40} />
        <h2 style={styles.title}>MISSION_ACCOMPLISHED</h2>
        <p style={styles.subtitle}>Funds released to Titan via Karggo Escrow</p>
      </div>

      <div style={styles.ledger}>
        {receipt.lineItems.map((item, i) => (
          <div key={i} style={styles.row}>
            <span>{item.desc}</span>
            <span>${item.amount}</span>
          </div>
        ))}
        <div style={styles.totalRow}>
          <span>TOTAL_PAID</span>
          <span style={styles.totalAmount}>${receipt.grandTotal}</span>
        </div>
      </div>

      <div style={styles.taxInfo}>
        <ShieldCheck size={14} />
        <span>Karggo LLC | Tax ID: XX-XXXXXXX | 805 Sector</span>
      </div>

      <div style={styles.actions}>
        <button style={styles.btn}><Download size={16}/> PDF_RECEIPT</button>
        <button style={styles.btn}><Share2 size={16}/> SHARE_SUMMARY</button>
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#0a0a0a', padding: '30px', borderRadius: '25px', border: '1px solid #1a1a1a', maxWidth: '400px', margin: 'auto' },
  header: { textAlign: 'center', marginBottom: '30px' },
  title: { fontSize: '18px', letterSpacing: '2px', color: '#fff', margin: '15px 0 5px 0' },
  subtitle: { fontSize: '10px', color: '#666' },
  ledger: { borderTop: '1px solid #111', borderBottom: '1px solid #111', padding: '20px 0', marginBottom: '20px' },
  row: { display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#888', marginBottom: '10px' },
  totalRow: { display: 'flex', justifyContent: 'space-between', fontSize: '16px', color: '#39ff14', fontWeight: 'bold', marginTop: '10px' },
  taxInfo: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '9px', color: '#444', justifyContent: 'center', marginBottom: '20px' },
  actions: { display: 'flex', gap: '10px' },
  btn: { flex: 1, background: '#111', border: '1px solid #222', color: '#fff', padding: '12px', borderRadius: '10px', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer' }
};

export default FinalInvoice;