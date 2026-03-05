import React, { useState, useEffect } from 'react';
import { Settings, DollarSign, Percent, Save, AlertTriangle, ShieldCheck, Zap } from 'lucide-react';

/**
 * 🛠️ REVENUE_CONTROL_PANEL_v1.1 [805_LAUNCH_STABLE]
 * Purpose: Founder's master control for the "Karggo Cut" and payout distribution.
 * Rule: Platform Fee is taken from Gross. Driver + Helper must = 100% of the remainder.
 */
const RevenueControlPanel = () => {
  const [platformFee, setPlatformFee] = useState(20); // Karggo C-Corp Cut
  const [driverBase, setDriverBase] = useState(60);   // % of the Mover Pool
  const [helperBase, setHelperBase] = useState(40);   // % of the Mover Pool
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Logic: Ensure Driver + Helper always equals 100% of the payout pool
  const adjustDriver = (val) => {
    setDriverBase(val);
    setHelperBase(100 - val);
    setHasUnsavedChanges(true);
  };

  const adjustHelper = (val) => {
    setHelperBase(val);
    setDriverBase(100 - val);
    setHasUnsavedChanges(true);
  };

  const handleSave = () => {
    console.log("🚀 DEPLOYING_805_RATES:", { platformFee, driverBase, helperBase });
    setHasUnsavedChanges(false);
    // Trigger Global Update to RevenueController logic
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.titleArea}>
          <Settings size={20} color="#39ff14" />
          <h1 style={styles.title}>GLOBAL_PAYOUT_OVERRIDE</h1>
        </div>
        {hasUnsavedChanges && (
          <div style={styles.warning}>
            <AlertTriangle size={14} /> PENDING_DEPLOYMENT
          </div>
        )}
      </header>

      <section style={styles.controlGrid}>
        {/* 1. THE KARGGO CUT (C-CORP) */}
        <div style={styles.card}>
          <div style={styles.cardLabel}>
            <ShieldCheck size={16} color="#39ff14" />
            <span>KARGGO_PLATFORM_FEE (C-CORP)</span>
          </div>
          <div style={styles.valueDisplay}>{platformFee}%</div>
          <input 
            type="range" min="5" max="40" value={platformFee} 
            onChange={(e) => {setPlatformFee(e.target.value); setHasUnsavedChanges(true);}}
            style={styles.slider} 
          />
          <p style={styles.desc}>Gross revenue percentage retained by Karggo Technologies.</p>
        </div>

        {/* 2. THE TITAN SPLIT (MOVER POOL) */}
        <div style={styles.cardHighlight}>
          <div style={styles.cardLabel}>
            <Zap size={16} color="#39ff14" />
            <span>MOVER_POOL_DISTRIBUTION</span>
          </div>
          
          <div style={styles.splitRow}>
            <div>
              <span style={styles.splitLabel}>LEAD_DRIVER</span>
              <div style={styles.splitValue}>{driverBase}%</div>
            </div>
            <div>
              <span style={styles.splitLabel}>HELPER_POOL</span>
              <div style={styles.splitValue}>{helperBase}%</div>
            </div>
          </div>

          <input 
            type="range" min="40" max="80" value={driverBase} 
            onChange={(e) => adjustDriver(e.target.value)}
            style={styles.slider} 
          />
          <p style={styles.desc}>Ratio of the Mover Pool. Driver covers truck/fuel.</p>
        </div>
      </section>

      {/* --- LIVE PROJECTION --- */}
      <div style={styles.projectionBox}>
        <h4 style={styles.pTitle}>805_SECTOR_SETTLEMENT_PROJECTION (Example: $200.00 Mission)</h4>
        <div style={styles.pRow}>
          <span>Karggo Net Take:</span>
          <span style={{color: '#39ff14'}}>${(200 * (platformFee/100)).toFixed(2)}</span>
        </div>
        <div style={styles.pRow}>
          <span>Total Mover Pool:</span>
          <span>${(200 - (200 * (platformFee/100))).toFixed(2)}</span>
        </div>
        <div style={styles.pDivider} />
        <div style={styles.pRowSub}>
          <span>Lead Driver Payout:</span>
          <span>${((200 - (200 * (platformFee/100))) * (driverBase/100)).toFixed(2)}</span>
        </div>
        <div style={styles.pRowSub}>
          <span>Helper Payout (Total):</span>
          <span>${((200 - (200 * (platformFee/100))) * (helperBase/100)).toFixed(2)}</span>
        </div>
      </div>

      <button 
        style={hasUnsavedChanges ? styles.saveBtnActive : styles.saveBtn}
        onClick={handleSave}
      >
        <Save size={18} /> DEPLOY_RATES_TO_805_SECTOR
      </button>
    </div>
  );
};

const styles = {
  container: { background: '#000', padding: '40px', borderRadius: '30px', border: '1px solid #111', fontFamily: 'monospace', color: '#fff' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' },
  titleArea: { display: 'flex', alignItems: 'center', gap: '15px' },
  title: { fontSize: '14px', fontWeight: '900', letterSpacing: '2px' },
  warning: { background: '#39ff14', color: '#000', padding: '5px 12px', borderRadius: '8px', fontSize: '10px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' },
  
  controlGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '40px' },
  card: { background: '#080808', border: '1px solid #111', padding: '25px', borderRadius: '20px' },
  cardHighlight: { background: '#0a0a0a', border: '1px solid #1a1a1a', padding: '25px', borderRadius: '20px' },
  cardLabel: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '10px', color: '#444', marginBottom: '20px' },
  valueDisplay: { fontSize: '32px', fontWeight: '900', color: '#fff', marginBottom: '15px' },
  
  splitRow: { display: 'flex', justifyContent: 'space-between', marginBottom: '20px' },
  splitLabel: { fontSize: '8px', color: '#444', display: 'block' },
  splitValue: { fontSize: '20px', fontWeight: 'bold', color: '#39ff14' },

  slider: { width: '100%', accentColor: '#39ff14', cursor: 'pointer', marginBottom: '15px' },
  desc: { fontSize: '9px', color: '#444', lineHeight: '1.4' },

  projectionBox: { background: '#050505', padding: '20px', borderRadius: '15px', border: '1px solid #111', marginBottom: '40px' },
  pTitle: { fontSize: '10px', color: '#444', marginBottom: '15px', letterSpacing: '1px' },
  pRow: { display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px' },
  pDivider: { height: '1px', background: '#111', margin: '10px 0' },
  pRowSub: { display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#666', marginBottom: '5px' },

  saveBtn: { width: '100%', background: '#111', color: '#444', border: 'none', padding: '20px', borderRadius: '15px', fontSize: '12px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', cursor: 'not-allowed' },
  saveBtnActive: { width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '20px', borderRadius: '15px', fontSize: '12px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', cursor: 'pointer', boxShadow: '0 0 20px rgba(57,255,20,0.3)' }
};

export default RevenueControlPanel;