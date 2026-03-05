import React, { useState } from 'react';
import { Package, MapPin, Navigation, DollarSign, Shield, Zap, ChevronRight } from 'lucide-react';
import axios from 'axios';

/**
 * 🛰️ KARGGO CUSTOMER PORTAL v1.0
 * Feature: Instant Quote & Mission Deployment
 */
const CustomerBooking = ({ onBookingComplete }) => {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    itemDescription: '',
    pickupAddress: '',
    dropoffAddress: '',
    estimatedWeight: 150,
    totalPrice: 0
  });

  const generateQuote = () => {
    // 🧠 Sector 805 Algorithm: Base $40 + $1.50/lb (Simplified for Demo)
    const price = 40 + (bookingData.estimatedWeight * 0.5);
    setBookingData({ ...bookingData, totalPrice: price });
    setStep(2);
  };

  const deployMission = async () => {
    try {
      // 🚀 Dispatch to Backend Settlement Ledger
      const payload = {
        ...bookingData,
        ownerFullName: "Valued Customer",
        status: 'ESCROW_LOCKED', // Funds "captured" on booking
        partnerPayout: bookingData.totalPrice * 0.75, // Pre-calculate Titan take
        territory: 'SECTOR_805'
      };

      await axios.post('http://localhost:8081/api/admin/create-job', payload);
      alert("MISSION_DEPLOYED: Cargo is now live on Titan Radar.");
      setStep(1);
      if (onBookingComplete) onBookingComplete();
    } catch (err) {
      console.error("DEPLOYMENT_FAILURE", err);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <Zap size={20} color="#39ff14" fill="#39ff14" />
        <h2 style={styles.title}>DEPLOY_CARGO</h2>
      </div>

      {step === 1 ? (
        <div style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>WHAT_ARE_WE_MOVING?</label>
            <div style={styles.inputWrapper}>
              <Package size={18} color="#444" />
              <input 
                style={styles.input} 
                placeholder="e.g. Mid-Century Sofa" 
                onChange={(e) => setBookingData({...bookingData, itemDescription: e.target.value})}
              />
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>PICKUP_COORDINATES</label>
            <div style={styles.inputWrapper}>
              <MapPin size={18} color="#444" />
              <input 
                style={styles.input} 
                placeholder="Street Address" 
                onChange={(e) => setBookingData({...bookingData, pickupAddress: e.target.value})}
              />
            </div>
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>ESTIMATED_WEIGHT_(LBS)</label>
            <input 
              type="range" min="50" max="500" step="50"
              style={styles.slider}
              onChange={(e) => setBookingData({...bookingData, estimatedWeight: parseInt(e.target.value)})}
            />
            <div style={styles.weightDisplay}>{bookingData.estimatedWeight} LBS</div>
          </div>

          <button style={styles.primaryBtn} onClick={generateQuote}>
            GENERATE_QUOTE <ChevronRight size={20} />
          </button>
        </div>
      ) : (
        <div style={styles.quoteCard}>
          <div style={styles.priceHeader}>
            <span style={styles.quoteLabel}>GUARANTEED_TOTAL</span>
            <h1 style={styles.priceText}>${bookingData.totalPrice.toFixed(2)}</h1>
          </div>

          <div style={styles.protectionBox}>
            <Shield size={20} color="#39ff14" />
            <div>
              <p style={styles.protectTitle}>KARGGO_ESCROW_PROTECT</p>
              <p style={styles.protectText}>Funds held securely until delivery confirmation.</p>
            </div>
          </div>

          <button style={styles.deployBtn} onClick={deployMission}>
            CONFIRM_&_DEPLOY_MISSION
          </button>
          <button style={styles.backBtn} onClick={() => setStep(1)}>REVISE_MANIFEST</button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { padding: '30px', backgroundColor: '#000', minHeight: '100vh', fontFamily: 'monospace', color: '#fff' },
  header: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '40px' },
  title: { fontSize: '14px', letterSpacing: '3px', margin: 0 },
  form: { display: 'flex', flexDirection: 'column', gap: '25px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '10px' },
  label: { fontSize: '10px', color: '#444', letterSpacing: '1px' },
  inputWrapper: { display: 'flex', alignItems: 'center', gap: '12px', background: '#0a0a0a', border: '1px solid #1a1a1a', padding: '15px', borderRadius: '15px' },
  input: { background: 'transparent', border: 'none', color: '#fff', outline: 'none', width: '100%', fontSize: '14px' },
  slider: { width: '100%', accentColor: '#39ff14', margin: '10px 0' },
  weightDisplay: { textAlign: 'center', fontSize: '18px', fontWeight: 'bold', color: '#39ff14' },
  primaryBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '20px', borderRadius: '18px', fontWeight: '900', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginTop: '20px', cursor: 'pointer' },
  quoteCard: { background: '#0a0a0a', border: '1px solid #1a1a1a', padding: '30px', borderRadius: '24px', textAlign: 'center' },
  quoteLabel: { fontSize: '10px', color: '#444' },
  priceText: { fontSize: '48px', color: '#39ff14', margin: '15px 0' },
  protectionBox: { display: 'flex', alignItems: 'center', gap: '15px', background: 'rgba(57, 255, 20, 0.05)', padding: '15px', borderRadius: '12px', textAlign: 'left', marginBottom: '30px' },
  protectTitle: { fontSize: '11px', color: '#39ff14', fontWeight: 'bold', margin: 0 },
  protectText: { fontSize: '9px', color: '#666', margin: '4px 0' },
  deployBtn: { width: '100%', padding: '20px', background: '#39ff14', color: '#000', border: 'none', borderRadius: '15px', fontWeight: 'bold', fontSize: '14px' },
  backBtn: { background: 'transparent', border: 'none', color: '#444', marginTop: '15px', fontSize: '11px', cursor: 'pointer' }
};

export default CustomerBooking;