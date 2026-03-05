import React, { useState } from 'react';
import { 
  Shield, CheckCircle, XCircle, Eye, 
  FileText, Truck, User, AlertCircle 
} from 'lucide-react';
import RoleBadge from './RoleBadge';

const AdminClearanceQueue = () => {
  // Mock data of pending signups in Ventura/Oxnard
  const [pendingTitans, setPendingTitans] = useState([
    { id: 'KRG-9021', name: 'Marcus Evans', category: 'ID', city: 'Oxnard', docs: 'READY' },
    { id: 'KRG-4412', name: 'Ventura Pro Movers', category: 'FP', city: 'Ventura', docs: 'READY' },
    { id: 'KRG-1109', name: 'Riley Smith', category: 'TH', city: 'Camarillo', docs: 'PENDING_BG' }
  ]);

  const approveTitan = (id) => {
    setPendingTitans(pendingTitans.filter(t => t.id !== id));
    alert(`TITAN_${id}_ACTIVATED_IN_VENTURA_SECTOR`);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>VETTING_QUEUE // SECTOR_805</h1>
        <div style={styles.stats}>
          <span style={styles.statLabel}>PENDING_APPROVALS:</span>
          <span style={styles.statValue}>{pendingTitans.length}</span>
        </div>
      </header>

      <div style={styles.tableHeader}>
        <div style={{flex: 2}}>TITAN_IDENTIFIER</div>
        <div style={{flex: 1}}>CLASSIFICATION</div>
        <div style={{flex: 1}}>ZONE</div>
        <div style={{flex: 1}}>VETTING_STATUS</div>
        <div style={{flex: 1, textAlign: 'right'}}>ACTIONS</div>
      </div>

      <div style={styles.queueList}>
        {pendingTitans.map((titan) => (
          <div key={titan.id} style={styles.row}>
            <div style={{flex: 2, display: 'flex', alignItems: 'center', gap: '12px'}}>
              <div style={styles.avatar}>{titan.name.charAt(0)}</div>
              <div>
                <div style={styles.name}>{titan.name}</div>
                <div style={styles.idText}>{titan.id}</div>
              </div>
            </div>

            <div style={{flex: 1}}>
              <RoleBadge categoryId={titan.category} />
            </div>

            <div style={{flex: 1, fontSize: '12px', color: '#888'}}>{titan.city}</div>

            <div style={{flex: 1}}>
              <div style={{
                ...styles.statusTag, 
                color: titan.docs === 'READY' ? '#39ff14' : '#ffaa00',
                borderColor: titan.docs === 'READY' ? '#39ff14' : '#ffaa00'
              }}>
                {titan.docs}
              </div>
            </div>

            <div style={styles.actions}>
              <button style={styles.iconBtn} title="View Documents"><Eye size={16} /></button>
              <button 
                style={{...styles.iconBtn, color: '#39ff14'}} 
                onClick={() => approveTitan(titan.id)}
              >
                <CheckCircle size={16} />
              </button>
              <button style={{...styles.iconBtn, color: '#ff4444'}}><XCircle size={16} /></button>
            </div>
          </div>
        ))}
      </div>

      {pendingTitans.length === 0 && (
        <div style={styles.emptyState}>
          <Shield size={48} color="#111" />
          <p>ALL_TITANS_CLEARED_FOR_OPERATIONS</p>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { padding: '40px', backgroundColor: '#000', color: '#fff', fontFamily: 'monospace', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', borderBottom: '1px solid #111', paddingBottom: '20px' },
  title: { fontSize: '18px', letterSpacing: '2px', color: '#39ff14' },
  stats: { background: '#080808', padding: '10px 20px', borderRadius: '4px', border: '1px solid #222' },
  statLabel: { fontSize: '10px', color: '#444', marginRight: '10px' },
  statValue: { color: '#39ff14', fontWeight: 'bold' },
  
  tableHeader: { display: 'flex', padding: '15px 25px', color: '#444', fontSize: '10px', letterSpacing: '1px', borderBottom: '1px solid #111' },
  queueList: { display: 'flex', flexDirection: 'column' },
  row: { display: 'flex', alignItems: 'center', padding: '20px 25px', borderBottom: '1px solid #080808', transition: '0.2s', ':hover': { background: '#050505' } },
  
  avatar: { width: '35px', height: '35px', background: '#111', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #222', color: '#39ff14', fontSize: '14px' },
  name: { fontSize: '14px', fontWeight: 'bold' },
  idText: { fontSize: '9px', color: '#444' },
  
  statusTag: { display: 'inline-block', padding: '4px 8px', borderRadius: '4px', border: '1px solid', fontSize: '9px', fontWeight: 'bold' },
  
  actions: { flex: 1, display: 'flex', justifyContent: 'flex-end', gap: '15px' },
  iconBtn: { background: 'none', border: 'none', color: '#444', cursor: 'pointer', display: 'flex', alignItems: 'center' },
  
  emptyState: { textAlign: 'center', padding: '100px', color: '#222' }
};

export default AdminClearanceQueue;