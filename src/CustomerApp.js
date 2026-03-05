import React, { useState, useEffect } from 'react';
import { 
  MapPin, Package, Navigation, ArrowRight, 
  Truck, ShieldCheck, Phone, MessageSquare, 
  Clock, Info, ChevronLeft 
} from 'lucide-react';

const CustomerApp = () => {
  const [step, setStep] = useState(1); // 1: Item, 2: Logistics, 3: Quote, 4: Live Radar
  const [bookingData, setBookingData] = useState({
    item: '',
    pickup: '',
    dropoff: '',
    hasStairs: false
  });

  // Live Mission States (Used in Step 4)
  const [eta, setEta] = useState(12);
  const titan = { 
    name: 'Titan Alpha-6', 
    rating: 4.9, 
    vehicle: 'Mercedes Sprinter (805-KRG)', 
    rank: 'S_TIER' 
  };

  // Dynamic Pricing Logic
  const baseRate = 45;
  const totalQuote = baseRate + (bookingData.hasStairs ? 25 : 0) + (bookingData.item.toLowerCase().includes('couch') ? 40 : 20);

  const nextStep = () => setStep(step + 1);
  const resetApp = () => setStep(1);

  return (
    <div style={styles.container}>
      {/* --- HEADER --- */}
      <header style={styles.header}>
        {step > 1 && step < 4 && <ChevronLeft onClick={() => setStep(step - 1)} style={{cursor: 'pointer'}} />}
        <div style={styles.logo}>KARGGO</div>
        <div style={styles.stepIndicator}>{step < 4 ? `STEP_0${step}_OF_03` : 'MISSION_LIVE'}</div>
      </header>

      <main style={styles.main}>
        {/* --- STEP 1: ITEM SELECTION --- */}
        {step === 1 && (
          <section style={styles.view}>
            <h1 style={styles.title}>WHAT_ARE_WE_MOVING?</h1>
            <div style={styles.inputGroup}>
              <Package size={20} color="#39ff14" />
              <input 
                placeholder="e.g. Sectional Sofa, Fridge, Desk" 
                style={styles.input}
                onChange={(e) => setBookingData({...bookingData, item: e.target.value})}
              />
            </div>
            <div 
              style={{...styles.optCard, borderColor: bookingData.hasStairs ? '#39ff14' : '#111'}}
              onClick={() => setBookingData({...bookingData, hasStairs: !bookingData.hasStairs})}
            >
              <Info size={16} /> STAIRS_INVOLVED?
            </div>
            <button style={styles.primaryBtn} onClick={nextStep}>
              NEXT_LOCATIONS <ArrowRight size={18} />
            </button>
          </section>
        )}

        {/* --- STEP 2: LOGISTICS --- */}
        {step === 2 && (
          <section style={styles.view}>
            <h1 style={styles.title}>LOGISTICS_ENTRY</h1>
            <div style={styles.inputGroup}><MapPin size={20} color="#39ff14" /><input placeholder="PICKUP_ADDRESS" style={styles.input} /></div>
            <div style={styles.inputGroup}><MapPin size={20} color="#ff4444" /><input placeholder="DROPOFF_ADDRESS" style={styles.input} /></div>
            <button style={styles.primaryBtn} onClick={nextStep}>CALCULATE_QUOTE <ArrowRight size={18} /></button>
          </section>
        )}

        {/* --- STEP 3: QUOTE --- */}
        {step === 3 && (
          <section style={styles.view}>
            <div style={styles.quoteCard}>
              <h2 style={styles.quoteLabel}>MISSION_QUOTE</h2>
              <div style={styles.price}>${totalQuote.toFixed(2)}</div>
              <div style={styles.details}>
                <div style={styles.detailRow}><span>TITAN_TEAM</span><span>1 DRIVER + 1 HELPER</span></div>
                <div style={styles.detailRow}><span>INSURANCE</span><span>$10k_CARGO_PROTECTION</span></div>
              </div>
            </div>
            <button style={styles.finalBtn} onClick={nextStep}>CONFIRM_AND_PAY</button>
          </section>
        )}

        {/* --- STEP 4: LIVE RADAR (THE TELEMETRY) --- */}
        {step === 4 && (
          <section style={styles.radarView}>
            <div style={styles.mapContainer}>
              <div style={styles.statusBadge}>
                <Navigation size={12} color="#39ff14" /> LIVE_TRACKING_ACTIVE
              </div>
              <div style={styles.simulatedMap}>
                <div style={styles.titanMarker}><MapPin fill="#39ff14" color="#000" /></div>
                <div style={styles.destinationMarker}><MapPin fill="#ff4444" color="#000" /></div>
              </div>
            </div>

            <div style={styles.intelCard}>
              <div style={styles.cardHeader}>
                <div><h2 style={styles.etaText}>{eta} MIN</h2><p style={styles.subText}>ESTIMATED_ARRIVAL</p></div>
                <div style={styles.rankBadge}>{titan.rank}</div>
              </div>
              <div style={styles.progressBar}><div style={{...styles.progressFill, width: '45%'}}></div></div>
              <div style={styles.titanInfo}>
                <div style={styles.avatar}>{titan.name.charAt(0)}</div>
                <div style={{flex: 1}}><h4 style={styles.titanName}>{titan.name}</h4><p style={styles.vehicleText}>{titan.vehicle}</p></div>
                <div style={styles.actionIcons}>
                  <button style={styles.iconBtn}><Phone size={18} /></button>
                  <button style={styles.iconBtn}><MessageSquare size={18} /></button>
                </div>
              </div>
              <div style={styles.safetyVerified}><ShieldCheck size={14} color="#39ff14" /><span>KARGGO_TITAN_VERIFIED</span></div>
            </div>
          </section>
        )}
      </main>

      <footer style={styles.footer}>
        <div style={styles.footerItem}><Truck size={18} color="#39ff14" /> <span>805_SECTOR_ACTIVE</span></div>
        <div style={styles.footerItem}><span>{step === 4 ? `$${totalQuote.toFixed(2)} SETTLED` : `EST: $${totalQuote.toFixed(2)}`}</span></div>
      </footer>
    </div>
  );
};

