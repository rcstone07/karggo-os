import React, { useState, useEffect } from 'react';
import { 
  Box, MapPin, Calendar, Users, 
  ArrowRight, Info, ShieldCheck, 
  Truck, Zap, CreditCard, Plus, Minus
} from 'lucide-react';

/**
 * 🛋️ CUSTOMER_MISSION_REQUEST
 * Feature: Dynamic Weight/Labor Calculation for Marketplace Aggregation.
 * Logic: Auto-assigns 2-person crews for heavy items (Couches/Safes).
 */
const CustomerPortal = () => {
  const [step, setStep] = useState(1);
  const [request, setRequest] = useState({
    item: 'Large Sectional Couch',
    weightClass: 'HEAVY',
    origin: '',
    destination: '',
    laborType: 'FULL_SERVICE', // vs 'SELF_HELP'
    crewSize: 2, // Auto-calculated based on item
    date: '2026-03-05'
  });

  const [quote, setQuote] = useState({
    base: 180.00,
    laborAddon: 45.00,
    total: 225.00
  });

  // Logic: 2 people required for Couches if user isn't helping
  useEffect(() => {
    if (request.item.toLowerCase().includes('couch') && request.laborType === 'FULL_SERVICE') {
      setRequest(prev => ({ ...prev, crewSize: 2 }));
      setQuote({ base: 180, laborAddon: 75, total: 255 });
    } else {
      setRequest(prev => ({ ...prev, crewSize: 1 }));
      setQuote({ base: 120, laborAddon: 0, total: 120 });
    }
  }, [request.item, request.laborType]);

  return (
    <div style={styles.container}>
      {/* --- STEP PROGRESSION --- */}
      <div style={styles.progressHeader}>
        {[1, 2, 3].map(i => (
          <div key={i} style={{
            ...styles.stepDot, 
            background: step >= i ? '#39ff14' : '#111',
            boxShadow: step >= i ? '0 0 10px #39ff14' : 'none'
          }} />
        ))}
        <span style={styles.stepLabel}>MISSION_PHASE: {step}/3</span>
      </div>

      <div style={styles.mainGrid}>
        {/* --- INPUT SECTION --- */}
        <div style={styles.inputPanel}>
          <h1 style={styles.title}>INITIATE_MISSION</h1>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>ASSET_TO_TRANSPORT</label>
            <div style={styles.inputWrap}>
                <Box size={16} color="#39ff14" />
                <input 
                  style={styles.input} 
                  value={request.item} 
                  onChange={(e) => setRequest({...request, item: e.target.value})}
                />
            </div>
          </div>

          <div style={styles.dualInput}>
            <div style={styles.formGroup}>
                <label style={styles.label}>ORIGIN_NODE</label>
                <div style={styles.inputWrap}>
                    <MapPin size={16} color="#444" />
                    <input style={styles.input} placeholder="ZIP_CODE/ADDR" />
                </div>
            </div>
            <div style={styles.formGroup}>
                <label style={styles.label}>DESTINATION_NODE</label>
                <div style={styles.inputWrap}>
                    <MapPin size={16} color="#39ff14" />
                    <input style={styles.input} placeholder="ZIP_CODE/ADDR" />
                </div>
            </div>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>LABOR_PROTOCOL</label>
            <div style={styles.toggleGrid}>
              <button 
                onClick={() => setRequest({...request, laborType: 'FULL_SERVICE'})}
                style={{...styles.toggleBtn, borderColor: request.laborType === 'FULL_SERVICE' ? '#39ff14' : '#111'}}
              >
                <Users size={16} /> FULL_SERVICE (2 TITANS)
              </button>
              <button 
                onClick={() => setRequest({...request, laborType: 'SELF_HELP'})}
                style={{...styles.toggleBtn, borderColor: request.laborType === 'SELF_HELP' ? '#39ff14' : '#111'}}
              >
                <Plus size={16} /> I WILL HELP (1 TITAN)
              </button>
            </div>
            <p style={styles.hint}><Info size={10}/> Couches automatically require 2 operatives for safety protocols.</p>
          </div>

          <button style={styles.primaryBtn} onClick={() => setStep(2)}>
            CALCULATE_LOGISTICS <ArrowRight size={18} />
          </button>
        </div>

        {/* --- LIVE QUOTE / SUMMARY --- */}
        <div style={styles.summaryPanel}>
          <div style={styles.summaryHeader}>MISSION_ESTIMATE</div>
          
          <div style={styles.quoteRow}>
              <span>BASE_TRANSPORT_FEE</span>
              <span>${quote.base.toFixed(2)}</span>
          </div>
          <div style={styles.quoteRow}>
              <span>LABOR_SURCHARGE ({request.crewSize}X)</span>
              <span>${quote.laborAddon.toFixed(2)}</span>
          </div>
          <div style={styles.divider} />
          <div style={styles.totalRow}>
              <div style={styles.totalLabel}>TOTAL_CREDITS</div>
              <div style={styles.totalValue}>${quote.total.toFixed(2)}</div>
          </div>

          <div style={styles.trustBox}>
            <ShieldCheck size={14} color="#39ff14" />
            <span>INSURED_BY_KARGGO_AGGREGATE_NETWORK</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { background: '#000', minHeight: '100vh', padding: '60px', color: '#fff', fontFamily: 'monospace' },
  progressHeader: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '60px' },
  stepDot: { width: '8px', height: '8px', borderRadius: '50%' },
  stepLabel: { fontSize: '10px', color: '#444', letterSpacing: '2px', fontWeight: 'bold' },
  
  mainGrid: { display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '60px', maxWidth: '1200px', margin: '0 auto' },
  inputPanel: { background: '#050505', border: '1px solid #111', padding: '50px', borderRadius: '32px' },
  title: { fontSize: '28px', fontWeight: '900', letterSpacing: '5px', marginBottom: '40px' },
  
  formGroup: { marginBottom: '30px' },
  label: { display: 'block', fontSize: '10px', color: '#222', fontWeight: 'bold', letterSpacing: '2px', marginBottom: '15px' },
  inputWrap: { background: '#000', border: '1px solid #111', borderRadius: '12px', display: 'flex', alignItems: 'center', padding: '15px 20px', gap: '15px' },
  input: { background: 'transparent', border: 'none', color: '#39ff14', fontSize: '14px', outline: 'none', width: '100%', fontWeight: 'bold' },
  
  dualInput: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' },
  toggleGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' },
  toggleBtn: { background: '#000', border: '1px solid #111', padding: '18px', borderRadius: '12px', color: '#eee', fontSize: '10px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', transition: '0.2s' },
  hint: { fontSize: '9px', color: '#444', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '8px' },
  
  primaryBtn: { width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '20px', borderRadius: '14px', fontWeight: '900', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', marginTop: '20px', boxShadow: '0 0 20px rgba(57, 255, 20, 0.2)' },
  
  summaryPanel: { background: '#0a0a0a', border: '1px solid #111', padding: '40px', borderRadius: '32px', alignSelf: 'start' },
  summaryHeader: { fontSize: '12px', fontWeight: '900', letterSpacing: '3px', color: '#444', marginBottom: '30px', borderBottom: '1px solid #111', paddingBottom: '15px' },
  quoteRow: { display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#888', marginBottom: '15px', fontWeight: 'bold' },
  divider: { height: '1px', background: '#111', margin: '20px 0' },
  totalRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontSize: '12px', fontWeight: 'bold', color: '#fff' },
  totalValue: { fontSize: '32px', fontWeight: '900', color: '#39ff14' },
  trustBox: { marginTop: '40px', background: 'rgba(57, 255, 20, 0.05)', padding: '15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '9px', fontWeight: 'bold', color: '#39ff14', border: '1px solid rgba(57, 255, 20, 0.1)' }
};

export default CustomerPortal;