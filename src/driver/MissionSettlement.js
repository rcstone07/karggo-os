import React, { useState } from 'react';
import { 
  CheckCircle, 
  Star, 
  ArrowRightLeft, 
  Download, 
  Zap,
  ShieldCheck,
  Building
} from 'lucide-react';

/**
 * 🛰️ MISSION_SETTLEMENT_v1.1
 * Cleaned syntax and fixed duplicate style props.
 */
const MissionSettlement = ({ missionId = "KG-805-442", grossEarnings = 85.00, tip = 15.00 }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isTransferred, setIsTransferred] = useState(false);
  
  const totalPayout = grossEarnings + tip;

  const handleInstantTransfer = () => {
    setIsProcessing(true);
    // Simulating Secure Stripe Connect Transfer to the 805 Titan
    setTimeout(() => {
      setIsProcessing(false);
      setIsTransferred(true);
    }, 2000);
  };

  return (
    <div style={styles.container}>
      {/* --- SUCCESS HEADER --- */}
      <div style={styles.successHeader}>
        <div style={styles.iconCircle}>
          <CheckCircle size={40} color="#39ff14" />
        </div>
        <h1 style={styles.title}>MISSION_ACCOMPLISHED</h1>
        <p style={styles.missionId}>LOG_ID: {missionId}</p>
      </div>

      {/* --- EARNINGS BREAKDOWN --- */}
      <div style={styles.earningsCard}>
        <div style={styles.row}>
          <span style={styles.label}>BASE_TRANSPORT_FEE</span>
          <span style={styles.value}>${grossEarnings.toFixed(2)}</span>
        </div>
        <div style={styles.row}>
          <span style={styles.label}>TITAN_GRATUITY</span>
          <span style={{ ...styles.value, color: '#39ff14' }}>+${tip.toFixed(2)}</span>
        </div>
        <div style={styles.divider} />
        <div style={styles.totalRow}>
          <span style={styles.totalLabel}>NET_COLLECTION</span>
          <span style={styles.totalValue}>${totalPayout.toFixed(2)}</span>
        </div>
      </div>

      {/* --- RATING & PERFORMANCE --- */}
      <div style={styles.ratingBox}>
        <div style={styles.stars}>
          {[1, 2, 3, 4, 5].map((s) => (
            <Star key={s} size={16} fill="#39ff14" color="#39ff14" />
          ))}
        </div>
        <p style={styles.reviewText}>"Fast, professional, and took great care of my sofa. Highly recommend!"</p>
        <div style={styles.expTag}><Zap size={10} /> +25 EXP POINTS</div>
      </div>

      {/* --- INSTANT PAYOUT GATE --- */}
      <div style={styles.payoutSection}>
        {!isTransferred ? (
          <button 
            style={styles.payoutBtn} 
            onClick={handleInstantTransfer}
            disabled={isProcessing}
          >
            {isProcessing ? 'SYNCHRONIZING_STRIPE...' : 'INSTANT_PAYOUT_TO_BANK'}
            <ArrowRightLeft size={18} style={{ marginLeft: '10px' }} />
          </button>
        ) : (
          <div style={styles.successState}>
            <Building size={20} color="#39ff14" />
            <div style={styles.successInfo}>
              <span style={styles.successTitle}>FUNDS_TRANSFERRED</span>
              <span style={styles.successSub}>Check your connected account in 1-3 mins.</span>
            </div>
          </div>
        )}
      </div>

      {/* --- POST-MISSION ACTIONS --- */}
      <div style={styles.footerActions}>
        <button style={styles.secondaryBtn}><Download size={14} /> EXPORT_INVOICE</button>
        <button 
          style={styles.mainBtn}
          onClick={() => { console.log("Return to Command"); }}
        >
          RETURN_TO_COMMAND_CENTER
        </button>
      </div>

      <div style={styles.complianceNote}>
        <ShieldCheck size={10} /> KARGGO_SETTLEMENT_PROTOCOL_ENFORCED
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', minHeight: '100vh', padding: '60px 25px', color: '#fff', fontFamily: 'monospace' },
  successHeader: { textAlign: 'center', marginBottom: '40px' },
  iconCircle: { width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(57,255,20,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' },
  title: { fontSize: '20px', fontWeight: '900', letterSpacing: '2px', margin: 0 },
  missionId: { fontSize: '9px', color: '#444', marginTop: '8px' },
  earningsCard: { background: '#080808', border: '1px solid #111', borderRadius: '24px', padding: '30px', marginBottom: '25px' },
  row: { display: 'flex', justifyContent: 'space-between', marginBottom: '12px' },
  label: { fontSize: '10px', color: '#666' },
  value: { fontSize: '12px', fontWeight: 'bold' },
  divider: { height: '1px', background: '#111', margin: '15px 0' },
  totalRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontSize: '11px', fontWeight: '900', color: '#fff' },
  totalValue: { fontSize: '24px', fontWeight: '900', color: '#39ff14' },
  ratingBox: { background: 'rgba(57,255,20,0.02)', border: '1px dashed #111', padding: '20px', borderRadius: '20px', textAlign: 'center', marginBottom: '30px' },
  stars: { display: 'flex', justifyContent: 'center', gap: '5px', marginBottom: '12px' },
  reviewText: { fontSize: '11px', color: '#888', fontStyle: 'italic', lineHeight: '1.5' },
  expTag: { display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '8px', color: '#39ff14', background: '#000', padding: '4px 8px', borderRadius: '4px', marginTop: '15px' },
  payoutSection: { marginBottom: '40px' },
  payoutBtn: { width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '20px', borderRadius: '18px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' },
  successState: { background: '#050505', border: '1px solid #39ff14', padding: '20px', borderRadius: '18px', display: 'flex', alignItems: 'center', gap: '15px' },
  successInfo: { display: 'flex', flexDirection: 'column' },
  successTitle: { fontSize: '12px', fontWeight: '900', color: '#39ff14' },
  successSub: { fontSize: '9px', color: '#444' },
  footerActions: { display: 'flex', flexDirection: 'column', gap: '12px' },
  secondaryBtn: { background: 'none', border: '1px solid #111', color: '#444', padding: '15px', borderRadius: '14px', fontSize: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' },
  mainBtn: { background: '#fff', color: '#000', border: 'none', padding: '20px', borderRadius: '18px', fontWeight: '900', fontSize: '12px', cursor: 'pointer' },
  complianceNote: { textAlign: 'center', fontSize: '8px', color: '#222', marginTop: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }
};

export default MissionSettlement;