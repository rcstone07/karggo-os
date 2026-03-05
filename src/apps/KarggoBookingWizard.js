import React, { useState } from 'react';
import { 
  Box, Home, Building2, Truck, MapPin, 
  Calendar, Camera, Star, ShieldCheck, 
  ChevronRight, ArrowLeft, Zap, Info
} from 'lucide-react';

/**
 * 🚀 KARGGO_BOOKING_WIZARD v5.0
 * The Uber/Expedia experience for the moving industry.
 */
const KarggoBookingWizard = () => {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    type: null,
    pickup: '',
    dropoff: '',
    date: '',
    inventory: [],
    selectedTitan: null
  });

  // 1️⃣ STEP ONE: SELECT CATEGORY (The "Expedia" Icons)
  const renderStep1 = () => (
    <div style={styles.view}>
      <h2 style={styles.heroText}>WHAT ARE WE MOVING?</h2>
      <div style={styles.typeGrid}>
        {[
          { id: 'SINGLE', label: 'Single Item', icon: <Box /> },
          { id: 'APT', label: 'Apartment/Condo', icon: <Home /> },
          { id: 'HOME', label: 'Full Home', icon: <Truck /> },
          { id: 'OFFICE', label: 'Commercial', icon: <Building2 /> },
        ].map(item => (
          <button 
            key={item.id} 
            style={{...styles.typeCard, borderColor: bookingData.type === item.id ? '#39ff14' : '#111'}}
            onClick={() => { setBookingData({...bookingData, type: item.id}); setStep(2); }}
          >
            <div style={styles.iconCircle}>{item.icon}</div>
            <span style={styles.cardLabel}>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );

  // 2️⃣ STEP TWO: LOGISTICS (Pickup, Dropoff, Time)
  const renderStep2 = () => (
    <div style={styles.view}>
      <h2 style={styles.heroText}>WHERE & WHEN?</h2>
      <div style={styles.inputForm}>
        <div style={styles.inputGroup}>
          <MapPin size={18} color="#39ff14" />
          <input 
            style={styles.input} 
            placeholder="PICKUP_ADDRESS" 
            onChange={(e) => setBookingData({...bookingData, pickup: e.target.value})}
          />
        </div>
        <div style={styles.inputGroup}>
          <MapPin size={18} color="#ff4444" />
          <input 
            style={styles.input} 
            placeholder="DROP_OFF_ADDRESS" 
            onChange={(e) => setBookingData({...bookingData, dropoff: e.target.value})}
          />
        </div>
        <div style={styles.inputGroup}>
          <Calendar size={18} color="#444" />
          <input 
            type="date" 
            style={styles.input} 
            onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
          />
        </div>
        <button style={styles.nextBtn} onClick={() => setStep(3)}>CONTINUE_TO_SCAN <ChevronRight /></button>
      </div>
    </div>
  );

  // 3️⃣ STEP THREE: THE AI SCAN (Damage & Inventory)
  const renderStep3 = () => (
    <div style={styles.view}>
      <div style={styles.scanBox}>
        <Camera size={40} color="#39ff14" />
        <h3 style={styles.scanTitle}>AI_VISION_UPLINK</h3>
        <p style={styles.scanSub}>Scan items to log size, weight, and defects.</p>
        <div style={styles.scanPreview}>
          {/* Simulation of AI finding a scratch */}
          <div style={styles.defectTag}><ShieldCheck size={10}/> PRE-EXISTING_SCRATCH_DETECTED</div>
        </div>
        <button style={styles.scanBtn} onClick={() => setStep(4)}>FINISH_INVENTORY</button>
      </div>
    </div>
  );

  // 4️⃣ STEP FOUR: TITAN SELECTION (The "Uber" Choice)
  const renderStep4 = () => (
    <div style={styles.view}>
      <h2 style={styles.heroText}>CHOOSE YOUR TITAN</h2>
      <div style={styles.titanList}>
        {[
          { name: 'Titan_Alpha', price: 145, rating: 4.9, eta: '15 min' },
          { name: 'Cyber_Haul', price: 120, rating: 4.7, eta: '25 min' },
          { name: 'Heavy_Lift', price: 180, rating: 5.0, eta: '10 min' },
        ].map(titan => (
          <div 
            key={titan.name} 
            style={{...styles.titanCard, borderColor: bookingData.selectedTitan === titan.name ? '#39ff14' : '#111'}}
            onClick={() => setBookingData({...bookingData, selectedTitan: titan.name})}
          >
            <div style={styles.titanInfo}>
              <span style={styles.titanName}>{titan.name}</span>
              <div style={styles.titanMeta}><Star size={10} fill="#ffaa00" color="#ffaa00"/> {titan.rating} • {titan.eta}</div>
            </div>
            <div style={styles.titanPrice}>${titan.price}</div>
          </div>
        ))}
      </div>
      <button 
        style={{...styles.submitBtn, opacity: bookingData.selectedTitan ? 1 : 0.4}}
        disabled={!bookingData.selectedTitan}
        onClick={() => alert("MISSION_INITIATED")}
      >
        SUBMIT_MISSION <Zap size={18} />
      </button>
    </div>
  );

  return (
    <div style={styles.container}>
      {/* Progress Indicator */}
      <div style={styles.progressBar}>
        {[1, 2, 3, 4].map(s => (
          <div key={s} style={{...styles.progressDot, background: step >= s ? '#39ff14' : '#222'}} />
        ))}
      </div>

      {step > 1 && (
        <button style={styles.backBtn} onClick={() => setStep(step - 1)}>
          <ArrowLeft size={16} /> BACK
        </button>
      )}

      {step === 1 && renderStep1()}
      {step === 2 && renderStep2()}
      {step === 3 && renderStep3()}
      {step === 4 && renderStep4()}
    </div>
  );
};

const styles = {
  container: { padding: '40px', background: '#000', minHeight: '100vh', fontFamily: 'monospace', color: '#fff' },
  progressBar: { display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '40px' },
  progressDot: { width: '40px', height: '4px', borderRadius: '2px' },
  backBtn: { background: 'none', border: 'none', color: '#444', display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', marginBottom: '20px' },
  
  view: { display: 'flex', flexDirection: 'column', alignItems: 'center' },
  heroText: { fontSize: '20px', fontWeight: '900', letterSpacing: '4px', marginBottom: '40px' },
  
  typeGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', width: '100%', maxWidth: '450px' },
  typeCard: { background: '#050505', border: '1px solid #111', borderRadius: '24px', padding: '30px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', transition: '0.3s' },
  iconCircle: { width: '60px', height: '60px', borderRadius: '50%', background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#39ff14', marginBottom: '15px' },
  cardLabel: { fontSize: '10px', fontWeight: 'bold', letterSpacing: '1px' },

  inputForm: { width: '100%', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '20px' },
  inputGroup: { background: '#080808', border: '1px solid #111', padding: '15px', borderRadius: '15px', display: 'flex', alignItems: 'center', gap: '15px' },
  input: { background: 'transparent', border: 'none', color: '#fff', fontSize: '13px', outline: 'none', width: '100%', fontWeight: 'bold' },
  nextBtn: { marginTop: '20px', background: '#fff', color: '#000', padding: '20px', borderRadius: '15px', fontWeight: '900', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' },

  scanBox: { width: '100%', maxWidth: '400px', border: '2px dashed #1a1a1a', borderRadius: '30px', padding: '60px 20px', textAlign: 'center' },
  scanTitle: { fontSize: '16px', letterSpacing: '3px', margin: '20px 0 10px 0' },
  scanSub: { fontSize: '10px', color: '#444', marginBottom: '30px' },
  scanPreview: { height: '150px', background: '#050505', borderRadius: '20px', marginBottom: '30px', border: '1px solid #111', display: 'flex', alignItems: 'flex-end', padding: '10px' },
  defectTag: { background: 'rgba(255, 68, 68, 0.1)', color: '#ff4444', fontSize: '8px', padding: '5px 10px', borderRadius: '5px', fontWeight: 'bold' },
  scanBtn: { width: '100%', background: '#39ff14', color: '#000', padding: '20px', borderRadius: '15px', fontWeight: '900', border: 'none' },

  titanList: { width: '100%', maxWidth: '450px', display: 'flex', flexDirection: 'column', gap: '12px' },
  titanCard: { background: '#050505', border: '1px solid #111', padding: '20px', borderRadius: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' },
  titanName: { fontSize: '14px', fontWeight: 'bold' },
  titanMeta: { fontSize: '10px', color: '#444', display: 'flex', alignItems: 'center', gap: '5px', marginTop: '4px' },
  titanPrice: { fontSize: '20px', fontWeight: '900', color: '#39ff14' },
  submitBtn: { width: '100%', maxWidth: '450px', background: '#39ff14', color: '#000', padding: '22px', borderRadius: '20px', fontWeight: '900', marginTop: '40px', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px' }
};

export default KarggoBookingWizard;