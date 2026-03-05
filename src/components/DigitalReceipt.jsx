import React from 'react';
import { 
  CheckCircle, 
  MapPin, 
  Camera, 
  CreditCard, 
  User, 
  Star,
  ExternalLink
} from 'lucide-react';

/**
 * 🧾 DIGITAL_RECEIPT_v1.0 [KARGGO_805_CORE]
 * Purpose: Customer verification and Titan tipping loop.
 */
const DigitalReceipt = ({ mission, photos = [] }) => {
  const isUnattended = mission.dropMode === 'UNATTENDED_TRI_SCAN';

  return (
    <div style={styles.container}>
      {/* --- STATUS HEADER --- */}
      <div style={styles.header}>
        <div style={styles.successIcon}>
          <CheckCircle size={32} color="#39ff14" />
        </div>
        <h1 style={styles.title}>MISSION_ACCOMPLISHED</h1>
        <p style={styles.missionId}>ID: {mission.id} | SECTOR: 805_VENTURA</p>
      </div>

      {/* --- PROOF OF DELIVERY (POD) --- */}
      <div style={styles.section}>
        <div style={styles.sectionHeader}>
          <Camera size={14} color="#39ff14" />
          <span>VISUAL_VERIFICATION</span>
        </div>
        
        <div style={isUnattended ? styles.photoGrid3 : styles.photoGrid1}>
          {photos.length > 0 ? photos.map((url, i) => (
            <div key={i} style={styles.photoFrame}>
              <img src={url} alt={`Proof ${i}`} style={styles.image} />
              {isUnattended && <span style={styles.photoTag}>SCAN_{i+1}</span>}
            </div>
          )) : (
            <div style={styles.photoPlaceholder}>
              <span style={{ fontSize: '10px', color: '#333' }}>[ENCRYPTED_ASSET_LOG]</span>
            </div>
          )}
        </div>
        {isUnattended && (
          <p style={styles.unattendedNote}>
            *Item secured at Front Door per your Unattended Request. 
          </p>
        )}
      </div>

      {/* --- TITAN TEAM & TIP LOOP --- */}
      <div style={styles.titanSection}>
        <div style={styles.sectionHeader}>
          <User size={14} color="#39ff14" />
          <span>YOUR_TITAN_TEAM</span>
        </div>
        <div style={styles.titanRow}>
          <div style={styles.titanInfo}>
            <span style={styles.titanName}>{mission.leadTitan || "Vance"} + {mission.titanCount - 1} Helper(s)</span>
            <div style={styles.stars}>
              {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="#39ff14" color="#39ff14" />)}
            </div>
          </div>
          <button style={styles.tipBtn}>ADD_TIP</button>
        </div>
      </div>

      {/* --- FINAL SETTLEMENT --- */}
      <div style={styles.settlementCard}>
        <div style={styles.priceRow}>
          <span>BASE_MISSION_FEE</span>
          <span>${mission.basePrice?.toFixed(2) || "120.00"}</span>
        </div>
        {mission.adjustment && (
          <div style={styles.priceRow}>
            <span>REINFORCEMENT_ADD_ON</span>
            <span>+${mission.adjustment?.toFixed(2)}</span>
          </div>
        )}
        <div style={styles.totalRow}>
          <span>TOTAL_SETTLED</span>
          <span style={styles.totalAmount}>${mission.totalPrice?.toFixed(2) || "150.00"}</span>
        </div>
        <div style={styles.paymentInfo}>
          <CreditCard size={12} />
          <span>PAID_VIA_AMEX_••••4242</span>
        </div>
      </div>

      <button style={styles.downloadBtn}>
        DOWNLOAD_OFFICIAL_INVOICE <ExternalLink size={14} />
      </button>

      <footer style={styles.footer}>
        KARGGO TECHNOLOGIES © 2026 | SECTOR 805_V_OS
      </footer>
    </div>
  );
};

const styles = {
  container: { background: '#000', color: '#fff', padding: '25px', fontFamily: 'monospace', maxWidth: '450px', margin: '0 auto', border: '1px solid #111' },
  header: { textAlign: 'center', marginBottom: '30px' },
  successIcon: { marginBottom: '15px' },
  title: { fontSize: '18px', letterSpacing: '3px', margin: '0 0 5px 0', fontWeight: '900' },
  missionId: { fontSize: '9px', color: '#444' },

  section: { marginBottom: '25px' },
  sectionHeader: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10px', color: '#666', marginBottom: '12px', letterSpacing: '1px' },
  
  photoGrid3: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' },
  photoGrid1: { width: '100%' },
  photoFrame: { position: 'relative', background: '#0a0a0a', borderRadius: '8px', overflow: 'hidden', aspectRatio: '1' },
  image: { width: '100%', height: '100%', objectFit: 'cover' },
  photoTag: { position: 'absolute', bottom: '4px', left: '4px', fontSize: '7px', background: 'rgba(0,0,0,0.7)', padding: '2px 4px', color: '#39ff14' },
  photoPlaceholder: { height: '150px', background: '#050505', border: '1px dashed #222', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '12px' },
  unattendedNote: { fontSize: '9px', color: '#ff3131', marginTop: '10px', fontStyle: 'italic' },

  titanSection: { background: '#080808', padding: '15px', borderRadius: '12px', border: '1px solid #111', marginBottom: '25px' },
  titanRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  titanInfo: { display: 'flex', flexDirection: 'column', gap: '4px' },
  titanName: { fontSize: '12px', fontWeight: 'bold' },
  stars: { display: 'flex', gap: '2px' },
  tipBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '8px 15px', borderRadius: '6px', fontSize: '10px', fontWeight: 'bold', cursor: 'pointer' },

  settlementCard: { borderTop: '1px solid #111', paddingTop: '20px', marginBottom: '25px' },
  priceRow: { display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#666', marginBottom: '8px' },
  totalRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px', padding: '15px 0', borderTop: '1px solid #111' },
  totalAmount: { fontSize: '22px', fontWeight: '900', color: '#39ff14' },
  paymentInfo: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '9px', color: '#333' },

  downloadBtn: { width: '100%', padding: '15px', background: '#fff', color: '#000', border: 'none', borderRadius: '10px', fontWeight: 'bold', fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '20px' },
  footer: { textAlign: 'center', fontSize: '8px', color: '#222' }
};

export default DigitalReceipt;