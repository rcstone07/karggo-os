import React from 'react';
import { 
  X, Star, Zap, Clock, ShieldCheck, 
  TrendingUp, MapPin, DollarSign, AlertCircle,
  Truck, User, Building2
} from 'lucide-react';

/**
 * 🛰️ ASSET_DEEP_DIVE_v1.0
 * Purpose: Granular performance & mission tracking for Karggo Assets.
 * Includes: Scorecard, Earnings, and Status Timers.
 */
const AssetDeepDive = ({ asset, isOpen, onClose }) => {
  if (!isOpen || !asset) return null;

  const styles = {
    overlay: { position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 100, display: 'flex', justifyContent: 'flex-end', pointerEvents: 'none' },
    panel: { 
      width: '400px', height: '100%', background: '#080808', borderLeft: '1px solid #111', 
      padding: '40px', display: 'flex', flexDirection: 'column', pointerEvents: 'auto',
      boxShadow: '-20px 0 50px rgba(0,0,0,0.8)', animation: 'slideIn 0.3s ease-out'
    },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '40px' },
    unitId: { fontSize: '10px', color: '#39ff14', letterSpacing: '2px', marginBottom: '8px', display: 'block' },
    unitName: { fontSize: '24px', fontWeight: '900', margin: 0, color: '#fff' },
    
    // --- SCORECARD ENGINE ---
    scorecard: { background: '#000', border: '1px solid #111', borderRadius: '20px', padding: '20px', marginBottom: '30px' },
    scoreRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' },
    scoreLabel: { fontSize: '10px', color: '#444', display: 'flex', alignItems: 'center', gap: '8px' },
    scoreValue: { fontSize: '12px', fontWeight: 'bold', color: '#fff' },
    
    // --- PERFORMANCE GAUGE ---
    gaugeContainer: { height: '4px', background: '#111', borderRadius: '2px', overflow: 'hidden', marginTop: '8px' },
    gaugeFill: (pct) => ({ width: `${pct}%`, height: '100%', background: '#39ff14', boxShadow: '0 0 10px #39ff14' }),

    // --- MISSION INTEL ---
    missionBox: { background: 'rgba(57,255,20,0.02)', border: '1px solid #111', borderRadius: '20px', padding: '20px', position: 'relative' },
    statusBadge: { position: 'absolute', top: '-10px', right: '20px', background: '#39ff14', color: '#000', fontSize: '9px', fontWeight: '900', padding: '4px 10px', borderRadius: '4px' },
    
    // --- COMMAND BUTTONS ---
    actionBtn: { width: '100%', background: '#111', border: '1px solid #222', color: '#fff', padding: '15px', borderRadius: '12px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginTop: '20px' },
    emergencyBtn: { color: '#ff3131', border: '1px solid rgba(255,49,49,0.3)', marginTop: '10px' }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.panel}>
        <div style={styles.header}>
          <div>
            <span style={styles.unitId}>{asset.id} // SECTOR_805</span>
            <h2 style={styles.unitName}>{asset.name}</h2>
            <div style={{display: 'flex', gap: '8px', marginTop: '10px'}}>
              {asset.type === 'SOLO_DRIVER' && <Truck size={14} color="#666" />}
              {asset.type === 'HELPER' && <User size={14} color="#666" />}
              {asset.type === 'MOVING_COMPANY' && <Building2 size={14} color="#666" />}
              <span style={{fontSize: '10px', color: '#444'}}>{asset.type}</span>
            </div>
          </div>
          <button onClick={onClose} style={{background: 'transparent', border: 'none', color: '#444', cursor: 'pointer'}}><X size={24} /></button>
        </div>

        {/* --- MOVER TRANSPARENCY SCORECARD --- */}
        <div style={styles.scorecard}>
          <div style={styles.scoreRow}>
            <span style={styles.scoreLabel}><Star size={12} /> TRUST_RATING</span>
            <span style={styles.scoreValue}>4.98 / 5.0</span>
          </div>
          <div style={styles.gaugeContainer}><div style={styles.gaugeFill(98)} /></div>

          <div style={{marginTop: '25px'}}>
            <div style={styles.scoreRow}>
              <span style={styles.scoreLabel}><Clock size={12} /> ON_TIME_PUNCTUALITY</span>
              <span style={styles.scoreValue}>96%</span>
            </div>
            <div style={styles.scoreRow}>
              <span style={styles.scoreLabel}><ShieldCheck size={12} /> SAFETY_RECORD</span>
              <span style={styles.scoreValue}>NO_INCIDENTS</span>
            </div>
          </div>
        </div>

        {/* --- LIVE MISSION / EARNINGS HUD --- */}
        <div style={styles.missionBox}>
          <div style={styles.statusBadge}>{asset.status}</div>
          <h4 style={{fontSize: '10px', color: '#444', marginBottom: '15px'}}>LIVE_TRANSMISSION</h4>
          
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '20px'}}>
            <div>
              <p style={{fontSize: '9px', color: '#333', margin: 0}}>DAILY_EARNINGS</p>
              <p style={{fontSize: '18px', fontWeight: 'bold', margin: 0, color: '#39ff14'}}>$412.50</p>
            </div>
            <div style={{textAlign: 'right'}}>
              <p style={{fontSize: '9px', color: '#333', margin: 0}}>TIME_IN_STATUS</p>
              <p style={{fontSize: '18px', fontWeight: 'bold', margin: 0, color: '#fff'}}>02:14:55</p>
            </div>
          </div>

          <div style={{borderTop: '1px solid #111', paddingTop: '15px', display: 'flex', alignItems: 'center', gap: '15px'}}>
             <MapPin size={16} color="#39ff14" />
             <span style={{fontSize: '11px', color: '#888'}}>Thousand Oaks Blvd → Ventura Way</span>
          </div>
        </div>

        {/* --- ADMIN COMMANDS --- */}
        <div style={{marginTop: 'auto'}}>
          <button style={styles.actionBtn}>
            <Zap size={16} color="#39ff14" /> SEND_PRIORITY_MISSION
          </button>
          <button style={styles.actionBtn}>
            <DollarSign size={16} /> VIEW_PAYMENT_HISTORY
          </button>
          <button style={{...styles.actionBtn, ...styles.emergencyBtn}}>
            <AlertCircle size={16} /> EMERGENCY_LOCKOUT
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssetDeepDive;