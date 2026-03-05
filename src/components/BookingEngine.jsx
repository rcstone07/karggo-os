import React, { useState } from 'react';
import { 
  Package, MapPin, Calendar, Users, 
  ChevronRight, ArrowRight, ShieldCheck, 
  Truck, Box, Zap, CreditCard, Info, Plus
} from 'lucide-react';

/**
 * 📦 KARGGO_BOOKING_ENGINE v1.1
 * Sector: CUSTOMER_ACQUISITION
 * Logic: Multi-step mission configuration with real-time quote generation.
 * Custom Logic: Automatic 2-person labor requirement for heavy inventory.
 */
const BookingEngine = () => {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    pickup: '',
    dropoff: '',
    items: [],
    movers: 2, 
    date: '',
    time: ''
  });

  const [quote, setQuote] = useState(null);

  // LOGIC: Detect heavy items to enforce the 2-person lift rule
  const checkHeavyItems = (itemList) => {
    const heavyKeywords = ['couch', 'sofa', 'bed', 'fridge', 'piano', 'desk'];
    const hasHeavy = itemList.some(item => 
      heavyKeywords.some(key => item.toLowerCase().includes(key))
    );
    if (hasHeavy && bookingData.movers < 2) {
      setBookingData(prev => ({ ...prev, movers: 2 }));
    }
  };

  const addItem = (item) => {
    const newList = [...bookingData.items, item];
    setBookingData({ ...bookingData, items: newList });
    checkHeavyItems(newList);
  };

  const calculateQuote = () => {
    const base = 85.00;
    const distanceFee = 15.00; 
    const laborFee = bookingData.movers * 45;
    const total = base + distanceFee + laborFee;
    
    setQuote({
      total: total.toFixed(2),
      labor: laborFee.toFixed(2),
      fees: distanceFee.toFixed(2)
    });
    setStep(4);
  };

  const nextStep = () => setStep(prev => prev + 1);

  return (
    <div style={styles.container}>
      {/* --- PROGRESS_TRACKER --- */}
      <div style={styles.progressBar}>
        {[1, 2, 3, 4].map(i => (
          <div key={i} style={{
            ...styles.progressStep,
            backgroundColor: step >= i ? '#39ff14' : '#111',
            boxShadow: step >= i ? '0 0 15px rgba(57, 255, 20, 0.3)' : 'none'
          }} />
        ))}
      </div>

      <div style={styles.engineCard}>
        {step === 1 && (
          <div style={styles.stepContent}>
            <div style={styles.stepHeader}>
              <MapPin size={24} color="#39ff14" />
              <h2 style={styles.stepTitle}>LOGISTICS_COORDINATES</h2>
            </div>
            <div style={styles.inputGroup}>
              <input 
                style={styles.input} 
                placeholder="ORIGIN_ADDRESS" 
                value={bookingData.pickup}
                onChange={(e) => setBookingData({...bookingData, pickup: e.target.value})}
              />
              <input 
                style={styles.input} 
                placeholder="DESTINATION_ADDRESS" 
                value={bookingData.dropoff}
                onChange={(e) => setBookingData({...bookingData, dropoff: e.target.value})}
              />
            </div>
            <button style={styles.nextBtn} onClick={nextStep} disabled={!bookingData.pickup || !bookingData.dropoff}>
              INITIALIZE_ROUTE <ArrowRight size={16} />
            </button>
          </div>
        )}

        {step === 2 && (
          <div style={styles.stepContent}>
            <div style={styles.stepHeader}>
              <Box size={24} color="#39ff14" />
              <h2 style={styles.stepTitle}>INVENTORY_INDEX</h2>
            </div>
            <div style={styles.itemGrid}>
              {['Couch', 'Bed', 'Desk', 'Boxes', 'Washer'].map(item => (
                <button key={item} style={styles.itemTag} onClick={() => addItem(item)}>
                  <Plus size={10} /> {item.toUpperCase()}
                </button>
              ))}
            </div>
            
            <div style={styles.selectedContainer}>
               {bookingData.items.map((it, idx) => (
                 <span key={idx} style={styles.activeItem}>{it}</span>
               ))}
            </div>

            <div style={styles.moverControl}>
              <div style={styles.moverLabel}>
                <Users size={16} color="#39ff14" />
                <span>AGENTS_REQUIRED</span>
              </div>
              <div style={styles.moverCounter}>
                <button onClick={() => setBookingData({...bookingData, movers: Math.max(1, bookingData.movers - 1)})}>-</button>
                <span>{bookingData.movers}</span>
                <button onClick={() => setBookingData({...bookingData, movers: bookingData.movers + 1})}>+</button>
              </div>
            </div>
            <button style={styles.nextBtn} onClick={nextStep}>CONFIRM_LABOR_LOAD</button>
          </div>
        )}

        {step === 3 && (
          <div style={styles.stepContent}>
            <div style={styles.stepHeader}>
              <Calendar size={24} color="#39ff14" />
              <h2 style={styles.stepTitle}>TEMPORAL_SLOT</h2>
            </div>
            <div style={styles.inputGroup}>
              <input type="date" style={styles.input} onChange={(e) => setBookingData({...bookingData, date: e.target.value})} />
              <select style={styles.input} onChange={(e) => setBookingData({...bookingData, time: e.target.value})}>
                <option value="">SELECT_TIME_WINDOW</option>
                <option>MORNING (08:00 - 12:00)</option>
                <option>AFTERNOON (12:00 - 16:00)</option>
                <option>EVENING (16:00 - 20:00)</option>
              </select>
            </div>
            <button style={{...styles.nextBtn, background: '#39ff14', color: '#000'}} onClick={calculateQuote}>
              GENERATE_MISSION_QUOTE <Zap size={16} />
            </button>
          </div>
        )}

        {step === 4 && quote && (
          <div style={styles.stepContent}>
            <div style={styles.quoteCard}>
              <div style={styles.quoteHeader}>
                <ShieldCheck size={32} color="#39ff14" />
                <div>
                  <div style={styles.quoteTotal}>${quote.total}</div>
                  <div style={styles.quoteSub}>GUARANTEED_MARKETPLACE_RATE</div>
                </div>
              </div>
              <div style={styles.quoteBreakdown}>
                <div style={styles.bRow}><span>BASE_TRANSPORT</span> <span>$85.00</span></div>
                <div style={styles.bRow}><span>LABOR ({bookingData.movers} AGENTS)</span> <span>${quote.labor}</span></div>
                <div style={styles.bRow}><span>MARKETPLACE_FEE</span> <span>${quote.fees}</span></div>
              </div>
              <div style={styles.insuranceNotice}>
                <Info size={14} color="#39ff14" />
                <span>ALL MISSIONS PROTECTED BY KARGGO_SHIELD</span>
              </div>
              <button style={styles.bookBtn} onClick={() => alert('Uplinking to Payment Gateway...')}>
                CONFIRM_MISSION <CreditCard size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: 'monospace' },
  progressBar: { display: 'flex', gap: '12px', marginBottom: '50px' },
  progressStep: { width: '45px', height: '3px', borderRadius: '2px', transition: '0.6s' },
  
  engineCard: { background: '#050505', border: '1px solid #111', borderRadius: '32px', width: '100%', maxWidth: '480px', padding: '40px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' },
  stepContent: { display: 'flex', flexDirection: 'column', gap: '25px' },
  stepHeader: { display: 'flex', alignItems: 'center', gap: '15px' },
  stepTitle: { fontSize: '18px', fontWeight: '900', letterSpacing: '3px', color: '#fff' },
  stepSub: { fontSize: '11px', color: '#444' },

  inputGroup: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: { background: '#000', border: '1px solid #111', padding: '18px', borderRadius: '14px', color: '#39ff14', fontSize: '12px', outline: 'none' },
  
  itemGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' },
  itemTag: { background: '#0a0a0a', border: '1px solid #111', color: '#eee', padding: '10px', borderRadius: '8px', fontSize: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' },
  selectedContainer: { display: 'flex', flexWrap: 'wrap', gap: '8px', minHeight: '30px' },
  activeItem: { fontSize: '9px', background: 'rgba(57, 255, 20, 0.1)', color: '#39ff14', padding: '4px 10px', borderRadius: '4px', border: '1px solid rgba(57, 255, 20, 0.2)' },

  moverControl: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0a0a0a', padding: '15px 20px', borderRadius: '16px', border: '1px solid #111' },
  moverLabel: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '11px', color: '#fff', fontWeight: 'bold' },
  moverCounter: { display: 'flex', alignItems: 'center', gap: '15px', color: '#fff' },
  
  nextBtn: { background: '#111', color: '#fff', border: 'none', padding: '20px', borderRadius: '16px', fontWeight: '900', fontSize: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', transition: '0.3s' },
  
  quoteCard: { display: 'flex', flexDirection: 'column', gap: '25px' },
  quoteHeader: { display: 'flex', alignItems: 'center', gap: '20px' },
  quoteTotal: { fontSize: '42px', fontWeight: '900', color: '#fff' },
  quoteSub: { fontSize: '9px', color: '#39ff14', letterSpacing: '1px' },
  quoteBreakdown: { borderTop: '1px solid #111', borderBottom: '1px solid #111', padding: '20px 0', display: 'flex', flexDirection: 'column', gap: '10px' },
  bRow: { display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#444', fontWeight: 'bold' },
  insuranceNotice: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '9px', color: '#333', fontWeight: 'bold' },
  bookBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '22px', borderRadius: '18px', fontWeight: '900', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px' }
};

export default BookingEngine;