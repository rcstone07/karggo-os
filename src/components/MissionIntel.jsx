import React from 'react';
import { 
  Zap, Shield, Map, Weight, 
  Users, Fuel, Clock, ArrowRight 
} from 'lucide-react';

/**
 * 🛰️ MISSION_INTEL v1.0
 * The high-conversion "Quote" screen.
 */
const MissionIntel = ({ inventoryData, distance, price }) => {
  return (
    <div style={styles.container}>
      {/* --- STRATEGIC OVERLAY --- */}
      <header style={styles.header}>
        <div style={styles.missionCode}>MISSION_TYPE: RESIDENTIAL_RELOCATION</div>
        <h1 style={styles.title}>TACTICAL_STRATEGY</h1>
        <p style={styles.sub}>Ventura Sector // Oxnard to Camarillo Transit</p>
      </header>

      {/* --- THE STATS BAR --- */}
      <div style={styles.intelGrid}>
        <div style={styles.intelCard}>
          <Weight size={14} color="#39ff14" />
          <span style={styles.label}>EST_PAYLOAD</span>
          <span style={styles.value}>2,450_LBS</span>
        </div>
        <div style={styles.intelCard}>
          <Users size={14} color="#39ff14" />
          <span style={styles.label}>CREW_SCALE</span>
          <span style={styles.value}>3_TITANS</span>
        </div>
        <div style={styles.intelCard}>
          <Map size={14} color="#39ff14" />
          <span style={styles.label}>DISTANCE</span>
          <span style={styles.value}>{distance} MILES</span>
        </div>
      </div>

      {/* --- LOGISTICS BREAKDOWN --- */}
      <div style={styles.breakdownBox}>
        <h3 style={styles.boxTitle}>MISSION_LOGISTICS</h3>
        
        <div style={styles.logRow}>
          <span>Truck_Asset_Reservation</span>
          <span style={styles.dotLine} />
          <span>$120.00</span>
        </div>
        <div style={styles.logRow}>
          <span>Titan_Labor_Force (3x)</span>
          <span style={styles.dotLine} />
          <span>$640.00</span>
        </div>
        <div style={styles.logRow}>
          <span>Cargo_Protection_Vault</span>
          <span style={styles.dotLine} />
          <span>INCLUDED</span>
        </div>
        
        <div style={styles.totalRow}>
          <span>TOTAL_MISSION_COST</span>
          <span style={styles.finalPrice}>${price}</span>
        </div>
      </div>

      {/* --- THE FUN FACTOR: ENERGY METRICS --- */}
      <div style={styles.energyCard}>
        <div style={styles.energyHeader}>
          <Zap size={16} fill="#39ff14" color="#39ff14" />
          <span>ESTIMATED_CREW_EXERTION</span>
        </div>
        <div style={styles.energyStats}>
          <div style={styles.eStat}>
            <span style={styles.eValue}>4,200</span>
            <span style={styles.eLabel}>CALORIES_BURNED</span>
          </div>
          <div style={styles.eDivider} />
          <div style={styles.eStat}>
            <span style={styles.eValue}>12,500</span>
            <span style={styles.eLabel}>STEPS_TRACKED</span>
          </div>
        </div>
      </div>

      {/* --- CALL TO ACTION --- */}
      <div style={styles.actionArea}>
        <p style={styles.guaranteeText}>
          <Shield size={12} style={{marginRight: '8px'}} />
          Karggo C-Corp Guarantee: No Hidden Fees. Ever.
        </p>
        <button style={styles.reserveBtn}>
          INITIALIZE_MISSION <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: { backgroundColor: '#000', minHeight: '100vh', color: '#fff', fontFamily: 'monospace', padding: '40px 25px' },
  header: { marginBottom: '35px' },
  missionCode: { fontSize: '8px', color: '#39ff14', border: '1px solid #39ff14', padding: '4px 8px', borderRadius: '4px', display: 'inline-block', marginBottom: '10px', letterSpacing: '1px' },
  title: { fontSize: '28px', fontWeight: '900', letterSpacing: '3px', margin: 0 },
  sub: { fontSize: '10px', color: '#444', marginTop: '5px' },

  intelGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginBottom: '30px' },
  intelCard: { background: '#080808', border: '1px solid #111', padding: '15px 10px', borderRadius: '15px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' },
  label: { fontSize: '7px', color: '#444', fontWeight: 'bold' },
  value: { fontSize: '10px', fontWeight: 'bold', color: '#fff' },

  breakdownBox: { background: '#050505', border: '1px solid #111', borderRadius: '24px', padding: '25px', marginBottom: '30px' },
  boxTitle: { fontSize: '12px', letterSpacing: '2px', color: '#333', marginBottom: '20px' },
  logRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', fontSize: '11px', color: '#666' },
  dotLine: { flex: 1, borderBottom: '1px dotted #222', margin: '0 10px' },
  totalRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '25px', paddingTop: '20px', borderTop: '1px solid #111' },
  finalPrice: { fontSize: '28px', fontWeight: '900', color: '#39ff14' },

  energyCard: { background: 'linear-gradient(135deg, #0a0a0a 0%, #000 100%)', border: '1px solid #1a1a1a', padding: '20px', borderRadius: '20px', marginBottom: '40px' },
  energyHeader: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '11px', fontWeight: 'bold', color: '#39ff14', marginBottom: '15px' },
  energyStats: { display: 'flex', justifyContent: 'space-around', alignItems: 'center' },
  eStat: { textAlign: 'center' },
  eValue: { fontSize: '20px', fontWeight: 'bold', display: 'block' },
  eLabel: { fontSize: '7px', color: '#444', marginTop: '4px' },
  eDivider: { width: '1px', height: '30px', background: '#111' },

  actionArea: { textAlign: 'center' },
  guaranteeText: { fontSize: '9px', color: '#333', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  reserveBtn: { width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '22px', borderRadius: '18px', fontWeight: '900', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', boxShadow: '0 10px 30px rgba(57,255,20,0.3)', cursor: 'pointer' }
};

export default MissionIntel;