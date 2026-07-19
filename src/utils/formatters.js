export const featureLabels = {
  transmission: {
    automatic: 'Automatic',
    manual: 'Manual',
  },
  engine: {
    petrol: 'Petrol',
    diesel: 'Diesel',
    hybrid: 'Hybrid',
  },
  AC: 'AC',
  bathroom: 'Bathroom',
  kitchen: 'Kitchen',
  TV: 'TV',
  radio: 'Radio',
  refrigerator: 'Refrigerator',
  microwave: 'Microwave',
  gas: 'Gas',
  water: 'Water',
};

export const formLabels = {
  panelTruck: 'Panel truck',
  fullyIntegrated: 'Fully Integrated',
  alcove: 'Alcove',
};

export function formatPrice(price) {
  const formattedPrice = Number(price).toLocaleString('uk-UA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return `\u20AC${formattedPrice}`;
}

export function formatLocation(location = '') {
  const [country, city] = location.split(',').map((part) => part.trim());
  return city && country ? `${city}, ${country}` : location;
}

export function getCamperFeatures(camper) {
  if (!camper) return [];

  const features = [];

  if (camper.transmission) {
    features.push(featureLabels.transmission[camper.transmission]);
  }

  if (camper.engine) {
    features.push(featureLabels.engine[camper.engine]);
  }

  [
    'AC',
    'bathroom',
    'kitchen',
    'TV',
    'radio',
    'refrigerator',
    'microwave',
    'gas',
    'water',
  ].forEach((key) => {
    if (camper[key]) {
      features.push(featureLabels[key]);
    }
  });

  if (camper.form) {
    features.push(formLabels[camper.form] ?? camper.form);
  }

  return features;
}

export function getVehicleDetails(camper) {
  return [
    ['Form', formLabels[camper.form] ?? camper.form],
    ['Length', camper.length],
    ['Width', camper.width],
    ['Height', camper.height],
    ['Tank', camper.tank],
    ['Consumption', camper.consumption],
  ].filter(([, value]) => Boolean(value));
}
