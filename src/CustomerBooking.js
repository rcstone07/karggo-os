import React, { useState } from 'react';
import { 
  Package, MapPin, Calendar, Users, 
  ArrowRight, ShieldCheck, Zap, Info,
  Truck, CreditCard, ChevronDown
} from 'lucide-react';

/**
 * 🛰️ CUSTOMER_BOOKING_v1.0 [805_EXCLUSIVE]
 * Purpose: Frictionless single-item booking.
 * Rules: Defaults to 2-person teams. AI weight detection for 4-person scale.
 */
const CustomerBooking = () => {
  const [step, setStep] = useState(1);
  const [itemWeight, setItemWeight] = useState(100);
  
  // Logic: 2-person minimum. Scales to 4 if weight > 250 lbs.
  const teamSize = itemWeight > 250 ? 4 : 2;

  const styles = {
    container: { background: '#000', minHeight: '100vh', color: '#fff', fontFamily: 'monospace', padding: '30px 20px' },
    card: { maxWidth: '480px', margin: '0 auto' },
    header: { textAlign: 'center', marginBottom: '40px' },
    
    // INPUT STYLES
    inputBox: { background: '#080808', border: '1px solid #111', borderRadius: '18px', padding: '20px', marginBottom: '15px' },
    label: { fontSize: '9px', color: '#444', letterSpacing: '2px', display: 'block', marginBottom: '10px' },
    input: { background: 'transparent', border: 'none', color: '#fff', fontSize: '15px', width: '100%', outline: 'none' },
    
    // DYNAMIC TEAM BADGE
    teamBadge: { 
      background: 'rgba(57,255,20,0.05)', border: '1px solid #39ff14', 
      padding: '15px', borderRadius: '15px', display: 'flex', 
      alignItems: 'center', justifyContent: 'space-between', marginBottom: '25px' 
    },

    ctaBtn: { width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '22px', borderRadius: '20px', fontWeight: '900', fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <Zap size={32} color="#39ff14" fill="#39ff14" style={{marginBottom: '10px'}} />
          <h1 style={{fontSize: '22px', fontWeight: '900', letterSpacing: '5px', margin: 0}}>KARGGO</h1>
          <p style={{fontSize: '9px', color: '#444', marginTop: '5px'}}>805_SECTOR_LOGISTICS</p>
        </div>

        {/* STEP 1: ITEM & LOCATION */}
        {step === 1 && (
          <div style={{animation: 'fadeIn 0.5s ease'}}>
            <div style={styles.inputBox}>
              <span style={styles.label}>WHAT_ARE_WE_MOVING?</span>
              <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                <Package size={18} color="#39ff14" />
                <input style={styles.input} placeholder="e.g. West Elm Sectional" />
              </div>
            </div>

            <div style={styles.inputBox}>
              <span style={styles.label}>ESTIMATED_WEIGHT (LBS)</span>
              <input 
                type="range" min="50" max="500" step="50" 
                value={itemWeight} 
                onChange={(e) => setItemWeight(e.target.value)}
                style={{width: '100%', accentColor: '#39ff14'}}
              />
              <div style={{textAlign: 'right', fontSize: '14px', fontWeight: 'bold', marginTop: '10px'}}>{itemWeight} lbs</div>
            </div>

            {/* AUTOMATED TEAM SELECTION DISPLAY */}
            <div style={styles.teamBadge}>
              <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                <Users size={20} color="#39ff14" />
                <div>
                  <div style={{fontSize: '11px', fontWeight: 'bold'}}>TITAN_TEAM_ALLOCATED</div>
                  <div style={{fontSize: '9px', color: '#444'}}>Driver + {teamSize - 1} Helpers</div>
                </div>
              </div>
              <div style={{fontSize: '18px', fontWeight: '900'}}>{teamSize}</div>
            </div>

            <div style={styles.inputBox}>
              <span style={styles.label}>PICKUP_ADDRESS</span>
              <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                <MapPin size={18} color="#444" />
                <input style={styles.input} placeholder="Enter address in Thousand Oaks..." />
              </div>
            </div>

            <div style={styles.inputBox}>
              <span style={styles.label}>DESTINATION_ADDRESS</span>
              <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                <Navigation size={18} color="#444" />
                <input style={styles.input} placeholder="Drop-off location..." />
              </div>
            </div>

            <button style={styles.ctaBtn} onClick={() => setStep(2)}>
              CALCULATE_LOGISTICS <ArrowRight size={18} />
            </button>
          </div>
        )}

        {/* STEP 2: SUMMARY & PROTOCOL AWARENESS */}
        {step === 2 && (
          <div style={{animation: 'fadeIn 0.5s ease'}}>
            <div style={{...styles.inputBox, borderColor: '#39ff14'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '20px'}}>
                <span style={{fontSize: '12px', fontWeight: 'bold'}}>ESTIMATED_TOTAL</span>
                <span style={{fontSize: '18px', fontWeight: '900', color: '#39ff14'}}>$145.00</span>
              </div>
              <div style={{fontSize: '10px', color: '#444', borderTop: '1px solid #111', paddingTop: '15px'}}>
                Includes: {teamSize} Titans, Fuel, and Cargo Protection.
              </div>
            </div>

            {/* PROTOCOL AWARENESS FOR CUSTOMER */}
            <div style={{background: '#080808', padding: '20px', borderRadius: '18px', marginBottom: '30px', border: '1px solid #111'}}>
              <div style={{display: 'flex', gap: '12px', alignItems: 'flex-start'}}>
                <ShieldCheck size={18} color="#39ff14" />
                <div>
                  <span style={{fontSize: '11px', fontWeight: 'bold', display: 'block'}}>KARGGO_SAFETY_PROTOCOL</span>
                  <p style={{fontSize: '9px', color: '#444', lineHeight: '1.5', marginTop: '5px'}}>
                    If you are not available at delivery, our Titans will perform **Protocol 805-B**: items will be placed at the address and 3 high-res proof scans will be submitted to secure your mission.
                  </p>
                </div>
              </div>
            </div>

            <button style={styles.ctaBtn}>
              CONFIRM_MISSION <CreditCard size={18} />
            </button>
            
            <button 
              onClick={() => setStep(1)} 
              style={{width: '100%', background: 'transparent', border: 'none', color: '#444', fontSize: '10px', marginTop: '20px', cursor: 'pointer'}}
            >
              GO_BACK
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerBooking;