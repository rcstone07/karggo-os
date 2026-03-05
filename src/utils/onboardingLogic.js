export const WORKFORCE_CATEGORIES = {
  FLEET_PARTNER: {
    id: 'FP',
    label: 'FLEET_PARTNER',
    description: 'Local Moving Companies (Multiple Trucks)',
    color: '#39ff14',
    requiresDOT: true,
    minLiftCapacity: 500,
  },
  INDEPENDENT_DRIVER: {
    id: 'ID',
    label: 'INDIE_DRIVER',
    description: 'Owner-Operators (Single Truck/Van)',
    color: '#00ccff',
    requiresDOT: false,
    minLiftCapacity: 75,
  },
  TITAN_HELPER: {
    id: 'TH',
    label: 'TITAN_HELPER',
    description: 'Labor Only (No Vehicle)',
    color: '#ffaa00',
    requiresDOT: false,
    minLiftCapacity: 75,
  }
};

export const assignWorkforceCategory = (data) => {
  if (!data.hasVehicle) {
    return WORKFORCE_CATEGORIES.TITAN_HELPER;
  }

  if (data.isFleetOwner || data.numberOfVehicles > 1) {
    return WORKFORCE_CATEGORIES.FLEET_PARTNER;
  }

  return WORKFORCE_CATEGORIES.INDEPENDENT_DRIVER;
};

export const generateKarggoID = (categoryCode) => {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `KRG-${categoryCode}-${randomNum}`;
};