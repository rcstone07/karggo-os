import React, { useState } from 'react';
import { Check, X, DollarSign } from 'lucide-react';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('VETTING');
  const [pendingMovers, setPendingMovers] = useState([
    { id: 'REG-901', name: 'James_H', docs: ['ID', 'INSURANCE', 'LICENSE'], status: 'PENDING' },
    { id: 'REG-905', name: 'Sarah_K', docs: ['ID', 'BACKGROUND_CHECK'], status: 'PENDING' }
  ]);

  const [rates, setRates] = useState({ basePrice: 45, surge: 1.2 });

  const approveMover = (id) => {
    setPendingMovers(prev => prev.filter(m => m.id !== id));
    console.log(`OPERATIVE_${id}_AUTHORIZED`);
  };

  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <button style={styles.navItem} onClick={() => setActiveTab('VETTING')}>VETTING_QUEUE</button>
        <button style={styles.navItem} onClick={() => setActiveTab('PRICING')}>MARKET_RATES</button>
      </nav>

      <div style={styles.main}>
        {activeTab === 'VETTING' && (
          <section>
            <h2 style={styles.header}>OPERATIVE_AUTHORIZATION</h2>
            <div style={styles.table}>
              {pendingMovers.map(mover => (
                <div key={mover.id} style={styles.row}>
                  <div>
                    <div style={styles.mName}>{mover.name}</div>
                    <div style={styles.mDocs}>{mover.docs.map(d => <span key={d} style={styles.docTag}>{d}</span>)}</div>
                  </div>
                  <div style={styles.actions}>
                    <button style={styles.approveBtn} onClick={() => approveMover(mover.id)}><Check size={14} /> APPROVE</button>
                    <button style={styles.denyBtn}><X size={14} /></button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'PRICING' && (
          <section>
            <div style={styles.controlCard}>
              <h3 style={styles.cardTitle}><DollarSign size={16} /> BASE_FEE: ${rates.basePrice}</h3>
              <input type="range" min="30" max="100" value={rates.basePrice} onChange={(e) => setRates({...rates, basePrice: e.target.value})} />
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { display: 'flex', height: '100vh', background: '#000', color: '#fff', fontFamily: 'monospace' },
  nav: { width: '200px', borderRight: '1px solid #111', padding: '20px' },
  navItem: { display: 'block', background: 'none', border: 'none', color: '#444', marginBottom: '20px', cursor: 'pointer', fontWeight: 'bold' },
  main: { flex: 1, padding: '40px' },
  header: { fontSize: '14px', marginBottom: '20px', color: '#888' },
  row: { background: '#050505', border: '1px solid #111', padding: '20px', borderRadius: '15px', display: 'flex', justifyContent: 'space-between', marginBottom: '10px' },
  mName: { fontWeight: '900', marginBottom: '5px' },
  mDocs: { display: 'flex', gap: '5px' },
  docTag: { fontSize: '9px', background: '#111', padding: '3px 6px', borderRadius: '4px', color: '#666' },
  approveBtn: { background: '#39ff14', border: 'none', padding: '8px 12px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' },
  denyBtn: { background: '#ff4444', border: 'none', padding: '8px 12px', borderRadius: '5px', marginLeft: '5px', cursor: 'pointer' },
  controlCard: { background: '#050505', padding: '30px', borderRadius: '20px', border: '1px solid #111' },
  cardTitle: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px' }
};

export default AdminPanel;