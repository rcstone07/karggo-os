/**
 * 🛰️ PROXIMITY_ENGINE_v1.0
 * Purpose: Instant Helper matching within a specific 805 radius.
 */

const PROXIMITY_CONFIG = {
  INITIAL_RADIUS: 5, // Miles
  MAX_RADIUS: 15,    // Expand search if no immediate hits
  PING_INTERVAL: 30000 // 30 seconds
};

export const findReinforcements = (driverLocation, neededCount) => {
  // 1. Get all 'Active' and 'Unassigned' Helpers
  const availableHelpers = database.getAvailableHelpers('805_SECTOR');

  // 2. Filter by distance from Lead Driver
  const nearby = availableHelpers.filter(helper => {
    const distance = calculateDistance(driverLocation, helper.gps);
    return distance <= PROXIMITY_CONFIG.INITIAL_RADIUS;
  });

  // 3. Sort by "Scorecard" (Fastest response time first)
  const ranked = nearby.sort((a, b) => b.performanceScore - a.performanceScore);

  // 4. Send High-Priority Alerts to top X matches
  return ranked.slice(0, neededCount + 2); // Ping 2 extra for backup
};