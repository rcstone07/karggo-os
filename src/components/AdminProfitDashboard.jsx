import React, { useState } from 'react';
import { DollarSign, TrendingUp, Users, Percent, Tooltip } from 'lucide-react';

const AdminProfitDashboard = () => {
  // Founder Control States
  const [karggoCommission, setKarggoCommission] = useState(15); // %
  const [driverSplit, setDriverSplit] = useState(65); // % (Helper gets the rest)
  const [avgJobValue, setAvgJobValue] = useState(180);
  const [estMonthlyJobs, setEstMonthlyJobs] = useState(250);

  // Financial Calculations
  const totalVolume = estMonthlyJobs * avgJobValue;
  const karggoGross = totalVolume * (karggoCommission / 100);
  const overhead = 3000; // Fixed costs: software, insurance, marketing
  const netProfit = karggoGross - overhead;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>FOUNDER_REVENUE_COMMAND</h1>
        <div style={styles.netProfitBadge}>
          <span style={styles.label}>EST_NET_PROFIT</span>
          <span style={styles.value}>${netProfit.toLocaleString()} / MO</span>
        </div>
      </header>

      <div style={styles.grid}>
        {/* --- CONTROL PANEL --- */}
        <section style={styles.card}>
          <h2 style={styles.cardTitle}>MARGIN_CONTROLS</h2>
          
          <div style={styles.controlGroup}>
            <div style={styles.labelRow}>
              <label>KARGGO_COMMISSION (%)</label>
              <span>{karggoCommission}%</span>
            </div>
            <input 
              type="range" min="5" max="30" 
              value={karggoCommission} 
              onChange={(e) => setKarggoCommission(e.target.value)}
              style={styles.slider}
            />
          </div>

          <div style={styles.controlGroup}>
            <div style={styles.labelRow}>
              <label>DRIVER_PAYOUT_WEIGHT (%)</label>
              <span>{driverSplit}%</span>
            </div>
            <input 
              type="range" min="50" max="80" 
              value={driverSplit} 
              onChange={(e) => setDriverSplit(e.target.value)}
              style={styles.slider}
            />
            <p style={styles.subtext}>Helper automatically receives {100 - driverSplit}%</p>
          </div>
        </section>

        {/* --- PROJECTION PANEL --- */}
        <section style={styles.card}>
          <h2 style={styles.cardTitle}>MARKET_PROJECTIONS (VENTURA)</h2>
          
          <div style={styles.controlGroup}>
            <div style={styles.labelRow}>
              <label>EST_MONTHLY_JOBS</label>
              <span>{estMonthlyJobs}</span>
            </div>
            <input 
              type="number" 
              value={estMonthlyJobs} 
              onChange={(e) => setEstMonthlyJobs(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.statsList}>
            <div style={styles.statItem}>
              <span>TOTAL_VOLUME</span>
              <span>${totalVolume.toLocaleString()}</span>
            </div>
            <div style={styles.statItem}>
              <span>KARGGO_GROSS</span>
              <span style={{color: '#39ff14'}}>${karggoGross.toLocaleString()}</span>
            </div>
            <div style={styles.statItem}>
              <span>EST_OVERHEAD</span>
              <span style={{color: '#ff4444'}}>-${overhead.toLocaleString()}</span>
            </div>
          </div>
        </section>
      </div>

      <button style={styles.saveBtn} onClick={() => alert('REVENUE_SETTINGS_DEPLOYED_TO_VENTURA_SECTOR')}>
        DEPLOY_NEW_MARGINS
      </button>
    </div>
  );
};

const styles = {
  container: { padding: '40px', backgroundColor: '#000', color: '#fff', fontFamily: 'monospace', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', borderBottom: '1px solid #111', paddingBottom: '20px' },
  title: { fontSize: '18px', letterSpacing: '2px', color: '#39ff14' },
  netProfitBadge: { textAlign: 'right', background: '#080808', padding: '15px 25px', borderRadius: '8px', border: '1px solid #39ff14' },
  label: { display: 'block', fontSize: '10px', color: '#444', marginBottom: '5px' },
  value: { fontSize: '24px', fontWeight: 'bold', color: '#39ff14' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '40px' },
  card: { background: '#050505', border: '1px solid #111', padding: '30px', borderRadius: '16px' },
  cardTitle: { fontSize: '12px', color: '#444', marginBottom: '25px', letterSpacing: '1px' },
  controlGroup: { marginBottom: '30px' },
  labelRow: { display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '11px' },
  slider: { width: '100%', cursor: 'pointer', accentColor: '#39ff14' },
  input: { background: '#111', border: '1px solid #222', color: '#fff', padding: '10px', width: '100%', borderRadius: '4px' },
  subtext: { fontSize: '9px', color: '#444', marginTop: '8px' },
  statsList: { marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '15px' },
  statItem: { display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #111', paddingBottom: '10px', fontSize: '13px' },
  saveBtn: { width: '100%', padding: '20px', background: '#39ff14', color: '#000', border: 'none', borderRadius: '8px', fontWeight: 'bold', letterSpacing: '2px', cursor: 'pointer' }
};

export default AdminProfitDashboard;