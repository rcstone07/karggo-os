import React, { useState } from 'react';
import { 
  Shield, UserCheck, UserX, Eye, 
  Truck, Users, Building2, Search,
  AlertTriangle, CheckCircle2, XCircle
} from 'lucide-react';

/**
 * 🛰️ ONBOARDING_AUDITOR_v1.0 [ADMIN_CORE]
 * Purpose: Manual audit and activation of the 805 Titan Fleet.
 */
const OnboardingAuditor = () => {
  const [filter, setFilter] = useState('PENDING');
  
  // Mock data representing the incoming applications from the Onboarding UI
  const [applicants, setApplicants] = useState([
    {
      id: "APP-001",
      name: "Vance Logistics",
      email: "vance@805moving.com",
      archetype: "MOVING_COMPANY",
      docs: ["ID", "COI", "REG", "BANK"],
      backgroundStatus: "CLEARED",
      status: "PENDING"
    },
    {
      id: "APP-002",
      name: "Marcus Miller",
      email: "marcus.muscle@gmail.com",
      archetype: "HELPER",
      docs: ["ID", "BANK"],
      backgroundStatus: "IN_PROGRESS",
      status: "PENDING"
    }
  ]);

  const approveTitan = (id) => {
    setApplicants(prev => prev.map(app => 
      app.id === id ? { ...app, status: 'ACTIVE' } : app
    ));
    console.log(`✅ TITAN_ACTIVATED: ${id} is now live on the Radar.`);
  };

  const rejectTitan = (id) => {
    setApplicants(prev => prev.map(app => 
      app.id === id ? { ...app, status: 'REJECTED' } : app
    ));
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.titleGroup}>
          <Shield color="#39ff14" size={24} />
          <h2 style={styles.title}>TITAN_ONBOARDING_AUDIT</h2>
        </div>
        <div style={styles.filterBar}>
          {['PENDING', 'ACTIVE', 'REJECTED'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              style={filter === f ? styles.filterBtnActive : styles.filterBtn}
            >
              {f}
            </button>
          ))}
        </div>
      </header>

      <div style={styles.tableHeader}>
        <span style={styles.col}>PARTNER_IDENTITY</span>
        <span style={styles.col}>ARCHETYPE</span>
        <span style={styles.col}>BACKGROUND</span>
        <span style={styles.col}>ACTIONS</span>
      </div>

      <div style={styles.list}>
        {applicants.filter(a => a.status === filter).map((app) => (
          <div key={app.id} style={styles.row}>
            <div style={styles.colIdentity}>
              <span style={styles.appName}>{app.name}</span>
              <span style={styles.appEmail}>{app.email}</span>
            </div>

            <div style={styles.colType}>
              {app.archetype === 'MOVING_COMPANY' && <Building2 size={14} color="#39ff14" />}
              {app.archetype === 'SOLO_DRIVER' && <Truck size={14} color="#39ff14" />}
              {app.archetype === 'HELPER' && <Users size={14} color="#39ff14" />}
              <span style={styles.archetypeLabel}>{app.archetype}</span>
            </div>

            <div style={styles.colStatus}>
              <div style={{
                ...styles.statusBadge, 
                color: app.backgroundStatus === 'CLEARED' ? '#39ff14' : '#ff3131',
                borderColor: app.backgroundStatus === 'CLEARED' ? '#39ff14' : '#ff3131'
              }}>
                {app.backgroundStatus === 'CLEARED' ? <CheckCircle2 size={10} /> : <Search size={10} />}
                {app.backgroundStatus}
              </div>
            </div>

            <div style={styles.colActions}>
              <button style={styles.viewBtn} title="View Documents"><Eye size={16} /></button>
              {app.status === 'PENDING' && (
                <>
                  <button 
                    style={app.backgroundStatus === 'CLEARED' ? styles.approveBtn : styles.disabledBtn}
                    disabled={app.backgroundStatus !== 'CLEARED'}
                    onClick={() => approveTitan(app.id)}
                  >
                    <UserCheck size={16} />
                  </button>
                  <button style={styles.rejectBtn} onClick={() => rejectTitan(app.id)}>
                    <UserX size={16} />
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {applicants.filter(a => a.status === filter).length === 0 && (
        <div style={styles.empty}>NO_APPLICATIONS_IN_THIS_PHASE</div>
      )}
    </div>
  );
};

const styles = {
  container: { background: '#080808', border: '1px solid #111', borderRadius: '24px', padding: '30px', fontFamily: 'monospace' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' },
  titleGroup: { display: 'flex', alignItems: 'center', gap: '15px' },
  title: { fontSize: '14px', letterSpacing: '3px', color: '#fff', fontWeight: '900' },
  filterBar: { display: 'flex', gap: '10px', background: '#000', padding: '5px', borderRadius: '12px' },
  filterBtn: { background: 'transparent', border: 'none', color: '#444', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '10px' },
  filterBtnActive: { background: '#111', border: 'none', color: '#39ff14', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '10px', fontWeight: 'bold' },
  
  tableHeader: { display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr 1fr', padding: '0 20px 15px', borderBottom: '1px solid #111', fontSize: '9px', color: '#444', letterSpacing: '1px' },
  list: { display: 'flex', flexDirection: 'column' },
  row: { display: 'grid', gridTemplateColumns: '2fr 1.5fr 1fr 1fr', alignItems: 'center', padding: '20px', borderBottom: '1px solid #050505', transition: 'background 0.2s' },
  
  colIdentity: { display: 'flex', flexDirection: 'column', gap: '4px' },
  appName: { color: '#fff', fontSize: '13px', fontWeight: 'bold' },
  appEmail: { color: '#444', fontSize: '10px' },

  colType: { display: 'flex', alignItems: 'center', gap: '8px' },
  archetypeLabel: { fontSize: '10px', color: '#888' },

  statusBadge: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '9px', padding: '4px 8px', borderRadius: '6px', border: '1px solid', width: 'fit-content' },
  
  colActions: { display: 'flex', gap: '10px', justifyContent: 'flex-end' },
  viewBtn: { background: 'transparent', border: '1px solid #222', color: '#444', padding: '8px', borderRadius: '8px', cursor: 'pointer' },
  approveBtn: { background: 'rgba(57,255,20,0.1)', border: '1px solid #39ff14', color: '#39ff14', padding: '8px', borderRadius: '8px', cursor: 'pointer' },
  disabledBtn: { background: '#050505', border: '1px solid #111', color: '#222', padding: '8px', borderRadius: '8px', cursor: 'not-allowed' },
  rejectBtn: { background: 'rgba(255,49,49,0.1)', border: '1px solid #ff3131', color: '#ff3131', padding: '8px', borderRadius: '8px', cursor: 'pointer' },
  
  empty: { textAlign: 'center', padding: '60px', color: '#222', fontSize: '11px', letterSpacing: '2px' }
};

export default OnboardingAuditor;