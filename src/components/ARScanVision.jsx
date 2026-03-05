import React, { useState, useEffect } from 'react';
import { Maximize, Box, RefreshCw, CheckCircle, Zap } from 'lucide-react';

const ARScanVision = ({ onScanComplete }) => {
  const [scanning, setScanning] = useState(true);
  const [detectedItem, setDetectedItem] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (scanning) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setScanning(false);
            setDetectedItem({
              name: 'XL_SECTIONAL_SOFA',
              dimensions: '94" x 38" x 34"',
              weightEst: '210 lbs',
              class: 'HEAVY_DUTY'
            });
            return 100;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [scanning]);

  return (
    <div style={styles.arContainer}>
      {/* --- CAMERA VIEWFINDER OVERLAY --- */}
      <div style={styles.viewfinder}>
        <div style={styles.cornerTL} />
        <div style={styles.cornerTR} />
        <div style={styles.cornerBL} />
        <div style={styles.cornerBR} />
        
        {scanning ? (
          <div style={styles.scanLine} />
        ) : (
          <div style={styles.boundingLink}>
             <Box size={40} color="#39ff14" />
          </div>
        )}
      </div>

      {/* --- DATA OVERLAY --- */}
      <div style={styles.dataPanel}>
        <header style={styles.panelHeader}>
          <Zap size={16} color="#39ff14" />
          <span>KARGGO_VISION_v4.2</span>
        </header>

        {scanning ? (
          <div style={styles.scanningText}>
            <p>ANALYZING_GEOMETRY...</p>
            <div style={styles.miniProgress}><div style={{...styles.miniFill, width: `${progress}%`}} /></div>
          </div>
        ) : (
          <div style={styles.resultCard}>
            <div style={styles.resultRow}>
              <span style={styles.resLabel}>OBJECT_ID:</span>
              <span style={styles.resVal}>{detectedItem.name}</span>
            </div>
            <div style={styles.resultRow}>
              <span style={styles.resLabel}>DIMENSIONS:</span>
              <span style={styles.resVal}>{detectedItem.dimensions}</span>
            </div>
            <div style={styles.resultRow}>
              <span style={styles.resLabel}>TITAN_REQ:</span>
              <span style={{...styles.resVal, color: '#39ff14'}}>2_PERSON_TEAM (HEAVY)</span>
            </div>

            <button style={styles.confirmBtn} onClick={() => onScanComplete(detectedItem)}>
              <CheckCircle size={18} /> LOCK_GUARANTEED_PRICE
            </button>
            <button style={styles.retryBtn} onClick={() => {setScanning(true); setProgress(0);}}>
              <RefreshCw size={14} /> RE_SCAN
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  arContainer: { position: 'relative', height: '100%', width: '100%', background: '#000', overflow: 'hidden' },
  viewfinder: { position: 'absolute', top: '10%', left: '10%', right: '10%', bottom: '40%', border: '1px solid rgba(57, 255, 20, 0.2)', borderRadius: '20px' },
  cornerTL: { position: 'absolute', top: '-2px', left: '-2px', width: '30px', height: '30px', borderTop: '4px solid #39ff14', borderLeft: '4px solid #39ff14', borderRadius: '4px' },
  cornerTR: { position: 'absolute', top: '-2px', right: '-2px', width: '30px', height: '30px', borderTop: '4px solid #39ff14', borderRight: '4px solid #39ff14', borderRadius: '4px' },
  cornerBL: { position: 'absolute', bottom: '-2px', left: '-2px', width: '30px', height: '30px', borderBottom: '4px solid #39ff14', borderLeft: '4px solid #39ff14', borderRadius: '4px' },
  cornerBR: { position: 'absolute', bottom: '-2px', right: '-2px', width: '30px', height: '30px', borderBottom: '4px solid #39ff14', borderRight: '4px solid #39ff14', borderRadius: '4px' },
  scanLine: { width: '100%', height: '2px', background: 'linear-gradient(to right, transparent, #39ff14, transparent)', position: 'absolute', top: '0', animation: 'scanMove 2s infinite ease-in-out' },
  boundingLink: { position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' },
  
  dataPanel: { position: 'absolute', bottom: '0', left: '0', right: '0', background: '#050505', borderTop: '1px solid #111', padding: '30px', borderTopLeftRadius: '30px', borderTopRightRadius: '30px' },
  panelHeader: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10px', color: '#444', marginBottom: '20px', letterSpacing: '2px' },
  scanningText: { textAlign: 'center' },
  miniProgress: { height: '2px', background: '#111', width: '100%', marginTop: '10px' },
  miniFill: { height: '100%', background: '#39ff14' },
  
  resultCard: { display: 'flex', flexDirection: 'column', gap: '12px' },
  resultRow: { display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #111', paddingBottom: '8px' },
  resLabel: { fontSize: '10px', color: '#444' },
  resVal: { fontSize: '12px', fontWeight: 'bold' },
  confirmBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '18px', borderRadius: '12px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginTop: '10px', cursor: 'pointer' },
  retryBtn: { background: 'transparent', color: '#444', border: 'none', fontSize: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }
};

export default ARScanVision;