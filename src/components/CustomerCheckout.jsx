import React, { useState } from 'react';
import { 
  CheckCircle, Star, CreditCard, 
  ArrowRight, ShieldCheck, Heart, 
  Zap, Download
} from 'lucide-react';

/**
 * 💳 CUSTOMER_CHECKOUT_v1.0 [805_FINAL_SETTLEMENT]
 * Purpose: Mission sign-off, dynamic tipping, and Mover Scorecard input.
 */
const CustomerCheckout = ({ missionData, onComplete }) => {
  const [rating, setRating] = useState(0);
  const [tipPercent, setTipPercent] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [phase, setPhase] = useState('REVIEW'); // REVIEW -> SUCCESS

  const basePrice = missionData?.grossValue || 200.00;
  const tipAmount = basePrice * (tipPercent / 100);
  const totalAmount = basePrice + tipAmount;

  const handleFinalPayment = () => {
    setIsProcessing(true);
    // Simulate payment processing & logic trigger for splits
    setTimeout(() => {
      setIsProcessing(false);
      setPhase('SUCCESS');
    }, 2000);
  };

  return (
    <div style={styles.container}>
      {phase === 'REVIEW' ? (
        <div style={styles.card}>
          <header style={styles.header}>
            <div style={styles.iconCircle}><ShieldCheck color="#39ff14" size={32} /></div>
            <h2 style={styles.title}>MISSION_ACCOMPLISHED</h2>
            <p style={styles.subtitle}>ID: {missionData?.id || 'KRG-805-ALPHA'}</p>
          </header>

          {/* --- PERFORMANCE SCORECARD --- */}
          <div style={styles.section}>
            <label style={styles.sectionLabel}>RATE_YOUR_TITAN_TEAM</label>
            <div style={styles.starRow}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star 
                  key={s} 
                  size={32} 
                  onClick={() => setRating(s)}
                  fill={s <= rating ? "#39ff14" : "transparent"}
                  color={s <= rating ? "#39ff14" : "#222"}
                  style={{ cursor: 'pointer', transition: '0.2s' }}
                />
              ))}
            </div>
          </div>

          {/* --- DYNAMIC TIPPING --- */}
          <div style={styles.section}>
            <label style={styles.sectionLabel}>REWARD_THE_MUSCLE (100% TO TITANS)</label>
            <div style={styles.tipGrid}>
              {[10, 15, 20, 25].map((t) => (
                <button 
                  key={t}
                  onClick={() => setTipPercent(t)}
                  style={tipPercent === t ? styles.tipBtnActive : styles.tipBtn}
                >
                  {t}%
                </button>
              ))}
            </div>
          </div>

          {/* --- FINAL TOTALS --- */}
          <div style={styles.receipt}>
            <div style={styles.rRow}><span>BASE_MISSION_FEE:</span> <span>${basePrice.toFixed(2)}</span></div>
            <div style={styles.rRow}><span>TITAN_TIP:</span> <span>${tipAmount.toFixed(2)}</span></div>
            <div style={styles.divider} />
            <div style={styles.rRowTotal}><span>TOTAL_SETTLEMENT:</span> <span>${totalAmount.toFixed(2)}</span></div>
          </div>

          <button 
            style={isProcessing ? styles.procBtn : styles.payBtn} 
            onClick={handleFinalPayment}
            disabled={isProcessing || rating === 0}
          >
            {isProcessing ? 'PROCESSING_SECURE_UPLINK...' : 'AUTHORIZE_PAYMENT & CLOSE'}
            {!isProcessing && <Zap size={18} fill="#000" />}
          </button>
        </div>
      ) : (
        /* --- SUCCESS PHASE --- */
        <div style={styles.successCard}>
          <div style={styles.glitchBox}>
            <CheckCircle size={80} color="#39ff14" />
          </div>
          <h2 style={styles.title}>PAYMENT_VERIFIED</h2>
          <p style={styles.successText}>The 805 thanks you. Your Titans have been dispatched to their next sector.</p>
          
          <div style={styles.actionGrid}>
            <button style={styles.secBtn}><Download size={18} /> RECEIPT</button>
            <button style={styles.priBtn} onClick={onComplete}>DONE</button>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { background: '#000', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: 'monospace' },
  card: { background: '#080808', border: '1px solid #111', borderRadius: '30px', padding: '40px', width: '100%', maxWidth: '450px' },
  header: { textAlign: 'center', marginBottom: '35px' },
  iconCircle: { marginBottom: '15px', display: 'flex', justifyContent: 'center' },
  title: { fontSize: '18px', letterSpacing: '3px', color: '#fff', fontWeight: '900', margin: '0 0 10px 0' },
  subtitle: { fontSize: '10px', color: '#444', letterSpacing: '1px' },
  
  section: { marginBottom: '35px' },
  sectionLabel: { fontSize: '9px', color: '#444', letterSpacing: '2px', display: 'block', marginBottom: '15px', textAlign: 'center' },
  starRow: { display: 'flex', justifyContent: 'center', gap: '15px' },

  tipGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '10px' },
  tipBtn: { background: '#000', border: '1px solid #222', color: '#444', padding: '12px', borderRadius: '12px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' },
  tipBtnActive: { background: '#39ff14', border: '1px solid #39ff14', color: '#000', padding: '12px', borderRadius: '12px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' },

  receipt: { background: '#050505', padding: '20px', borderRadius: '15px', marginBottom: '35px', border: '1px solid #111' },
  rRow: { display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#666', marginBottom: '8px' },
  divider: { height: '1px', background: '#111', margin: '15px 0' },
  rRowTotal: { display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: '#fff', fontWeight: '900' },

  payBtn: { width: '100%', padding: '22px', background: '#39ff14', color: '#000', border: 'none', borderRadius: '20px', fontWeight: '900', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', cursor: 'pointer', boxShadow: '0 0 30px rgba(57, 255, 20, 0.2)' },
  procBtn: { width: '100%', padding: '22px', background: '#111', color: '#39ff14', border: 'none', borderRadius: '20px', fontWeight: '900', fontSize: '12px', cursor: 'wait' },

  successCard: { textAlign: 'center', padding: '40px' },
  successText: { color: '#666', fontSize: '12px', lineHeight: '1.6', marginBottom: '40px' },
  actionGrid: { display: 'flex', gap: '15px' },
  priBtn: { flex: 2, background: '#39ff14', color: '#000', border: 'none', padding: '18px', borderRadius: '15px', fontWeight: 'bold', cursor: 'pointer' },
  secBtn: { flex: 1, background: '#111', color: '#fff', border: '1px solid #222', padding: '18px', borderRadius: '15px', fontWeight: 'bold', cursor: 'pointer' }
};

export default CustomerCheckout;