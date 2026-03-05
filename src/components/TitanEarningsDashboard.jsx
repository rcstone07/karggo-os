import React, { useState } from 'react';
import { 
  TrendingUp, Wallet, Award, Clock, 
  ChevronRight, ArrowUpRight, Shield, 
  Banknote, BarChart2, Star
} from 'lucide-react';

/**
 * 💎 TITAN_EARNINGS_DASHBOARD_v1.0 [805_FLEET_EDITION]
 * Purpose: Personal P&L for the Titan. Tracks labor, tips, and performance multipliers.
 */
const TitanEarningsDashboard = () => {
  const [titanStats] = useState({
    name: "Vance R.",
    rank: "ELITE_TITAN",
    lifetimeEarnings: 12450.80,
    dailyTotal: 342.50,
    pendingPayout: 1105.00,
    missionsCompleted: 142,
    rating: 4.98
  });

  return (
    <div style={styles.container}>
      {/* --- HEADER: IDENTITY --- */}
      <header style={styles.header}>
        <div style={styles.profileArea}>
          <div style={styles.avatarBox}><Shield size={20} color="#000" /></div>
          <div>
            <h2 style={styles.titanName}>{titanStats.name}</h2>
            <div style={styles.rankBadge}>{titanStats.rank}</div>
          </div>
        </div>
        <div style={styles.ratingBox}>
          <Star size={14} fill="#39ff14" color="#39ff14" />
          <span>{titanStats.rating}</span>
        </div>
      </header>

      {/* --- PRIMARY WALLET --- */}
      <div style={styles.walletCard}>
        <div style={styles.walletHeader}>
          <span style={styles.label}>PENDING_UPLINK</span>
          <Wallet size={16} color="#39ff14" />
        </div>
        <div style={styles.mainValue}>${titanStats.pendingPayout.toLocaleString()}</div>
        <div style={styles.dailyTrend}>
          <TrendingUp size={14} /> +$342.50_TODAY
        </div>
        <button style={styles.cashoutBtn}>INITIATE_INSTANT_PAYOUT</button>
      </div>

      {/* --- STATS GRID --- */}
      <div style={styles.statsGrid}>
        <div style={styles.miniCard}>
          <span style={styles.miniLabel}>LIFETIME_VOL</span>
          <span style={styles.miniValue}>${titanStats.lifetimeEarnings.toLocaleString()}</span>
        </div>
        <div style={styles.miniCard}>
          <span style={styles.miniLabel}>MISSIONS</span>
          <span style={styles.miniValue}>{titanStats.missionsCompleted}</span>
        </div>
      </div>

      {/* --- RECENT ACTIVITY (805_LEDGER) --- */}
      <div style={styles.ledgerSection}>
        <h3 style={styles.sectionTitle}>MISSION_HISTORY_805</h3>
        <div style={styles.ledgerList}>
          <div style={styles.ledgerItem}>
            <div style={styles.itemLeft}>
              <span style={styles.itemDate}>MAR_04 // 14:20</span>
              <span style={styles.itemTitle}>Sectional Couch (Oxnard)</span>
            </div>
            <div style={styles.itemRight}>
              <span style={styles.itemAmount}>+$82.40</span>
              <span style={styles.itemTip}>Tip: +$20.00</span>
            </div>
          </div>

          <div style={styles.ledgerItem}>
            <div style={styles.itemLeft}>
              <span style={styles.itemDate}>MAR_04 // 09:15</span>
              <span style={styles.itemTitle}>Armoire (Ventura)</span>
            </div>
            <div style={styles.itemRight}>
              <span style={styles.itemAmount}>+$115.00</span>
              <span style={styles.itemTip}>Tip: +$15.00</span>
            </div>
          </div>
        </div>
      </div>

      <div style={styles.performanceBanner}>
        <Award size={20} color="#39ff14" />
        <span>YOU ARE IN THE TOP 5% OF THE 805 SECTOR.</span>
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', minHeight: '100vh', padding: '25px', fontFamily: 'monospace', color: '#fff' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
  profileArea: { display: 'flex', alignItems: 'center', gap: '15px' },
  avatarBox: { background: '#39ff14', padding: '10px', borderRadius: '12px' },
  titanName: { fontSize: '18px', fontWeight: '900', margin: 0, letterSpacing: '1px' },
  rankBadge: { background: '#111', color: '#39ff14', fontSize: '9px', padding: '2px 8px', borderRadius: '4px', marginTop: '4px', display: 'inline-block' },
  ratingBox: { display: 'flex', alignItems: 'center', gap: '6px', background: '#080808', padding: '8px 12px', borderRadius: '12px', border: '1px solid #111', fontSize: '14px', fontWeight: 'bold' },

  walletCard: { background: '#080808', border: '1px solid #39ff14', borderRadius: '24px', padding: '30px', marginBottom: '20px', boxShadow: '0 0 20px rgba(57, 255, 20, 0.05)' },
  walletHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '15px' },
  label: { fontSize: '10px', color: '#444', letterSpacing: '2px' },
  mainValue: { fontSize: '42px', fontWeight: '900', color: '#fff', marginBottom: '10px' },
  dailyTrend: { fontSize: '11px', color: '#39ff14', display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '25px' },
  cashoutBtn: { width: '100%', padding: '18px', background: '#39ff14', color: '#000', border: 'none', borderRadius: '15px', fontWeight: '900', fontSize: '12px', cursor: 'pointer' },

  statsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '30px' },
  miniCard: { background: '#050505', border: '1px solid #111', padding: '15px', borderRadius: '15px' },
  miniLabel: { fontSize: '8px', color: '#444', display: 'block', marginBottom: '5px' },
  miniValue: { fontSize: '16px', fontWeight: 'bold', color: '#fff' },

  ledgerSection: { marginBottom: '30px' },
  sectionTitle: { fontSize: '10px', color: '#222', letterSpacing: '2px', marginBottom: '15px' },
  ledgerList: { display: 'flex', flexDirection: 'column', gap: '10px' },
  ledgerItem: { background: '#050505', padding: '15px', borderRadius: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: '3px solid #111' },
  itemLeft: { display: 'flex', flexDirection: 'column', gap: '4px' },
  itemDate: { fontSize: '9px', color: '#444' },
  itemTitle: { fontSize: '12px', color: '#fff', fontWeight: 'bold' },
  itemRight: { textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '4px' },
  itemAmount: { fontSize: '14px', fontWeight: 'bold', color: '#fff' },
  itemTip: { fontSize: '10px', color: '#39ff14' },

  performanceBanner: { background: '#080808', border: '1px solid #111', padding: '15px', borderRadius: '15px', display: 'flex', alignItems: 'center', gap: '15px', fontSize: '9px', color: '#666', textAlign: 'center' }
};

export default TitanEarningsDashboard;