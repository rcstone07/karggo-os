import React, { useState } from 'react';
import { 
  Palette, 
  Type, 
  Image as ImageIcon, 
  Save, 
  RefreshCw, 
  Zap,
  Layout
} from 'lucide-react';
import { KarggoTheme } from '../theme/DesignSystem';

/**
 * 🎨 GLOBAL_STYLE_OVERRIDER_v1.0
 * Purpose: Founder's visual control panel. Live-edit the Karggo Brand.
 */
const GlobalStyleOverrider = () => {
  const [currentTheme, setCurrentTheme] = useState(KarggoTheme);
  const [hasChanges, setHasChanges] = useState(false);

  const updateColor = (key, value) => {
    setCurrentTheme({
      ...currentTheme,
      colors: { ...currentTheme.colors, [key]: value }
    });
    setHasChanges(true);
  };

  const updateAsset = (key, value) => {
    setCurrentTheme({
      ...currentTheme,
      assets: { ...currentTheme.assets, [key]: value }
    });
    setHasChanges(true);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.titleGroup}>
          <Palette color={currentTheme.colors.primary} size={24} />
          <h1 style={styles.title}>GLOBAL_BRAND_OVERRIDE</h1>
        </div>
        {hasChanges && <div style={styles.liveTag}>PENDING_DEPLOYMENT</div>}
      </header>

      <div style={styles.mainGrid}>
        {/* --- LEFT: CONTROLS --- */}
        <div style={styles.controls}>
          {/* COLOR SECTION */}
          <section style={styles.section}>
            <h3 style={styles.sectionTitle}><Zap size={14} /> CORE_COLORS</h3>
            <div style={styles.inputGroup}>
              <label style={styles.label}>PRIMARY_ACTION (Neon)</label>
              <div style={styles.colorRow}>
                <input 
                  type="color" 
                  value={currentTheme.colors.primary} 
                  onChange={(e) => updateColor('primary', e.target.value)}
                  style={styles.colorPicker}
                />
                <input style={styles.textInput} value={currentTheme.colors.primary} readOnly />
              </div>
            </div>
          </section>

          {/* ASSET SECTION */}
          <section style={styles.section}>
            <h3 style={styles.sectionTitle}><ImageIcon size={14} /> MEDIA_ASSETS</h3>
            <div style={styles.inputGroup}>
              <label style={styles.label}>HERO_TRUCK_IMAGE_URL</label>
              <input 
                style={styles.textInputFull} 
                value={currentTheme.assets.heroImage}
                onChange={(e) => updateAsset('heroImage', e.target.value)}
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>MASTER_LOGO_URL</label>
              <input 
                style={styles.textInputFull} 
                value={currentTheme.assets.logo}
                onChange={(e) => updateAsset('logo', e.target.value)}
              />
            </div>
          </section>

          <button 
            style={hasChanges ? styles.saveBtnActive : styles.saveBtn}
            disabled={!hasChanges}
          >
            <Save size={18} /> DEPLOY_NEW_BRAND_DNA
          </button>
        </div>

        {/* --- RIGHT: LIVE MINI-PREVIEW --- */}
        <div style={styles.previewPane}>
          <h3 style={styles.sectionTitle}><Layout size={14} /> LIVE_PREVIEW</h3>
          <div style={{...styles.previewApp, backgroundColor: currentTheme.colors.background}}>
            <div style={{...styles.previewNav, borderBottom: `1px solid ${currentTheme.colors.border}`}}>
               <span style={{color: currentTheme.colors.primary, fontWeight: 'bold'}}>KARGGO</span>
            </div>
            <div style={styles.previewHero}>
              <img src={currentTheme.assets.heroImage} style={styles.miniImg} alt="Preview" />
              <h4 style={{fontSize: '14px', margin: '10px 0'}}>Move Everything.</h4>
              <button style={{
                backgroundColor: currentTheme.colors.primary,
                color: '#000',
                padding: '10px',
                borderRadius: '8px',
                border: 'none',
                width: '100%',
                fontWeight: 'bold',
                fontSize: '10px'
              }}>
                START_MISSION
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', color: '#fff', padding: '40px', fontFamily: 'monospace', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' },
  titleGroup: { display: 'flex', alignItems: 'center', gap: '15px' },
  title: { fontSize: '18px', fontWeight: '900', letterSpacing: '3px' },
  liveTag: { color: '#000', background: '#39ff14', padding: '5px 12px', borderRadius: '5px', fontSize: '10px', fontWeight: 'bold' },

  mainGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' },
  controls: { background: '#050505', padding: '30px', borderRadius: '24px', border: '1px solid #111' },
  section: { marginBottom: '30px' },
  sectionTitle: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '10px', color: '#444', marginBottom: '20px', letterSpacing: '2px' },
  
  inputGroup: { marginBottom: '20px' },
  label: { fontSize: '9px', color: '#888', display: 'block', marginBottom: '8px' },
  colorRow: { display: 'flex', gap: '10px' },
  colorPicker: { width: '40px', height: '40px', border: 'none', background: 'transparent', cursor: 'pointer' },
  textInput: { background: '#000', border: '1px solid #111', color: '#fff', padding: '10px', borderRadius: '8px', flex: 1, fontSize: '12px' },
  textInputFull: { width: '100%', background: '#000', border: '1px solid #111', color: '#fff', padding: '12px', borderRadius: '8px', fontSize: '10px' },

  saveBtn: { width: '100%', padding: '20px', background: '#111', color: '#444', border: 'none', borderRadius: '15px', fontWeight: 'bold', cursor: 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' },
  saveBtnActive: { width: '100%', padding: '20px', background: '#39ff14', color: '#000', border: 'none', borderRadius: '15px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', boxShadow: '0 0 20px rgba(57, 255, 20, 0.4)' },

  previewPane: { background: '#080808', padding: '30px', borderRadius: '24px', border: '1px solid #111', display: 'flex', flexDirection: 'column' },
  previewApp: { flex: 1, borderRadius: '20px', overflow: 'hidden', padding: '20px', border: '4px solid #111' },
  previewNav: { paddingBottom: '15px', marginBottom: '20px' },
  previewHero: { textAlign: 'center' },
  miniImg: { width: '100%', height: '120px', borderRadius: '12px', objectFit: 'cover', background: '#111' }
};

export default GlobalStyleOverrider;