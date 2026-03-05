import React, { useState } from 'react';
import { 
  FileSearch, MapPin, Clock, Camera, 
  User, CheckCircle2, ChevronLeft, ExternalLink,
  ShieldCheck, Smartphone, Download
} from 'lucide-react';

/**
 * 🛰️ MISSION_HISTORY_LOG_v1.0 [AUDIT_CORE]
 * Purpose: Complete visual and technical audit of every item moved.
 * Logic: Permanent record of Protocol 805-B compliance.
 */
const MissionHistoryLog = ({ missionId, onBack }) => {
  // Mocking the forensic data for the audit
  const auditData = {
    id: missionId || 'K-90515',
    item: 'PELOTON BIKE+',
    weight: '140 lbs',
    completedAt: '2026-03-04 14:22:10 PST',
    location: '455 Ventura Blvd, Thousand Oaks, CA',
    gps: '34.1706° N, 118.8375° W',
    customerPresent: false, // Triggered 805-B
    team: [
      { role: 'DRIVER', name: 'Titan_Wick', device: 'iPhone 15 Pro' },
      { role: 'HELPER', name: 'Sarah_C', device: 'Galaxy S23' }
    ],
    photos: [
      { type: 'STREET_LEVEL', url: 'https://via.placeholder.com/400x300?text=STREET_VIEW', timestamp: '14:20:05' },
      { type: 'PLACEMENT', url: 'https://via.placeholder.com/400x300?text=DOOR_PLACEMENT', timestamp: '14:21:12' },
      { type: 'CONDITION_SCAN', url: 'https://via.placeholder.com/400x300?text=CLOSE_UP_SCAN', timestamp: '14:21:55' }
    ]
  };

  const styles = {
    container: { background: '#000', padding: '40px', color: '#fff', fontFamily: 'monospace', height: '100%' },
    backBtn: { background: 'transparent', border: 'none', color: '#444', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '30px' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '40px' },
    
    // FORENSIC GRID
    logGrid: { display: 'grid', gridTemplateColumns: '1fr 350px', gap: '40px' },
    
    // PHOTO ARCHIVE
    photoGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' },
    photoCard: { background: '#050505', border: '1px solid #111', borderRadius: '15px', overflow: 'hidden' },
    photoLabel: { padding: '10px', fontSize: '9px', color: '#39ff14', fontWeight: 'bold', background: '#0a0a0a' },
    
    // SIDEBAR STATS
    sidebar: { background: '#080808', border: '1px solid #111', borderRadius: '20px', padding: '25px' },
    dataPoint: { marginBottom: '20px', borderBottom: '1px solid #0a0a0a', paddingBottom: '15px' },
    label: { fontSize: '8px', color: '#444', letterSpacing: '2px', display: 'block', marginBottom: '5px' },
    value: { fontSize: '12px', color: '#fff', fontWeight: 'bold' }
  };

  return (
    <div style={styles.container}>
      <button style={styles.backBtn} onClick={onBack}>
        <ChevronLeft size={16} /> RETURN_TO_DASHBOARD
      </button>

      <div style={styles.header}>
        <div>
          <h1 style={{fontSize: '24px', letterSpacing: '4px', margin: 0}}>ARCHIVE_{auditData.id}</h1>
          <div style={{color: '#39ff14', fontSize: '10px', marginTop: '5px', display: 'flex', alignItems: 'center', gap: '10px'}}>
             <ShieldCheck size={12} /> PROTOCOL_805-B_VERIFIED_COMPLETION
          </div>
        </div>
        <button style={{background: '#111', color: '#fff', border: '1px solid #222', padding: '10px 20px', borderRadius: '8px', fontSize: '10px', cursor: 'pointer'}}>
          <Download size={12} style={{marginRight: '8px'}} /> EXPORT_AUDIT_PDF
        </button>
      </div>

      <div style={styles.logGrid}>
        {/* --- VISUAL EVIDENCE --- */}
        <div>
          <span style={styles.label}>3_POINT_VISUAL_PROOF</span>
          <div style={styles.photoGrid}>
            {auditData.photos.map((photo, i) => (
              <div key={i} style={styles.photoCard}>
                <img src={photo.url} alt="POD" style={{width: '100%', height: '200px', objectFit: 'cover'}} />
                <div style={styles.photoLabel}>
                  {photo.type} // {photo.timestamp}
                </div>
              </div>
            ))}
          </div>

          <div style={{marginTop: '40px', background: '#050505', padding: '30px', borderRadius: '20px', border: '1px solid #111'}}>
            <span style={styles.label}>MISSION_TELEMETRY</span>
            <div style={{display: 'flex', gap: '40px', marginTop: '15px'}}>
               <div>
                  <div style={styles.label}>GPS_COORDINATES</div>
                  <div style={{fontSize: '14px', color: '#39ff14'}}><MapPin size={14} inline /> {auditData.gps}</div>
               </div>
               <div>
                  <div style={styles.label}>COMPLETION_TIMESTAMP</div>
                  <div style={{fontSize: '14px'}}><Clock size={14} inline /> {auditData.completedAt}</div>
               </div>
            </div>
          </div>
        </div>

        {/* --- METADATA SIDEBAR --- */}
        <div style={styles.sidebar}>
          <div style={styles.dataPoint}>
            <span style={styles.label}>ITEM_IDENTIFIED</span>
            <div style={styles.value}>{auditData.item}</div>
          </div>

          <div style={styles.dataPoint}>
            <span style={styles.label}>TOTAL_REVENUE</span>
            <div style={{...styles.value, color: '#39ff14', fontSize: '20px'}}>$120.00</div>
          </div>

          <div style={styles.dataPoint}>
            <span style={styles.label}>ASSIGNED_TITANS</span>
            {auditData.team.map((t, i) => (
              <div key={i} style={{fontSize: '11px', display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px'}}>
                <Smartphone size={12} color="#444" />
                <span style={{color: '#888'}}>{t.role}:</span>
                <span style={{color: '#fff'}}>{t.name}</span>
              </div>
            ))}
          </div>

          <div style={{marginTop: '40px', textAlign: 'center'}}>
             <div style={{fontSize: '9px', color: '#222', marginBottom: '10px'}}>SYSTEM_STAMP_ENCRYPTED</div>
             <CheckCircle2 size={40} color="#111" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionHistoryLog;