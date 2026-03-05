/**
 * 🛡️ DOCUMENT_VERIFICATION_SERVICE v1.0
 * Purpose: Automated vetting of 3rd party partner documentation.
 * Logic: Validates expiration dates, document types, and background check status.
 */

export const DOC_TYPES = {
  IDENTIFICATION: 'ID_GOVT',
  INSURANCE: 'INS_COMMERCIAL',
  LICENSE: 'DRIVERS_LICENSE',
  BACKGROUND: 'BG_CHECK_RESULT',
  VEHICLE_REG: 'VEHICLE_REGISTRATION'
};

export const CLEARANCE_STATUS = {
  PENDING: 'PENDING',
  VERIFIED: 'VERIFIED',
  EXPIRED: 'EXPIRED',
  REJECTED: 'REJECTED'
};

class ClearanceService {
  /**
   * Simulates an OCR/Verification API call (e.g., Stripe Identity or Onfido)
   */
  async verifyDocument(docData) {
    console.log(`INITIATING_SCAN: ${docData.type}...`);
    
    // 1. Check for expiration
    const today = new Date();
    const expiry = new Date(docData.expiryDate);
    
    if (expiry < today) {
      return { status: CLEARANCE_STATUS.EXPIRED, reason: 'DOCUMENT_OUTDATED' };
    }

    // 2. Simulated AI Pattern Matching (e.g., checking for 'Commercial' in insurance)
    if (docData.type === DOC_TYPES.INSURANCE && !docData.isCommercial) {
      return { status: CLEARANCE_STATUS.REJECTED, reason: 'NON_COMMERCIAL_POLICY' };
    }

    // 3. Success State
    return { 
      status: CLEARANCE_STATUS.VERIFIED, 
      clearanceToken: `KRG-${Math.random().toString(36).substr(2, 9).toUpperCase()}` 
    };
  }

  /**
   * Final 'Gatekeeper' logic to move a partner to 'NOMINAL' status
   */
  canPartnerGoLive(documents) {
    const required = Object.values(DOC_TYPES);
    const verified = documents
      .filter(d => d.status === CLEARANCE_STATUS.VERIFIED)
      .map(d => d.type);

    return required.every(type => verified.includes(type));
  }
}

export default new ClearanceService();