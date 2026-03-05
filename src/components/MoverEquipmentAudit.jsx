import React, { useState, useEffect } from 'react';
import { 
  PackageCheck, 
  Truck, 
  Dolly, 
  ShieldCheck, 
  Camera, 
  AlertTriangle,
  ChevronRight,
  Info
} from 'lucide-react';

/**
 * 🛠️ MOVER_EQUIPMENT_AUDIT v1.0
 * Purpose: Ensures the Mover/Driver has the gear required by the AI Scan.
 */
const MoverEquipmentAudit = ({ missionId = "K-90512", onAuditComplete }) => {
  const [gearList, setGearList] = useState([
    { id: 1, item: "Heavy Duty 4-Wheel Dolly", required: true, confirmed: false },
    { id: 2, item: "Professional Moving Blankets (x4)", required: true, confirmed: false },
    { id: 3, item: "Ratchet Straps / Tie-downs", required: true, confirmed: false },
    { id: 4, item: "Industrial Shrink Wrap", required: false, confirmed: false }
  ]);

  const [vehicleCleared, setVehicleCleared] = useState(false);
  const allConfirmed = gearList.every(g => g.confirmed || !g.required) && vehicleCleared;

  const toggleGear = (id) => {
    setGearList(prev => prev.map(g => 
      g.id === id ? { ...g, confirmed: !g.confirmed } : g
    ));
  };

  return (
    <div style={styles.container}>
      {/* MISSION BRIEFING */}
      <header style={styles.header}>
        <div style={styles.missionInfo}>
          <span style={styles.missionTag}>MISSION_ID: {missionId}</span>
          <h2 style={styles.title}>GEAR_AUDIT_PROTOCOL</h2>
        </div>
        <div style={styles.aiAlert}>
          <Info size={16} color="#39ff14" />
          <span>AI identified (1) Glass Table: Fragile protocol active.</span>
        </div>
      </header>

      {/* VEHICLE VERIFICATION (VIN LINKED) */}
      <div style={{...styles.section, borderColor: vehicleCleared ? '#39ff14' : '#111'}}>
        <div style={styles.sectionHeader}>
          <Truck size={20} color={vehicleCleared ? '#39ff14' : '#444'} />
          <div>
            <h3 style={styles.sectionTitle}>VEHICLE_MATCH_CONFIRMED</h3>
            <p style={styles.sectionSub}>VIN_8820: 8ft Bed Capacity (Fits 7'2" Item)</p>
          </div>
          <button 
            style={{...styles.checkCircle, background: vehicleCleared ? '#39ff14' : 'transparent'}}
            onClick={() => setVehicleCleared(!vehicleCleared)}
          >
            {vehicleCleared && <ShieldCheck size={18} color="#000" />}
          </button>
        </div>
      </div>

      {/* GEAR CHECKLIST */}
      <div style={styles.gearContainer}>
        <h4 style={styles.label}>REQUIRED_GEAR_FOR_THIS_INVENTORY</h4>
        {gearList.map(gear => (
          <div 
            key={gear.id} 
            style={{
              ...styles.gearItem, 
              backgroundColor: gear.confirmed ? 'rgba(57, 255, 20, 0.05)' : '#050505'
            }}
            onClick={() => toggleGear(gear.id)}
          >
            <div style={styles.gearInfo}>
              <PackageCheck size={18} color={gear.confirmed ? '#39ff14' : '#222'} />
              <span style={{...styles.gearName, color: gear.confirmed ? '#fff' : '#666'}}>
                {gear.item}
              </span>
            </div>
            {gear.required && <span style={styles.reqTag}>REQUIRED</span>}
            <div style={{
              ...styles.checkbox, 
              borderColor: gear.confirmed ? '#39ff14' : '#222',
              background: gear.confirmed ? '#39ff14' : 'transparent'
            }}>
              {gear.confirmed && <ShieldCheck size={14} color="#000" />}
            </div>
          </div>
        ))}
      </div>

      {/* PHOTO PROOF (Optional Liability Protection) */}
      <div style={styles.photoSection}>
        <button style={styles.photoBtn}>
          <Camera size={18} />
          <span>SNAP_GEAR_PHOTO_PROOF</span>
        </button>
        <p style={styles.photoSub}>Helpful for dispute protection and high-value fragile moves.</p>
      </div>

      {/* START MISSION ACTION */}
      <button 
        style={{
          ...styles.startBtn, 
          opacity: allConfirmed ? 1 : 0.4,
          cursor: allConfirmed ? 'pointer' : 'not-allowed'
        }}
        disabled={!allConfirmed}
        onClick={() => onAuditComplete && onAuditComplete()}
      >
        {allConfirmed ? 'ENGAGE_MISSION' : 'COMPLETE_AUDIT_TO_BEGIN'}
        <ChevronRight size={20} />
      </button>

      {!allConfirmed && (
        <div style={styles.warningBox}>
          <AlertTriangle size={14} color="#ffaa00" />
          <span>Safety gear check incomplete. Payouts are not authorized until clearance.</span>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { padding: '40px', backgroundColor: '#000', color: '#fff', fontFamily: 'monospace', height: '100vh', display: 'flex', flexDirection: 'column' },
  header: { marginBottom: '30px' },
  missionTag: { fontSize: '10px', color: '#39ff14', letterSpacing: '2px', fontWeight: 'bold' },
  title: { fontSize: '24px', fontWeight: '900', marginTop: '10px', letterSpacing: '4px' },
  aiAlert: { display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(57, 255, 20, 0.05)', padding: '12px', borderRadius: '10px', marginTop: '15px', fontSize: '11px', border: '1px solid rgba(57, 255, 20, 0.1)' },
  
  section: { border: '1px solid #111', borderRadius: '20px', padding: '20px', marginBottom: '20px', transition: '0.3s' },
  sectionHeader: { display: 'flex', alignItems: 'center', gap: '15px' },
  sectionTitle: { fontSize: '12px', fontWeight: 'bold', letterSpacing: '1px' },
  sectionSub: { fontSize: '10px', color: '#444', marginTop: '4px' },
  checkCircle: { marginLeft: 'auto', width: '32px', height: '32px', borderRadius: '50%', border: '2px solid #222', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '0.2s' },

  gearContainer: { flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' },
  label: { fontSize: '9px', color: '#222', letterSpacing: '2px', marginBottom: '10px' },
  gearItem: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px', borderRadius: '15px', border: '1px solid #111', cursor: 'pointer', transition: '0.2s' },
  gearInfo: { display: 'flex', alignItems: 'center', gap: '15px' },
  gearName: { fontSize: '12px', fontWeight: 'bold' },
  reqTag: { fontSize: '8px', background: '#111', color: '#444', padding: '3px 8px', borderRadius: '4px', fontWeight: 'bold' },
  checkbox: { width: '22px', height: '22px', borderRadius: '6px', border: '2px solid', display: 'flex', alignItems: 'center', justifyContent: 'center' },

  photoSection: { marginTop: '30px', textAlign: 'center' },
  photoBtn: { width: '100%', background: '#080808', color: '#fff', border: '1px solid #111', padding: '15px', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' },
  photoSub: { fontSize: '9px', color: '#222', marginTop: '10px' },

  startBtn: { marginTop: '30px', background: '#39ff14', color: '#000', border: 'none', padding: '22px', borderRadius: '18px', fontWeight: '900', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', transition: '0.3s' },
  warningBox: { display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center', marginTop: '20px', color: '#ffaa00', fontSize: '10px' }
};

export default MoverEquipmentAudit;