const styles = {
  container: { height: '100vh', backgroundColor: '#000', color: '#fff', fontFamily: 'monospace', display: 'flex', flexDirection: 'column', overflow: 'hidden' },
  header: { padding: '60px 20px 20px', display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #111', alignItems: 'center' },
  logo: { fontSize: '18px', fontWeight: 'bold', letterSpacing: '4px', color: '#39ff14' },
  stepIndicator: { fontSize: '9px', color: '#444' },
  main: { flex: 1, display: 'flex', flexDirection: 'column' },
  view: { flex: 1, padding: '30px', display: 'flex', flexDirection: 'column', justifyContent: 'center' },
  title: { fontSize: '14px', letterSpacing: '2px', marginBottom: '30px', color: '#eee' },
  inputGroup: { display: 'flex', alignItems: 'center', gap: '15px', background: '#080808', border: '1px solid #111', padding: '15px', borderRadius: '12px', marginBottom: '20px' },
  input: { background: 'transparent', border: 'none', color: '#fff', fontSize: '14px', width: '100%', outline: 'none' },
  optCard: { padding: '15px', border: '1px solid #111', borderRadius: '12px', fontSize: '11px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '30px' },
  primaryBtn: { background: '#39ff14', color: '#000', padding: '20px', borderRadius: '12px', border: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', cursor: 'pointer' },
  quoteCard: { background: '#050505', border: '1px solid #39ff14', padding: '30px', borderRadius: '24px', textAlign: 'center', marginBottom: '30px' },
  quoteLabel: { fontSize: '10px', color: '#444', letterSpacing: '2px', marginBottom: '10px' },
  price: { fontSize: '48px', fontWeight: 'bold', color: '#fff', marginBottom: '20px' },
  details: { borderTop: '1px solid #111', paddingTop: '20px', marginBottom: '20px' },
  detailRow: { display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#888', marginBottom: '8px' },
  finalBtn: { background: '#fff', color: '#000', padding: '20px', borderRadius: '12px', border: 'none', fontWeight: 'bold', cursor: 'pointer' },
  
  // Radar View Styles
  radarView: { flex: 1, display: 'flex', flexDirection: 'column' },
  mapContainer: { flex: 1, backgroundColor: '#0a0a0a', position: 'relative', overflow: 'hidden' },
  simulatedMap: { width: '100%', height: '100%', backgroundImage: 'radial-gradient(#222 1px, transparent 1px)', backgroundSize: '30px 30px' },
  statusBadge: { position: 'absolute', top: '20px', left: '20px', background: 'rgba(0,0,0,0.8)', border: '1px solid #39ff14', padding: '8px 12px', borderRadius: '20px', fontSize: '9px', display: 'flex', alignItems: 'center', gap: '8px', zIndex: 10 },
  titanMarker: { position: 'absolute', top: '40%', left: '30%', color: '#39ff14' },
  destinationMarker: { position: 'absolute', top: '60%', left: '70%', color: '#ff4444' },
  intelCard: { background: '#050505', padding: '25px', borderTopLeftRadius: '30px', borderTopRightRadius: '30px', border: '1px solid #111' },
  cardHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '20px' },
  etaText: { fontSize: '32px', margin: 0, color: '#39ff14' },
  subText: { fontSize: '9px', color: '#444', margin: 0 },
  rankBadge: { background: '#39ff14', color: '#000', fontSize: '9px', fontWeight: 'bold', padding: '4px 8px', borderRadius: '4px', height: 'fit-content' },
  progressBar: { height: '4px', background: '#111', borderRadius: '2px', marginBottom: '20px' },
  progressFill: { height: '100%', background: '#39ff14', borderRadius: '2px' },
  titanInfo: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' },
  avatar: { width: '40px', height: '40px', background: '#000', borderRadius: '50%', border: '1px solid #39ff14', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#39ff14', fontWeight: 'bold' },
  titanName: { margin: 0, fontSize: '13px' },
  vehicleText: { margin: 0, fontSize: '9px', color: '#444' },
  actionIcons: { display: 'flex', gap: '8px' },
  iconBtn: { background: '#000', border: '1px solid #111', color: '#fff', padding: '10px', borderRadius: '50%', cursor: 'pointer' },
  safetyVerified: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '9px', color: '#39ff14', background: 'rgba(57, 255, 20, 0.03)', padding: '10px', borderRadius: '8px' },
  
  footer: { padding: '20px 30px', borderTop: '1px solid #111', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  footerItem: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10px', color: '#666' }
};

export default CustomerApp;