import React, { useState } from 'react';
import { 
  Plus, Minus, Package, Bed, 
  Tv, Sofa, Coffee, Trash2, 
  ChevronRight, Info, Box
} from 'lucide-react';

/**
 * 🛰️ INVENTORY_COMMAND v1.0
 * The "Pinnacle" logic for calculating Mission Scale.
 */
const InventoryCommand = ({ onFinalize }) => {
  const [items, setItems] = useState([
    { id: '1', name: 'Sectional Couch', category: 'LIVING', cuFt: 60, qty: 1 },
    { id: '2', name: 'King Bed', category: 'BEDROOM', cuFt: 70, qty: 0 },
    { id: '3', name: 'Standard Box', category: 'MISC', cuFt: 3, qty: 0 }
  ]);

  const updateQty = (id, delta) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
    ));
  };

  const totalCuFt = items.reduce((acc, item) => acc + (item.cuFt * item.qty), 0);
  
  // ⚡ 2026 LOGISTICS ENGINE: Determining Asset Tier
  const getRequiredAsset = () => {
    if (totalCuFt === 0) return "WAITING_FOR_DATA";
    if (totalCuFt < 80) return "TITAN_SOLO (SPRINTER)";
    if (totalCuFt < 400) return "TITAN_DUO (16ft BOX)";
    return "TITAN_CORP (26ft + CREW)";
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.sectorTag}>VENTURA_SECTOR // INVENTORY</div>
        <h1 style={styles.title}>MISSION_MANIFEST</h1>
        <p style={styles.sub}>Check off items to calculate instantaneous logistics requirements.</p>
      </header>

      {/* --- LIVE PAYLOAD TRACKER --- */}
      <div style={styles.payloadCard}>
        <div style={styles.payloadHeader}>
          <span>CURRENT_PAYLOAD_VOLUME</span>
          <Box size={14} color="#39ff14" />
        </div>
        <div style={styles.volumeDisplay}>
          {totalCuFt} <span style={styles.unit}>CU_FT</span>
        </div>
        <div style={styles.assetBadge}>
          REQUIRED_ASSET: <span style={{color: '#39ff14'}}>{getRequiredAsset()}</span>
        </div>
      </div>

      {/* --- ITEM SELECTOR --- */}
      <div style={styles.itemList}>
        {items.map((item) => (
          <div key={item.id} style={styles.itemRow}>
            <div style={styles.itemInfo}>
              <div style={styles.itemIcon}>
                {item.name.includes('Couch') ? <Sofa size={18} /> : 
                 item.name.includes('Bed') ? <Bed size={18} /> : <Package size={18} />}
              </div>
              <div>
                <p style={styles.itemName}>{item.name}</p>
                <p style={styles.itemSub}>{item.cuFt} CU_FT</p>
              </div>
            </div>
            
            <div style={styles.controls}>
              <button style={styles.btn} onClick={() => updateQty(item.id, -1)}><Minus size={14} /></button>
              <span style={styles.qty}>{item.qty}</span>
              <button style={styles.btn} onClick={() => updateQty(item.id, 1)}><Plus size={14} /></button>
            </div>
          </div>
        ))}
      </div>

      {/* --- QUICK ADD CATEGORIES --- */}
      <div style={styles.quickAdd}>
         <button style={styles.addTab}>+ LIVING</button>
         <button style={styles.addTab}>+ KITCHEN</button>
         <button style={styles.addTab}>+ OFFICE</button>
      </div>

      {/* --- FINAL ACTION --- */}
      <div style={styles.footerAction}>
        <div style={styles.guarantee}>
           <Info size={10} /> Precision pricing based on Karggo Corp Volume Standards.
        </div>
        <button 
          style={{
            ...styles.launchBtn,
            opacity: totalCuFt > 0 ? 1 : 0.3,
            cursor: totalCuFt > 0 ? 'pointer' : 'not-allowed'
          }}
          disabled={totalCuFt === 0}
          onClick={onFinalize}
        >
          GENERATE_INSTANT_QUOTE <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: { backgroundColor: '#000', minHeight: '100vh', color: '#fff', fontFamily: 'monospace', padding: '40px 20px', paddingBottom: '140px' },
  header: { marginBottom: '30px' },
  sectorTag: { fontSize: '8px', color: '#39ff14', letterSpacing: '2px', marginBottom: '8px' },
  title: { fontSize: '26px', fontWeight: '900', letterSpacing: '2px', margin: 0 },
  sub: { fontSize: '10px', color: '#444', marginTop: '5px' },

  payloadCard: { background: 'linear-gradient(180deg, #080808 0%, #000 100%)', border: '1px solid #111', padding: '25px', borderRadius: '24px', marginBottom: '30px', textAlign: 'center' },
  payloadHeader: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', fontSize: '9px', color: '#444', letterSpacing: '1px', marginBottom: '15px' },
  volumeDisplay: { fontSize: '48px', fontWeight: '900', color: '#fff' },
  unit: { fontSize: '14px', color: '#39ff14' },
  assetBadge: { marginTop: '15px', fontSize: '10px', color: '#444', fontWeight: 'bold' },

  itemList: { display: 'flex', flexDirection: 'column', gap: '10px' },
  itemRow: { background: '#050505', border: '1px solid #0f0f0f', padding: '15px 20px', borderRadius: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  itemInfo: { display: 'flex', alignItems: 'center', gap: '15px' },
  itemIcon: { color: '#39ff14' },
  itemName: { fontSize: '13px', fontWeight: 'bold', margin: 0 },
  itemSub: { fontSize: '9px', color: '#222', margin: 0 },

  controls: { display: 'flex', alignItems: 'center', gap: '15px', background: '#000', padding: '8px 15px', borderRadius: '12px', border: '1px solid #111' },
  btn: { background: 'none', border: 'none', color: '#39ff14', cursor: 'pointer' },
  qty: { fontSize: '14px', fontWeight: 'bold', width: '20px', textAlign: 'center' },

  quickAdd: { display: 'flex', gap: '10px', marginTop: '20px', overflowX: 'auto', paddingBottom: '10px' },
  addTab: { background: '#080808', border: '1px solid #111', color: '#444', fontSize: '9px', padding: '8px 15px', borderRadius: '10px', whiteSpace: 'nowrap' },

  footerAction: { position: 'fixed', bottom: '30px', left: '20px', right: '20px', display: 'flex', flexDirection: 'column', gap: '15px' },
  guarantee: { textAlign: 'center', fontSize: '8px', color: '#222', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' },
  launchBtn: { background: '#39ff14', color: '#000', border: 'none', padding: '22px', borderRadius: '20px', fontWeight: '900', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', boxShadow: '0 0 30px rgba(57,255,20,0.2)' }
};

export default InventoryCommand;