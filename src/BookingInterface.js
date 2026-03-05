import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, MapPin, Calendar, CreditCard, Info, Truck } from 'lucide-react';

const BookingInterface = () => {
  const [order, setOrder] = useState({
    itemDescription: '',
    estimatedWeight: 50,
    customerHelping: false,
    pickupAddress: '',
    dropoffAddress: ''
  });

  const [quote, setQuote] = useState({ total: 0, needsTwo: false });

  // 🛰️ DYNAMIC PRICING ENGINE (Client-Side Preview)
  useEffect(() => {
    const calculatePreview = () => {
      let base = 85.00;
      const isCouch = order.itemDescription.toLowerCase().includes('couch');
      const isHeavy = order.estimatedWeight > 100;
      const needsTwo = (isCouch || isHeavy) && !order.customerHelping;
      
      let total = needsTwo ? base + 60.00 : base;
      
      // Basic Surge Simulation (Weekend/Month End)
      const now = new Date();
      if ([0, 5, 6].includes(now.getDay())) total *= 1.15;
      if ([1, 30, 31].includes(now.getDate())) total *= 1.25;

      setQuote({ total: total.toFixed(2), needsTwo });
    };
    calculatePreview();
  }, [order]);

  const handleBook = async () => {
    try {
      const res = await axios.get('http://localhost:8081/api/admin/simulate-mission');
      alert(`MISSION_ACCEPTED: #${res.data.mission.id.substring(0,8)} is now in the Escrow Queue.`);
    } catch (err) {
      console.error("UPLINK_ERROR");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>NEW_MISSION_REQUEST</h2>
        
        {/* 📦 ITEM SPECS */}
        <div style={styles.inputGroup}>
          <label style={styles.label}><Package size={14}/> ITEM_DESCRIPTION</label>
          <input 
            style={styles.input}
            placeholder="e.g. Leather Sectional Couch"
            onChange={(e) => setOrder({...order, itemDescription: e.target.value})}
          />
        </div>

        <div style={styles.inputGroup}>
          <label style={styles.label}><Info size={14}/> EST_WEIGHT (LBS)</label>
          <input 
            type="number"
            style={styles.input}
            value={order.estimatedWeight}
            onChange={(e) => setOrder({...order, estimatedWeight: e.target.value})}
          />
        </div>

        {/* 📍 GEOLOCATION */}
        <div style={styles.inputGroup}>
          <label style={styles.label}><MapPin size={14}/> PICKUP_ADDRESS</label>
          <input style={styles.input} placeholder="Sector 805 Origin" />
        </div>

        {/* 🦾 THE COUCH RULE TOGGLE */}
        <div style={styles.toggleRow}>
          <span>I will help the driver lift</span>
          <input 
            type="checkbox" 
            onChange={(e) => setOrder({...order, customerHelping: e.target.checked})}
          />
        </div>

        {/* 💸 THE DYNAMIC QUOTE */}
        <div style={styles.quoteBox}>
          <div style={styles.quoteHeader}>ESTIMATED_SETTLEMENT</div>
          <div style={styles.price}>${quote.total}</div>
          {quote.needsTwo && (
            <div style={styles.tag}>🛡️ 2-MAN_SQUAD_ENFORCED</div>
          )}
        </div>

        <button style={styles.bookBtn} onClick={handleBook}>
          CONFIRM_MISSION_LOCK <Truck size={18} />
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: { backgroundColor: '#000', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', color: '#fff' },
  card: { background: '#0a0a0a', border: '1px solid #1a1a1a', padding: '40px', borderRadius: '20px', width: '400px' },
  title: { fontSize: '18px', letterSpacing: '2px', marginBottom: '30px', color: '#39ff14' },
  inputGroup: { marginBottom: '20px' },
  label: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '10px', color: '#666', marginBottom: '8px' },
  input: { width: '100%', background: '#111', border: '1px solid #222', padding: '12px', borderRadius: '8px', color: '#fff', outline: 'none' },
  toggleRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: '#aaa', margin: '20px 0' },
  quoteBox: { background: '#111', padding: '20px', borderRadius: '12px', textAlign: 'center', marginBottom: '30px', border: '1px dashed #333' },
  quoteHeader: { fontSize: '10px', color: '#666', marginBottom: '10px' },
  price: { fontSize: '32px', fontWeight: 'bold', color: '#39ff14' },
  tag: { fontSize: '9px', background: 'rgba(57,255,20,0.1)', color: '#39ff14', padding: '4px 8px', borderRadius: '4px', marginTop: '10px', display: 'inline-block' },
  bookBtn: { width: '100%', background: '#39ff14', color: '#000', border: 'none', padding: '15px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }
};

export default BookingInterface;