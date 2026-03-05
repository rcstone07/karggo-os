import React, { useState } from 'react';
import { 
  DollarSign, TrendingUp, Users, ShieldCheck, 
  Percent, ArrowUpRight, Settings, Lock, 
  Wallet, PieChart, Activity
} from 'lucide-react';

/**
 * 🛰️ FINANCIAL_CONTROL_PANEL_v1.0
 * Purpose: Absolute control over platform takes, driver payouts, and sector revenue.
 */
const FinancialControlPanel = () => {
  const [platformFee, setPlatformFee] = useState(15); // Global % take
  const [movingCoFee, setMovingCoFee] = useState(10); // Specific % for Corps
  
  const sectorStats = {
    gross_volume: "$142,850.00",
    platform_net: "$21,427.50",
    active_payouts: "$121,422.50",
    avg_mission_value: "$185.00"
  };

  const styles = {
    container: { background: '#000', minHeight: '100vh', padding: '40px', color: '#fff', fontFamily: 'monospace' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' },
    title: { fontSize: '20px', fontWeight: '900', letterSpacing: '2px', display: 'flex', alignItems: 'center', gap: '15px' },
    
    // --- STAT GRID ---
    grid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '40px' },
    statCard: { background: '#080808', border: '1px solid #111', padding: '25px', borderRadius: '20px' },
    statLabel: { fontSize: '9px', color: '#444', marginBottom: '10px', display: 'block' },
    statValue: { fontSize: '22px', fontWeight: 'bold', color: '#39ff14' },

    // --- CONTROL BAY ---
    controlBay: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' },
    controlCard: { background: '#080808', border: '1px solid #111', borderRadius: '24px', padding: '30px' },
    slider: { width: '100%', accentColor: '#39ff14', cursor: 'pointer', marginTop: '20px' },
    
    // --- PAYOUT QUEUE ---
    table: { width: '100%', borderCollapse: 'collapse', marginTop: '20px' },
    th: { textAlign: 'left', fontSize: '9px', color: '#444', padding: '15px', borderBottom: '1px solid #111' },
    td: { padding: '15px', fontSize: '11px', borderBottom: '1px solid #050505' },
    payoutBtn: { background: '#111', border: '1px solid #222', color: '#fff', padding: '8px 15px', borderRadius: '8px', fontSize: '9px', cursor: 'pointer' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.title}>
          <Wallet size={24} color="#39ff14" />
          FINANCIAL_COMMAND_CENTRAL
        </div>
        <div style={{display: 'flex', gap: '15px'}}>
          <button style={{background: '#111', border: 'none', color: '#fff', padding: '10px 20px', borderRadius: '10px', fontSize: '10px'}}>EXPORT_LEDGER</button>
          <button style={{background: '#39ff14', color: '#000', border: 'none', padding: '10px 20px', borderRadius: '10px', fontSize: '10px', fontWeight: 'bold'}}>BATCH_PAYOUTS</button>
        </div>
      </div>

      {/* --- REVENUE METRICS --- */}
      <div style={styles.grid}>
        <div style={styles.statCard}>
          <span style={styles.statLabel}>805_GROSS_VOLUME</span>
          <div style={styles.statValue}>{sectorStats.gross_volume}</div>
          <div style={{fontSize: '9px', color: '#444', marginTop: '10px'}}><ArrowUpRight size={10} color="#39ff14" /> +12.4% THIS_WEEK</div>
        </div>
        <div style={styles.statCard}>
          <span style={styles.statLabel}>KARGGO_NET_REVENUE</span>
          <div style={styles.statValue}>{sectorStats.platform_net}</div>
          <div style={{fontSize: '9px', color: '#444', marginTop: '10px'}}>FEE_AVERAGE: {platformFee}%</div>
        </div>
        <div style={styles.statCard}>
          <span style={styles.statLabel}>TITAN_PAYOUT_RESERVE</span>
          <div style={styles.statValue}>{sectorStats.active_payouts}</div>
          <div style={{fontSize: '9px', color: '#444', marginTop: '10px'}}>32_PENDING_TRANSFERS</div>
        </div>
        <div style={styles.statCard}>
          <span style={styles.statLabel}>PLATFORM_HEALTH</span>
          <div style={styles.statValue}>OPTIMAL</div>
          <div style={{fontSize: '9px', color: '#39ff14', marginTop: '10px'}}><Activity size={10} /> LIVE_STRIPE_SYNC</div>
        </div>
      </div>

      <div style={styles.controlBay}>
        {/* --- GLOBAL FEE ENGINE --- */}
        <div style={styles.controlCard}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <h3 style={{fontSize: '12px', letterSpacing: '1px'}}>FEE_STRUCTURE_CONTROL</h3>
            <Lock size={14} color="#444" />
          </div>
          <p style={{fontSize: '10px', color: '#444', marginTop: '10px'}}>Adjust the percentage Karggo collects from every mission.</p>
          
          <div style={{marginTop: '30px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '11px'}}>
              <span>SOLO_DRIVER / HELPER TAKE</span>
              <span style={{color: '#39ff14'}}>{platformFee}%</span>
            </div>
            <input 
              type="range" min="5" max="30" 
              value={platformFee} 
              onChange={(e) => setPlatformFee(e.target.value)} 
              style={styles.slider} 
            />
          </div>

          <div style={{marginTop: '30px'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '11px'}}>
              <span>MOVING_COMPANY_AGGR TAKE</span>
              <span style={{color: '#39ff14'}}>{movingCoFee}%</span>
            </div>
            <input 
              type="range" min="5" max="25" 
              value={movingCoFee} 
              onChange={(e) => setMovingCoFee(e.target.value)} 
              style={styles.slider} 
            />
          </div>
        </div>

        {/* --- LIVE SETTLEMENT QUEUE --- */}
        <div style={styles.controlCard}>
          <h3 style={{fontSize: '12px', letterSpacing: '1px'}}>PENDING_TITAN_SETTLEMENTS</h3>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>ASSET</th>
                <th style={styles.th}>GROSS</th>
                <th style={styles.th}>KARGGO_FEE</th>
                <th style={styles.th}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'John Wick', gross: '$120.00', fee: '$18.00' },
                { name: 'Precision Co', gross: '$450.00', fee: '$45.00' },
                { name: 'Sarah Connor', gross: '$85.00', fee: '$12.75' },
              ].map((item, i) => (
                <tr key={i}>
                  <td style={styles.td}>{item.name}</td>
                  <td style={styles.td}>{item.gross}</td>
                  <td style={styles.td} color="#ff3131">-{item.fee}</td>
                  <td style={styles.td}><button style={styles.payoutBtn}>RELEASE</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FinancialControlPanel;