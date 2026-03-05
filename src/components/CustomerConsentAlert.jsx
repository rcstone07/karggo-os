import React, { useState, useEffect } from 'react';
import { ShieldAlert, Clock, Zap, CheckCircle, AlertTriangle } from 'lucide-react';

/**
 * 🛡️ CUSTOMER_CONSENT_ALERT v1.0
 * Feature: 60-second countdown for price adjustment approval.
 */
const CustomerConsentAlert = ({ mission, onAccept, onReject }) => {
  const [timeLeft, setTimeLeft] = useState(60);

  useEffect(() => {
    if (timeLeft <= 0) {
      onAccept(); // AUTO-APPROVE at zero to maintain logistics velocity
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onAccept]);

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <ShieldAlert color="#ff3131" size={28} />
          <h2 style={styles.title}>SAFETY_ADJUSTMENT_REQUIRED</h2>
        </div>

        <div style={styles.reasonBox}>
          <p style={styles.reasonLabel}>FIELD_REPORT_FROM_LEAD_TITAN:</p>
          <p style={styles.reasonText}>"{mission.reason}"</p>
        </div>

        <div style={styles.priceImpact}>
          <div style={styles.priceRow}>
            <span>ORIGINAL_ESTIMATE:</span>
            <span>${mission.totalPrice.toFixed(2)}</span>
          </div>
          <div style={styles.priceRowActive}>
            <span>REINFORCED_TOTAL:</span>
            <span>${mission.adjustedPrice.toFixed(2)}</span>
          </div>
        </div>

        <div style={styles.timerBar}>
          <div style={{...styles.timerFill, width: `${(timeLeft / 60) * 100}%`}} />
          <div style={styles.timerLabel}>
            <Clock size={12} />
            <span>AUTO-APPROVING IN {timeLeft}S...</span>
          </div>
        </div>

        <div style={styles.actionRow}>
          <button style={styles.rejectBtn} onClick={onReject}>CANCEL_MISSION</button>
          <button style={styles.acceptBtn} onClick={onAccept}>
            APPROVE_BACKUP <CheckCircle size={14} />
          </button>
        </div>

        <p style={styles.footerNote}>
          *To ensure Titan safety and cargo protection, heavy items require a minimum of {mission.pendingCount + (mission.titanCount || 2)} specialists.
        </p>
      </div>
    </div>
  );
};

const styles = {
  overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, padding: '20px' },
  modal: { background: '#000', border: '1px solid #ff3131', padding: '30px', borderRadius: '24px', width: '100%', maxWidth: '420px', fontFamily: 'monospace' },
  header: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' },
  title: { fontSize: '16px', letterSpacing: '1px', color: '#fff', fontWeight: '900' },
  reasonBox: { background: '#111', padding: '15px', borderRadius: '12px', marginBottom: '20px', borderLeft: '3px solid #ff3131' },
  reasonLabel: { fontSize: '9px', color: '#666', marginBottom: '5px' },
  reasonText: { fontSize: '12px', color: '#fff', fontStyle: 'italic', margin: 0 },
  priceImpact: { marginBottom: '25px' },
  priceRow: { display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#444', marginBottom: '8px' },
  priceRowActive: { display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#39ff14', fontWeight: 'bold' },
  timerBar: { height: '40px', background: '#111', borderRadius: '8px', position: 'relative', overflow: 'hidden', marginBottom: '25px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  timerFill: { position: 'absolute', left: 0, top: 0, bottom: 0, background: 'rgba(57, 255, 20, 0.1)', transition: 'width 1s linear' },
  timerLabel: { position: 'relative', zIndex: 1, color: '#39ff14', fontSize: '10px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' },
  actionRow: { display: 'flex', gap: '15px', marginBottom: '15px' },
  rejectBtn: { flex: 1, padding: '15px', background: 'transparent', border: '1px solid #444', color: '#444', borderRadius: '12px', fontSize: '10px', fontWeight: 'bold', cursor: 'pointer' },
  acceptBtn: { flex: 2, padding: '15px', background: '#39ff14', color: '#000', border: 'none', borderRadius: '12px', fontSize: '11px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer' },
  footerNote: { fontSize: '8px', color: '#333', textAlign: 'center', lineHeight: '1.4' }
};

export default CustomerConsentAlert;