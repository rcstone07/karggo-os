import React, { useState } from 'react';
import { 
  ShieldCheck, ShieldAlert, User, Building2, 
  CheckCircle, Zap, X, Maximize2, RotateCw, 
  Download, FileText, AlertCircle, Send, Smartphone, RefreshCcw
} from 'lucide-react';

/**
 * 🛰️ ADMIN_VERIFICATION_QUEUE_v1.4 [COMMUNICATION_INTEGRATED]
 * Location: /src/engines/
 * Purpose: Centralized command for clearing Solo Drivers, Helpers, and Moving Cos.
 * Features: Integrated Signal Generator for instant document correction requests.
 */
const AdminVerificationQueue = () => {
  const [filter, setFilter] = useState('ALL');
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFlagging, setIsFlagging] = useState(false);
  const [activeDocTab, setActiveDocTab] = useState('GOVERNMENT_ID');
  const [selectedIssue, setSelectedIssue] = useState('');
  
  const [pendingUnits, setPendingUnits] = useState([
    { id: 'T-901', name: "John Wick", type: "SOLO_DRIVER", region: "805_THOUSAND_OAKS", docs: 4 },
    { id: 'T-902', name: "Precision Moving Co", type: "MOVING_COMPANY", region: "805_VENTURA", docs: 5 },
    { id: 'T-903', name: "Sarah Connor", type: "HELPER", region: "805_CAMARILLO", docs: 4 },
  ]);

  const issueTemplates = [
    { id: 'BLURRY', label: 'IMAGE_BLURRY', msg: 'The uploaded image is too blurry for AI verification. Please re-scan in high light.' },
    { id: 'EXPIRED', label: 'DOC_EXPIRED', msg: 'This document appears to be expired. Please upload a current version.' },
    { id: 'MISMATCH', label: 'DATA_MISMATCH', msg: 'The name on this document does not match your profile identity.' },
    { id: 'CROP', label: 'INCOMPLETE_FRAME', msg: 'Parts of the document are cut off. Please ensure all four corners are visible.' }
  ];

  const handleInspect = (unit) => {
    setSelectedUnit(unit);
    setActiveDocTab('GOVERNMENT_ID');
    setIsFlagging(false);
    setSelectedIssue('');
    setIsModalOpen(true);
  };

  const handleApprove = (id) => {
    setPendingUnits(pendingUnits.filter(u => u.id !== id));
    setIsModalOpen(false);
  };

  const handleTransmitSignal = () => {
    // Logic: In production, trigger Twilio/Firebase notification here
    console.log(`SIGNAL_SENT: ${selectedIssue} to ${selectedUnit.id}`);
    setIsModalOpen(false);
    setIsFlagging(false);
  };

  const styles = {
    container: { background: '#000', minHeight: '100vh', color: '#fff', fontFamily: 'monospace', padding: '40px' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px', borderBottom: '1px solid #111', paddingBottom: '30px' },
    titleGroup: { display: 'flex', alignItems: 'center', gap: '20px' },
    title: { fontSize: '22px', fontWeight: '900', letterSpacing: '3px', margin: 0 },
    filterBar: { display: 'flex', gap: '10px' },
    filterBtn: { background: '#080808', border: '1px solid #111', color: '#444', padding: '8px 15px', borderRadius: '8px', fontSize: '10px', cursor: 'pointer' },
    filterBtnActive: { background: '#111', border: '1px solid #39ff14', color: '#39ff14', padding: '8px 15px', borderRadius: '8px', fontSize: '10px' },
    queueWrapper: { background: '#080808', borderRadius: '24px', border: '1px solid #111', overflow: 'hidden' },
    queueHeader: { display: 'flex', padding: '20px 30px', background: '#000', borderBottom: '1px solid #111', color: '#444', fontSize: '10px' },
    col: { flex: 1, display: 'flex', alignItems: 'center', gap: '10px' },
    colRight: { flex: 1, display: 'flex', justifyContent: 'flex-end', gap: '15px' },
    unitRow: { display: 'flex', padding: '25px 30px', borderBottom: '1px solid #111', alignItems: 'center' },
    typeBadge: (type) => ({ background: '#000', color: type === 'MOVING_COMPANY' ? '#39ff14' : '#888', padding: '5px 10px', borderRadius: '5px', fontSize: '9px', border: '1px solid #111', display: 'flex', alignItems: 'center', gap: '8px' }),
    inspectBtn: { background: 'transparent', border: '1px solid #222', color: '#fff', padding: '8px 15px', borderRadius: '8px', fontSize: '9px', cursor: 'pointer' },
    approveBtn: { background: 'rgba(57,255,20,0.1)', border: '1px solid #39ff14', color: '#39ff14', padding: '8px', borderRadius: '8px', cursor: 'pointer' },
    
    // MODAL STYLES
    overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
    modal: { width: '85vw', height: '80vh', background: '#080808', border: '1px solid #111', borderRadius: '30px', display: 'flex', flexDirection: 'column', overflow: 'hidden' },
    modalBody: { flex: 1, display: 'flex', overflow: 'hidden' },
    sidebar: { width: '220px', borderRight: '1px solid #111', padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' },
    tabActive: { background: '#111', border: '1px solid #39ff14', color: '#39ff14', padding: '15px', borderRadius: '12px', textAlign: 'left', fontSize: '10px' },
    tabInactive: { background: '#000', border: '1px solid #222', color: '#444', padding: '15px', borderRadius: '12px', textAlign: 'left', fontSize: '10px', cursor: 'pointer' },
    
    // FLAG ENGINE STYLES
    flagGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', width: '100%', maxWidth: '500px' },
    issueBtn: { background: '#000', border: '1px solid #222', color: '#444', padding: '15px', borderRadius: '12px', fontSize: '10px', textAlign: 'left', cursor: 'pointer' },
    issueBtnActive: { background: '#111', border: '1px solid #ff3131', color: '#ff3131', padding: '15px', borderRadius: '12px', fontSize: '10px', textAlign: 'left' },
    smsPreview: { background: '#000', border: '1px solid #111', padding: '20px', borderRadius: '15px', marginTop: '30px', width: '100%', maxWidth: '500px' },
    
    modalFooter: { padding: '25px 40px', borderTop: '1px solid #111', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    transmitBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '15px 30px', borderRadius: '12px', fontWeight: '900', fontSize: '11px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.titleGroup}><Zap size={24} color="#39ff14" /><h1 style={styles.title}>UNIT_CLEARANCE_CONTROL</h1></div>
        <div style={styles.filterBar}>
          {['ALL', 'SOLO_DRIVER', 'MOVING_COMPANY', 'HELPER'].map(t => (
            <button key={t} onClick={() => setFilter(t)} style={filter === t ? styles.filterBtnActive : styles.filterBtn}>{t.replace('_', ' ')}</button>
          ))}
        </div>
      </header>

      <div style={styles.queueWrapper}>
        <div style={styles.queueHeader}>
          <div style={styles.col}>UNIT_IDENTIFIER</div>
          <div style={styles.col}>ASSET_CLASS</div>
          <div style={styles.col}>OPERATIONAL_REGION</div>
          <div style={styles.col}>DOCS</div>
          <div style={styles.colRight}>COMMAND</div>
        </div>

        {pendingUnits.filter(u => filter === 'ALL' || u.type === filter).map(unit => (
          <div key={unit.id} style={styles.unitRow}>
            <div style={styles.col}><div><div style={{fontSize: '14px', fontWeight: 'bold'}}>{unit.name}</div><div style={{fontSize: '9px', color: '#444'}}>{unit.id}</div></div></div>
            <div style={styles.col}><div style={styles.typeBadge(unit.type)}>{unit.type}</div></div>
            <div style={styles.col}><span style={{fontSize: '11px', color: '#666'}}>{unit.region}</span></div>
            <div style={styles.col}><div style={{fontSize: '11px'}}><CheckCircle size={12} color="#39ff14" /> {unit.docs}/{unit.type === 'MOVING_COMPANY' ? 5 : 4}</div></div>
            <div style={styles.colRight}>
              <button style={styles.inspectBtn} onClick={() => handleInspect(unit)}>INSPECT_FILES</button>
              <button style={styles.approveBtn} onClick={() => handleApprove(unit.id)}><ShieldCheck size={16} /></button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && selectedUnit && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <div>
                <h2 style={{margin: 0, fontSize: '18px', letterSpacing: '2px'}}>{isFlagging ? 'SIGNAL_GENERATOR' : selectedUnit.name}</h2>
                <span style={{fontSize: '10px', color: '#444'}}>{selectedUnit.id} // {isFlagging ? 'CORRECTION_MODE' : 'IDENTITY_VERIFICATION'}</span>
              </div>
              <button onClick={() => setIsModalOpen(false)} style={{background: 'transparent', border: 'none', color: '#444', cursor: 'pointer'}}><X size={20} /></button>
            </div>

            <div style={styles.modalBody}>
              {isFlagging ? (
                <div style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px'}}>
                  <div style={styles.flagGrid}>
                    {issueTemplates.map(item => (
                      <button key={item.id} onClick={() => setSelectedIssue(item.msg)} style={selectedIssue === item.msg ? styles.issueBtnActive : styles.issueBtn}>{item.label}</button>
                    ))}
                  </div>
                  <div style={styles.smsPreview}>
                    <div style={{display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', borderBottom: '1px solid #111', paddingBottom: '10px'}}>
                      <Smartphone size={14} color="#39ff14" /><span style={{fontSize: '9px', color: '#39ff14'}}>OUTGOING_SMS_PREVIEW</span>
                    </div>
                    <p style={{fontSize: '11px', color: '#888', margin: 0}}>{selectedIssue || "Select a failure reason above..."}</p>
                  </div>
                </div>
              ) : (
                <>
                  <div style={styles.sidebar}>
                    {['GOVERNMENT_ID', 'DRIVER_LICENSE', 'INSURANCE_COI', 'BACKGROUND_AUTH'].map(doc => (
                      <button key={doc} onClick={() => setActiveDocTab(doc)} style={activeDocTab === doc ? styles.tabActive : styles.tabInactive}>{doc}</button>
                    ))}
                  </div>
                  <div style={{flex: 1, background: '#000', display: 'flex', flexDirection: 'column'}}>
                    <div style={{padding: '15px 30px', display: 'flex', justifyContent: 'space-between', background: '#050505', borderBottom: '1px solid #111'}}>
                      <span style={{fontSize: '9px', color: '#222'}}>{activeDocTab}.IMG_ENCRYPTED</span>
                      <div style={{display: 'flex', gap: '15px'}}><RotateCw size={14} color="#333" /><Maximize2 size={14} color="#333" /></div>
                    </div>
                    <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><FileText size={64} color="#111" /></div>
                  </div>
                </>
              )}
            </div>

            <div style={styles.modalFooter}>
              <div style={{display: 'flex', alignItems: 'center', gap: '12px', fontSize: '10px', color: '#444'}}>
                <AlertCircle size={16} color={isFlagging ? "#ff3131" : "#39ff14"} />
                <span>{isFlagging ? "AUTO_UNLOCKING_DOC_SLOT_UPON_SEND" : "AI_CONFIDENCE: 98.4% // NO_ALTERATIONS"}</span>
              </div>
              <div style={{display: 'flex', gap: '15px'}}>
                {isFlagging ? (
                  <>
                    <button style={{background: 'transparent', border: 'none', color: '#444', fontSize: '11px', cursor: 'pointer'}} onClick={() => setIsFlagging(false)}>CANCEL</button>
                    <button style={styles.transmitBtn} onClick={handleTransmitSignal} disabled={!selectedIssue}>DISPATCH_SIGNAL <Send size={16} /></button>
                  </>
                ) : (
                  <>
                    <button style={{background: 'transparent', border: '1px solid #ff3131', color: '#ff3131', padding: '15px 30px', borderRadius: '12px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer'}} onClick={() => setIsFlagging(true)}>FLAG_REVISION</button>
                    <button style={{background: '#39ff14', color: '#000', border: 'none', padding: '15px 30px', borderRadius: '12px', fontWeight: '900', fontSize: '11px', cursor: 'pointer'}} onClick={() => handleApprove(selectedUnit.id)}>AUTHORIZE_UNIT</button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminVerificationQueue;