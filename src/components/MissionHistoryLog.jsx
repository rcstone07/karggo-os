import React from 'react';
import { MapPin, Clock, ChevronLeft, Download, ShieldCheck, Smartphone, CheckCircle2 } from 'lucide-react';

const MissionHistoryLog = ({ missionId, onBack }) => {
  const auditData = {
    id: missionId || 'K-90515',
    item: 'PELOTON BIKE+',
    gps: '34.1706° N, 118.8375° W',
    completedAt: '2026-03-04 14:22:10 PST',
    team: [{ role: 'DRIVER', name: 'Titan_Wick' }, { role: 'HELPER', name: 'Sarah_C' }]
  };

  const styles = {
    container: { background: '#000', padding: '40px', color: '#fff', fontFamily: 'monospace', height: '100%' },
    backBtn: { background: 'transparent', border: 'none', color: '#444', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '30px' },
    logGrid: { display: 'grid', gridTemplateColumns: '1fr 350px', gap: '40px' },
    label: { fontSize: '8px', color: '#444', letterSpacing: '2px', display: 'block', marginBottom: '5px' },
    value: { fontSize: '12px', color: '#fff', fontWeight: 'bold' }
  };

  return (
    <div style={styles.container}>
      <button style={styles.backBtn} onClick={onBack}><ChevronLeft size={16} /> RETURN_TO_DASHBOARD</button>
      <div style={styles.logGrid}>
        <div>
          <h1 style={{fontSize: '24px', letterSpacing: '4px'}}>ARCHIVE_{auditData.id}</h1>
          <div style={{color: '#39ff14', fontSize: '10px'}}><ShieldCheck size={12} /> PROTOCOL_805-B_VERIFIED</div>
        </div>
        <div style={{background: '#080808', padding: '25px', borderRadius: '20px'}}>
            <span style={styles.label}>ITEM_IDENTIFIED</span>
            <div style={styles.value}>{auditData.item}</div>
        </div>
      </div>
    </div>
  );
};

export default MissionHistoryLog;