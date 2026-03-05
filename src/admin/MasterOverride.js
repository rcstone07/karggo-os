import React, { useState } from 'react';
import { 
  Settings, Zap, Shield, Map, 
  DollarSign, Truck, Save, RefreshCw 
} from 'lucide-react';

/**
 * 🛰️ MASTER_OVERRIDE_v1.0 (The God-Mode Tool)
 * Allows the Founder to re-write the system's rules in real-time.
 */
const MasterOverride = () => {
  const [config, setConfig] = useState({
    baseRateSolo: 45,
    mileageFee: 2.50,
    maxVehicleAge: 10,
    activeSectors: ['805_VENTURA', '805_OXNARD'],
    requireMVR: true,
    instantPayoutEnabled: true
  });

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.statusGlow} />
        <h1 style={styles.title}>KARGGO_GLOBAL_CONFIG</h1>
        <p style={styles.subText}>Founder Access: Absolute System Control</p>
      </header>

      <div style={styles.grid}>
        {/* --- FINANCIAL CONTROLS --- */}
        <div style={styles.panel}>
          <div style={styles.panelHeader}>
            <DollarSign size={18} color="#39ff14" /> <span>MARKET_ECONOMICS</span>
          </div>
          <div style={styles.controlRow}>
            <label>BASE_SOLO_RATE ($)</label>
            <input 
              type="number" 
              value={config.baseRateSolo} 
              onChange={(e) => setConfig({...config, baseRateSolo: e.target.value})}
              style={styles.input}
            />
          </div>
          <div style={styles.controlRow}>
            <label>MILEAGE_SURCHARGE</label>
            <input 
              type="number" 
              value={config.mileageFee} 
              onChange={(e) => setConfig({...config, mileageFee: e.target.value})}
              style={styles.input}
            />
          </div>
        </div>

        {/* --- ASSET RULES --- */}
        <div style={styles.panel}>
          <div style={styles.panelHeader}>
            <Truck size={18} color="#39ff14" /> <span>ASSET_COMPLIANCE</span>
          </div>
          <div style={styles.controlRow}>
            <label>MAX_VEHICLE_AGE (YRS)</label>
            <input 
              type="number" 
              value={config.maxVehicleAge} 
              onChange={(e) => setConfig({...config, maxVehicleAge: e.target.value})}
              style={styles.input}
            />
          </div>
          <div style={styles.toggleRow}>
            <label>REQUIRE_MVR_SCAN</label>
            <button 
              onClick={() => setConfig({...config, requireMVR: !config.requireMVR})}
              style={config.requireMVR ? styles.toggleOn : styles.toggleOff}
            >
              {config.requireMVR ? 'ACTIVE' : 'DISABLED'}
            </button>
          </div>
        </div>

        {/* --- GEOGRAPHIC SECTORS --- */}
        <div style={styles.panel}>
          <div style={styles.panelHeader}>
            <Map size={18} color="#39ff14" /> <span>DEPLOYMENT_ZONES</span>
          </div>
          <div style={styles.sectorList}>
            {config.activeSectors.map(s => (
              <div key={s} style={styles.sectorChip}>{s}</div>
            ))}
            <button style={styles.addSectorBtn}>+ ADD_ZONE</button>
          </div>
        </div>
      </div>

      <div style={styles.footer}>
        <button style={styles.saveBtn}>
          <RefreshCw size={18} /> DEPLOY_CHANGES_TO_LIVE_NETWORK
        </button>
        <p style={styles.warning}>*Changes take effect across all 805 units immediately.</p>
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', minHeight: '100vh', color: '#fff', padding: '40px', fontFamily: 'monospace' },
  header: { marginBottom: '40px', position: 'relative' },
  statusGlow: { position: 'absolute', top: '-10px', left: '-10px', width: '100px', height: '100px', background: 'rgba(57,255,20,0.1)', filter: 'blur(30px)' },
  title: { fontSize: '24px', letterSpacing: '4px', fontWeight: '900', margin: 0 },
  subText: { fontSize: '10px', color: '#444', marginTop: '5px' },

  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '25px' },
  panel: { background: '#080808', border: '1px solid #111', padding: '25px', borderRadius: '24px' },
  panelHeader: { display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12px', fontWeight: 'bold', marginBottom: '25px', letterSpacing: '1px' },
  
  controlRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' },
  input: { background: '#000', border: '1px solid #222', color: '#39ff14', padding: '8px', borderRadius: '8px', width: '80px', textAlign: 'center', fontWeight: 'bold' },
  
  toggleRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  toggleOn: { background: '#39ff14', color: '#000', border: 'none', padding: '8px 15px', borderRadius: '8px', fontSize: '10px', fontWeight: 'bold' },
  toggleOff: { background: '#111', color: '#444', border: 'none', padding: '8px 15px', borderRadius: '8px', fontSize: '10px', fontWeight: 'bold' },

  sectorList: { display: 'flex', flexWrap: 'wrap', gap: '10px' },
  sectorChip: { background: 'rgba(57,255,20,0.05)', border: '1px solid #39ff14', color: '#39ff14', padding: '5px 12px', borderRadius: '20px', fontSize: '10px' },
  addSectorBtn: { background: '#111', border: 'none', color: '#fff', padding: '5px 12px', borderRadius: '20px', fontSize: '10px', cursor: 'pointer' },

  footer: { marginTop: '50px', textAlign: 'center' },
  saveBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '20px 40px', borderRadius: '20px', fontWeight: '900', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '15px', margin: '0 auto', cursor: 'pointer', boxShadow: '0 0 30px rgba(57,255,20,0.2)' },
  warning: { fontSize: '8px', color: '#222', marginTop: '15px' }
};

export default MasterOverride;