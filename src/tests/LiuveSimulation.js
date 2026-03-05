import MissionController from '../logic/MissionController';
import EscrowEngine from '../logic/EscrowEngine';
import ClearanceService from '../services/ClearanceService';

/**
 * 🧪 MISSION_SIMULATOR: SECTOR_805_LIVE_TEST
 * Scenario: Customer orders a 'Large Sectional Couch' for a 15-mile delivery.
 */
const runLiveSimulation = () => {
  console.log("🚀 [SYSTEM_BOOT]: Initializing Sector 805 Network...");

  // 1. STEP: PARTNER CLEARANCE CHECK
  const partnerDocs = [
    { type: 'ID_GOVT', status: 'VERIFIED', expiryDate: '2027-01-01' },
    { type: 'INS_COMMERCIAL', status: 'VERIFIED', isCommercial: true, expiryDate: '2027-01-01' },
    { type: 'DRIVERS_LICENSE', status: 'VERIFIED', expiryDate: '2027-01-01' },
    { type: 'BG_CHECK_RESULT', status: 'VERIFIED', expiryDate: '2027-01-01' },
    { type: 'VEHICLE_REGISTRATION', status: 'VERIFIED', expiryDate: '2027-01-01' }
  ];

  if (!ClearanceService.canPartnerGoLive(partnerDocs)) {
    console.error("❌ [ERROR]: Partner lacks clearance. Mission Aborted.");
    return;
  }
  console.log("✅ [CLEARANCE]: Partner 'Titan_Hauling_LLC' is NOMINAL.");

  // 2. STEP: CUSTOMER REQUEST (THE COUCH RULE)
  console.log("🛋️ [REQUEST]: New Job - 'Large Sectional Couch' (15 Miles)");
  
  const missionSpecs = {
    distance: 15,
    weightClass: 'HEAVY', // Auto-detected by item 'Couch'
    laborType: 'FULL_SERVICE'
  };

  const settlement = MissionController.calculateMissionSettlement(
    missionSpecs.distance,
    missionSpecs.weightClass,
    missionSpecs.laborType
  );

  console.log(`🤖 [LOGIC]: Item is HEAVY. Crew Size assigned: ${settlement.crewSize} Titans.`);
  console.log(`💰 [QUOTE]: Total Quote: $${settlement.gross}`);

  // 3. STEP: MISSION TRANSITION (SIMULATING PROGRESS)
  let currentStatus = 'ASSIGNED';
  console.log(`📡 [STATUS]: Mission state changed to: ${currentStatus}`);

  // Simulate arrival and completion
  currentStatus = 'COMPLETED';
  console.log(`🏁 [STATUS]: Mission state changed to: ${currentStatus}`);

  // 4. STEP: THE 80/20 ESCROW PULSE
  const finalPayout = EscrowEngine.processFinalSettlement('K-90512', missionSpecs);

  console.log("--- FINAL SETTLEMENT REPORT ---");
  console.log(`💎 KARGGO_REVENUE (20%): $${finalPayout.settlement.karggoShare}`);
  console.log(`🚛 PARTNER_PAYOUT (80%): $${finalPayout.settlement.partnerShare}`);
  console.log(`🆔 TRANSACTION_ID: ${finalPayout.transactionId}`);
  console.log("-------------------------------");
  console.log("✨ [SUCCESS]: Network cycle complete.");
};

runLiveSimulation();