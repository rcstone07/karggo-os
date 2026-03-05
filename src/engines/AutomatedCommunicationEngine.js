import React, { useState } from 'react';
import { 
  MessageSquare, Send, AlertTriangle, 
  CheckCircle2, Bell, Smartphone, 
  RefreshCcw, ShieldAlert
} from 'lucide-react';

/**
 * 🛰️ AUTOMATED_COMMUNICATION_ENGINE_v1.0
 * Purpose: Instant feedback loop for Titan onboarding corrections.
 */
const AutomatedCommunicationEngine = ({ unit, docType, onComplete }) => {
  const [selectedIssue, setSelectedIssue] = useState('');
  const [isSending, setIsSending] = useState(false);

  const issueTemplates = [
    { id: 'BLURRY', label: 'IMAGE_BLURRY', msg: 'The uploaded image is too blurry for AI verification. Please re-scan in high light.' },
    { id: 'EXPIRED', label: 'DOC_EXPIRED', msg: 'This document appears to be expired. Please upload a current version.' },
    { id: 'MISMATCH', label: 'DATA_MISMATCH', msg: 'The name on this document does not match your profile identity.' },
    { id: 'CROP', label: 'INCOMPLETE_FRAME', msg: 'Parts of the document are cut off. Please ensure all four corners are visible.' }
  ];

  const handleSendSignal = () => {
    setIsSending(true);
    // Simulate API Call to Twilio/Firebase
    setTimeout(() => {
      setIsSending(false);
      onComplete();
    }, 1500);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <ShieldAlert size={20} color="#ff3131" />
        <h3 style={styles.title}>CORRECTION_SIGNAL_GENERATOR</h3>
      </div>

      <div style={styles.unitBrief}>
        <span style={styles.label}>TARGET_UNIT:</span>
        <span style={styles.value}>{unit?.name} ({unit?.id})</span>
      </div>

      <div style={styles.issueGrid}>
        {issueTemplates.map((item) => (
          <button 
            key={item.id}
            onClick={() => setSelectedIssue(item.msg)}
            style={selectedIssue === item.msg ? styles.issueBtnActive : styles.issueBtn}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div style={styles.previewBox}>
        <div style={styles.previewHeader}>
          <Smartphone size={14} color="#39ff14" />
          <span>OUTGOING_SMS_PREVIEW</span>
        </div>
        <p style={styles.previewText}>
          {selectedIssue || "Select a failure reason above to generate signal..."}
        </p>
      </div>

      <button 
        disabled={!selectedIssue || isSending}
        onClick={handleSendSignal}
        style={(!selectedIssue || isSending) ? styles.sendBtnDisabled : styles.sendBtn}
      >
        {isSending ? 'TRANSMITTING...' : 'DISPATCH_REVISION_REQUEST'}
        <Send size={16} />
      </button>

      <div style={styles.automationNote}>
        <RefreshCcw size={12} />
        <span>System will auto-unlock the "{docType}" slot for the user.</span>
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#080808', border: '1px solid #111', padding: '30px', borderRadius: '24px', width: '400px' },
  header: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' },
  title: { fontSize: '12px', fontWeight: '900', letterSpacing: '1px', margin: 0 },
  unitBrief: { background: '#000', padding: '12px', borderRadius: '10px', marginBottom: '20px', fontSize: '10px' },
  label: { color: '#444', marginRight: '10px' },
  value: { color: '#fff', fontWeight: 'bold' },
  
  issueGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '20px' },
  issueBtn: { background: '#000', border: '1px solid #222', color: '#444', padding: '12px', borderRadius: '8px', fontSize: '9px', cursor: 'pointer', textAlign: 'left' },
  issueBtnActive: { background: '#111', border: '1px solid #ff3131', color: '#ff3131', padding: '12px', borderRadius: '8px', fontSize: '9px', textAlign: 'left' },

  previewBox: { background: '#000', border: '1px solid #111', padding: '15px', borderRadius: '12px', marginBottom: '25px' },
  previewHeader: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '9px', color: '#39ff14', marginBottom: '10px', borderBottom: '1px solid #111', paddingBottom: '8px' },
  previewText: { fontSize: '11px', color: '#888', margin: 0, lineHeight: '1.5' },

  sendBtn: { width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '18px', borderRadius: '12px', fontWeight: '900', fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', cursor: 'pointer' },
  sendBtnDisabled: { width: '100%', background: '#111', color: '#333', border: 'none', padding: '18px', borderRadius: '12px', fontSize: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' },

  automationNote: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginTop: '20px', fontSize: '9px', color: '#222' }
};

export default AutomatedCommunicationEngine;