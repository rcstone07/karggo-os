import React, { useState } from 'react';
import { 
  Zap, 
  Settings, 
  DollarSign, 
  Clock, 
  Save, 
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import { KarggoTheme as theme } from '../theme/DesignSystem';

/**
 * 🛰️ ADMIN_VELOCITY_CONTROLLER_v1.0
 * Purpose: Control the global pricing and logic for Speed Boost & Blitz modes.
 */
const VelocitySettings = () => {
  const [config, setConfig] = useState({
    boostPrice: 45, // Extra cost for 3rd Titan
    blitzPrice: 90, // Extra cost for 4th Titan
    boostTimeReduction: 30, // 30% faster
    blitzTimeReduction: 50, // 50% faster
    heavyItemThreshold: 70, // Points required to force 3-man crew
    extremeItemThreshold: 110 // Points required to force 4-man crew
  });

  const handleUpdate = (key, value) => {
    setConfig({ ...config, [key]: parseInt(value) });
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <Settings size={20} color="#39ff14" />
        <h2 style={styles.title}>VELOCITY_ENGINE_CONFIG</h2>
      </header>

      <div style={styles.controlGrid}>
        {/* --- PRICING CONTROLS --- */}
        <div style={styles.card}>
          <div style={styles.cardLabel}><DollarSign size={14} /> UPSELL_PRICING</div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>BOOST_PREMIUM ($)</label>
            <input 
              type="number" 
              value={config.boostPrice} 
              onChange={(e) => handleUpdate('boostPrice', e.target.value)}
              style={styles.input}
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>BLITZ_PREMIUM ($)</label>
            <input 
              type="number" 
              value={config.blitzPrice} 
              onChange={(e) => handleUpdate('blitzPrice', e.target.value)}
              style={styles.input}
            />
          </div>
        </div>

        {/* --- EFFICIENCY CONTROLS --- */}
        <div style={styles.card}>
          <div style={styles.cardLabel}><Clock size={14} /> TIME_REDUCTION (%)</div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>BOOST_EFFICIENCY (%)</label>
            <input 
              type="number" 
              value={config.boostTimeReduction} 
              onChange={(e) => handleUpdate('boostTimeReduction', e.target.value)}
              style={styles.input}
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>BLITZ_EFFICIENCY (%)</label>
            <input 
              type="number" 
              value={config.blitzTimeReduction} 
              onChange={(e) => handleUpdate('blitzTimeReduction', e.target.value)}
              style={styles.input}
            />
          </div>
        </div>
      </div>

      {/* --- LIVE PREVIEW --- */}
      <div style={styles.previewCard}>
        <div style={styles.previewHeader}>
          <TrendingUp size={16} color="#39ff14" />
          <span>REALTIME_LOGIC_PREVIEW</span>
        </div>
        <div style={styles.previewGrid}>
          <div style={styles.pItem}>
            <span style={styles.pLabel}>3-MAN MISSION</span>
            <span style={styles.pValue}>+${config.boostPrice} // -{config.boostTimeReduction}% TIME</span>
          </div>
          <div style={styles.pItem}>
            <span style={styles.pLabel}>4-MAN MISSION</span>
            <span style={styles.pValue}>+${config.blitzPrice} // -{config.blitzTimeReduction}% TIME</span>
          </div>
        </div>
      </div>

      <button style={styles.saveBtn}>
        UPDATE_VELOCITY_ENGINE <Save size={18} />
      </button>
    </div>
  );
};

const styles = {
  container: { background: '#000', padding: '40px', minHeight: '100vh', color: '#fff', fontFamily: 'monospace' },
  header: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '40px', borderBottom: '1px solid #111', paddingBottom: '20px' },
  title: { fontSize: '18px', fontWeight: '900', letterSpacing: '2px' },
  
  controlGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' },
  card: { background: '#080808', border: '1px solid #111', padding: '25px', borderRadius: '20px' },
  cardLabel: { fontSize: '10px', color: '#39ff14', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 'bold' },
  
  inputGroup: { marginBottom: '20px' },
  label: { display: 'block', fontSize: '9px', color: '#444', marginBottom: '8px' },
  input: { background: '#000', border: '1px solid #222', color: '#39ff14', padding: '12px', borderRadius: '10px', width: '100%', fontSize: '14px', outline: 'none' },

  previewCard: { background: '#080808', border: '1px dashed #333', padding: '25px', borderRadius: '20px', marginBottom: '30px' },
  previewHeader: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '10px', marginBottom: '20px' },
  previewGrid: { display: 'flex', gap: '40px' },
  pItem: { display: 'flex', flexDirection: 'column', gap: '5px' },
  pLabel: { fontSize: '9px', color: '#444' },
  pValue: { fontSize: '12px', fontWeight: 'bold' },

  saveBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '20px 40px', borderRadius: '15px', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', float: 'right' }
};

export default VelocitySettings;