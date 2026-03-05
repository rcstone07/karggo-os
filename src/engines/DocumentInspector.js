import React, { useState } from 'react';
import { 
  X, Check, AlertCircle, Maximize2, 
  RotateCw, ShieldCheck, Download, ExternalLink 
} from 'lucide-react';

/**
 * 🛰️ DOCUMENT_INSPECTOR_v1.0
 * Purpose: Deep-dive inspection of Titan credentials.
 * Logic: Handles zoomed-in views of Licenses, Insurance, and IDs.
 */
const DocumentInspector = ({ unit, isOpen, onClose, onApprove, onFlag }) => {
  const [activeDoc, setActiveDoc] = useState('GOVERNMENT_ID');

  if (!isOpen) return null;

  const mockDocs = [
    { id: 'GOVERNMENT_ID', label: 'ID_FRONT', url: 'https://via.placeholder.com/600x400?text=TITAN_ID_FRONT' },
    { id: 'DRIVER_LICENSE', label: 'DL_BACK', url: 'https://via.placeholder.com/600x400?text=DRIVER_LICENSE_BACK' },
    { id: 'INSURANCE', label: 'LIABILITY_COI', url: 'https://via.placeholder.com/600x800?text=INSURANCE_CERTIFICATE' },
  ];

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        {/* --- MODAL HEADER --- */}
        <div style={styles.modalHeader}>
          <div style={styles.unitMeta}>
            <h2 style={styles.unitName}>{unit.name}</h2>
            <span style={styles.unitId}>{unit.id} // {unit.type}</span>
          </div>
          <button onClick={onClose} style={styles.closeBtn}><X size={20} /></button>
        </div>

        <div style={styles.mainLayout}>
          {/* --- DOC SELECTOR SIDEBAR --- */}
          <div style={styles.sidebar}>
            {mockDocs.map(doc => (
              <button 
                key={doc.id} 
                onClick={() => setActiveDoc(doc.id)}
                style={activeDoc === doc.id ? styles.docTabActive : styles.docTab}
              >
                {doc.label}
              </button>
            ))}
          </div>

          {/* --- VIEWER ENGINE --- */}
          <div style={styles.viewer}>
            <div style={styles.viewerControls}>
              <span style={styles.zoomLabel}>{activeDoc}.IMG</span>
              <div style={styles.controlGroup}>
                <button style={styles.iconBtn}><RotateCw size={14} /></button>
                <button style={styles.iconBtn}><Maximize2 size={14} /></button>
                <button style={styles.iconBtn}><Download size={14} /></button>
              </div>
            </div>
            <div style={styles.imageStage}>
               <img 
                 src={mockDocs.find(d => d.id === activeDoc).url} 
                 alt="Titan Document" 
                 style={styles.docImg}
               />
            </div>
          </div>
        </div>

        {/* --- FINAL DECISION HUD --- */}
        <div style={styles.decisionHud}>
          <div style={styles.intelNote}>
            <AlertCircle size={16} color="#444" />
            <span>AI_ASSESSMENT: 98%_MATCH_IDENTIFIED</span>
          </div>
          <div style={styles.actionRow}>
            <button style={styles.flagBtn} onClick={() => onFlag(unit.id)}>
              FLAG_FOR_REVISION <ShieldCheck size={16} />
            </button>
            <button style={styles.approveBtn} onClick={() => onApprove(unit.id)}>
              AUTHORIZE_TITAN <Check size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(10px)' },
  modal: { width: '90vw', height: '85vh', background: '#080808', border: '1px solid #111', borderRadius: '30px', display: 'flex', flexDirection: 'column', overflow: 'hidden' },
  modalHeader: { padding: '25px 40px', borderBottom: '1px solid #111', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  unitName: { margin: 0, fontSize: '18px', fontWeight: '900', letterSpacing: '2px' },
  unitId: { fontSize: '10px', color: '#444' },
  closeBtn: { background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer' },

  mainLayout: { flex: 1, display: 'flex', overflow: 'hidden' },
  sidebar: { width: '220px', borderRight: '1px solid #111', padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' },
  docTab: { background: '#000', border: '1px solid #222', color: '#444', padding: '15px', borderRadius: '12px', textAlign: 'left', fontSize: '10px', fontWeight: 'bold', cursor: 'pointer' },
  docTabActive: { background: '#111', border: '1px solid #39ff14', color: '#39ff14', padding: '15px', borderRadius: '12px', textAlign: 'left', fontSize: '10px', fontWeight: 'bold' },

  viewer: { flex: 1, display: 'flex', flexDirection: 'column', background: '#000' },
  viewerControls: { padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#050505' },
  zoomLabel: { fontSize: '9px', color: '#333' },
  controlGroup: { display: 'flex', gap: '15px' },
  iconBtn: { background: 'transparent', border: 'none', color: '#444', cursor: 'pointer' },
  
  imageStage: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px' },
  docImg: { maxWidth: '100%', maxHeight: '100%', borderRadius: '10px', boxShadow: '0 0 40px rgba(0,0,0,0.5)' },

  decisionHud: { padding: '30px 40px', borderTop: '1px solid #111', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  intelNote: { display: 'flex', alignItems: 'center', gap: '12px', fontSize: '10px', color: '#444' },
  actionRow: { display: 'flex', gap: '20px' },
  flagBtn: { background: '#111', color: '#ff3131', border: '1px solid #ff3131', padding: '15px 30px', borderRadius: '15px', fontSize: '11px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' },
  approveBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '15px 30px', borderRadius: '15px', fontSize: '11px', fontWeight: '900', display: 'flex', alignItems: 'center', gap: '10px' }
};

export default DocumentInspector;