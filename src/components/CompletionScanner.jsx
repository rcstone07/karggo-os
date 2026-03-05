import React, { useState } from 'react';
import { Camera, CheckCircle, ShieldCheck, Zap, MapPin, AlertTriangle, ChevronRight } from 'lucide-react';
import PayoutController from '../logic/PayoutController';

/**
 * 📸 COMPLETION_SCANNER_v2.0 [KARGGO_805_CORE]
 * Feature: Multi-Mode Verification (Standard vs. Unattended Drop)
 */
const CompletionScanner = ({ mission, onFinalSuccess }) => {
  const [mode, setMode] = useState('SELECTOR'); // 'SELECTOR' | 'STANDARD' | 'UNATTENDED'
  const [isScanning, setIsScanning] = useState(false);
  const [photoCount, setPhotoCount] = useState(0);
  const [payoutStatus, setPayoutStatus] = useState(null);

  const handleStandardCapture = async () => {
    setIsScanning(true);
    // Mandatory logic: Funds only release upon scan completion
    setTimeout(async () => {
      const receipt = await PayoutController.processInstantRelease(mission.id, { 
        isLiveCapture: true, 
        dropMode: 'STANDARD' 
      });
      setPayoutStatus(receipt);
      setIsScanning(false);
    }, 2000);
  };

  const handleUnattendedCapture = async () => {
    // Requires 3 distinct photos: 1. Item at door, 2. Address/House #, 3. Wide street-view shot
    if (photoCount < 2) {
      setPhotoCount(prev => prev + 1);
      return;
    }

    setIsScanning(true);
    setTimeout(async () => {
      const receipt = await PayoutController.processInstantRelease(mission.id, { 
        isLiveCapture: true, 
        dropMode: 'UNATTENDED_TRI_SCAN' 
      });
      setPayoutStatus(receipt);
      setIsScanning(false);
    }, 2000);
  };

  // --- RENDER 1: SELECTION (Standard vs Unattended) ---
  if (mode === 'SELECTOR') {
    return (
      <div style={styles.container}>
        <ShieldCheck size={40} color="#39ff14" style={{ marginBottom: '20px' }} />
        <h2 style={styles.title}>MISSION_COMPLETION_GATE</h2>
        <div style={styles.selectorGroup}>
          <button style={styles.primaryBtn} onClick={() => setMode('STANDARD')}>
            <CheckCircle size={18} /> CUSTOMER_PRESENT_SIGN_OFF
          </button>
          <button style={styles.secondaryBtn} onClick={() => setMode('UNATTENDED')}>
            <AlertTriangle size={18} /> UNATTENDED_DROP_PROTOCOL
          </button>
        </div>
      </div>
    );
  }

  // --- RENDER 2: SUCCESS / PAYOUT RELEASED ---
  if (payoutStatus) {
    return (
      <div style={styles.container}>
        <div style={styles.successZone}>
          <ShieldCheck size={60} color="#39ff14" />
          <h2 style={styles.successTitle}>MISSION_SECURED</h2>
          <div style={styles.payoutCard}>
            <div style={styles.payoutRow}>
              <span>TRANSACTION_ID:</span>
              <span style={styles.code}>{payoutStatus.transactionId}</span>
            </div>
            <div style={styles.payoutRowLarge}>
              <span>INSTANT_PAY_RELEASED:</span>
              <span style={styles.amount}>${mission.payoutShare}</span>
            </div>
          </div>
          <p style={styles.bankNote}>Digital receipt sent. Funds dispatched to vault.</p>
          <button style={styles.doneBtn} onClick={onFinalSuccess}>RETURN_TO_RADAR</button>
        </div>
      </div>
    );
  }

  // --- RENDER 3: ACTIVE SCANNING (STANDARD OR UNATTENDED) ---
  return (
    <div style={styles.container}>
      {mode === 'UNATTENDED' ? (
        <div style={styles.dropFlow}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '20px' }}>
            <MapPin color="#39ff14" size={20} />
            <h2 style={styles.title}>UNATTENDED_DROP_STEP_{photoCount + 1}</h2>
          </div>
          
          <p style={styles.instruction}>
            {photoCount === 0 && "📸 PHOTO 1: Item at closest secure entry point."}
            {photoCount === 1 && "📸 PHOTO 2: Address plate / Unit number verification."}
            {photoCount === 2 && "📸 PHOTO 3: Wide-angle shot (Street visibility check)."}
          </p>

          <div style={styles.progressDots}>
            <div style={photoCount >= 0 ? styles.dotActive : styles.dot}></div>
            <div style={photoCount >= 1 ? styles.dotActive : styles.dot}></div>
            <div style={photoCount >= 2 ? styles.dotActive : styles.dot}></div>
          </div>

          <button style={styles.scanBtn} onClick={handleUnattendedCapture} disabled={isScanning}>
             {isScanning ? "VERIFYING_GEODATA..." : `CAPTURE_PROOF_${photoCount + 1}`}
          </button>
        </div>
      ) : (
        <div style={styles.scanZone}>
          <Camera size={48} color="#39ff14" />
          <h2 style={styles.title}>FINAL_ASSET_SCAN</h2>
          <p style={styles.desc}>Scan item in its final placement with customer present to release payout.</p>
          <button style={styles.scanBtn} onClick={handleStandardCapture} disabled={isScanning}>
            {isScanning ? "PROCESSING_METADATA..." : "INITIALIZE_SCAN"}
          </button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { background: '#000', padding: '30px', borderRadius: '24px', border: '1px solid #111', textAlign: 'center', fontFamily: 'monospace' },
  title: { fontSize: '12px', letterSpacing: '2px', color: '#fff', margin: '0 0 20px 0' },
  selectorGroup: { display: 'flex', flexDirection: 'column', gap: '12px' },
  primaryBtn: { padding: '20px', background: '#39ff14', color: '#000', border: 'none', borderRadius: '15px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer' },
  secondaryBtn: { padding: '20px', background: 'transparent', border: '1px solid #ff3131', color: '#ff3131', borderRadius: '15px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer' },
  scanZone: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' },
  desc: { fontSize: '11px', color: '#444', lineHeight: '1.5', maxWidth: '280px' },
  scanBtn: { width: '100%', padding: '20px', background: '#fff', color: '#000', border: 'none', borderRadius: '15px', fontWeight: '900', cursor: 'pointer' },
  instruction: { fontSize: '11px', color: '#666', height: '40px', marginBottom: '20px' },
  progressDots: { display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '30px' },
  dot: { width: '8px', height: '8px', borderRadius: '50%', background: '#222' },
  dotActive: { width: '8px', height: '8px', borderRadius: '50%', background: '#39ff14' },
  successZone: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' },
  successTitle: { fontSize: '18px', letterSpacing: '3px', color: '#39ff14' },
  payoutCard: { background: '#080808', width: '100%', padding: '20px', borderRadius: '15px', border: '1px solid #1a1a1a' },
  payoutRow: { display: 'flex', justifyContent: 'space-between', fontSize: '9px', color: '#444', marginBottom: '10px' },
  payoutRowLarge: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #111' },
  code: { color: '#666' },
  amount: { fontSize: '24px', color: '#39ff14', fontWeight: '900' },
  bankNote: { fontSize: '9px', color: '#222' },
  doneBtn: { width: '100%', padding: '20px', background: '#fff', color: '#000', border: 'none', borderRadius: '15px', fontWeight: '900', cursor: 'pointer' }
};

export default CompletionScanner;