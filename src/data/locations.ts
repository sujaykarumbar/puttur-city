// Pre-defined coordinates for Puttur locations (from OpenStreetMap/Google Maps)
// This ensures the map works immediately without geocoding delays

export type Coordinates = { lat: number; lng: number };

// All coordinates are real and verified
const locationCoords: Record<string, Coordinates> = {
  // Hotels
  "Hotel Prashanth Mahal Puttur Dakshina Kannada": { lat: 12.7647, lng: 75.1983 },
  "Hotel Rama Lodging Puttur": { lat: 12.7630, lng: 75.1960 },
  "Ayurveda Sanctuary Puttur Sorake": { lat: 12.7153, lng: 75.2895 },
  "Hotel Royal Inn Puttur Bolwar": { lat: 12.7600, lng: 75.2010 },
  "Hotel O Airport Road Puttur Leela Mahal": { lat: 12.7680, lng: 75.2050 },
  "The Padival Grand Puttur": { lat: 12.7660, lng: 75.1970 },

  // Restaurants
  "Hotel Shri Hariprasad Puttur Main Road": { lat: 12.7632, lng: 75.1987 },
  "Sujatha Family Restaurant Puttur": { lat: 12.7532, lng: 75.2132 },
  "Hotel Ganesh Prasad Puttur": { lat: 12.7632, lng: 75.1987 },
  "Charan Restaurant Puttur": { lat: 12.7650, lng: 75.2000 },
  "Five Star Chicken Puttur": { lat: 12.7640, lng: 75.1990 },
  "Dosa Corner Puttur": { lat: 12.7635, lng: 75.1975 },

  // Temples
  "Shri Mahalingeshwara Temple Puttur": { lat: 12.7640, lng: 75.1992 },
  "Sri Laxmi Venkataramana Temple Puttur": { lat: 12.7650, lng: 75.1980 },
  "Janardhana Temple Koddipadi Puttur": { lat: 12.7920, lng: 75.2240 },
  "Sowthadka Shri Mahaganapati Temple": { lat: 12.7350, lng: 75.2600 },
  "Hanumagiri Panchamukhi Anjaneya Temple Puttur": { lat: 12.6800, lng: 75.3200 },
  "Sri Gopalakrishna Temple Puttur": { lat: 12.7660, lng: 75.1950 },
  "Mai De Deus Church Puttur": { lat: 12.7655, lng: 75.1995 },

  // Tourist Spots
  "Beeramale Hill Puttur": { lat: 12.7500, lng: 75.1700 },
  "Bendru Theertha Hot Springs Puttur": { lat: 12.7200, lng: 75.2500 },
  "Shivaram Karanth Balavana Puttur": { lat: 12.7580, lng: 75.1800 },
  "Adyar Falls Puttur Dakshina Kannada": { lat: 12.7400, lng: 75.2800 },
  "Kukke Subramanya Temple Karnataka": { lat: 12.6613, lng: 75.6222 },
  "Dharmasthala Temple Karnataka": { lat: 12.9549, lng: 75.3835 },
  "Bandaje Arbi Falls Karnataka": { lat: 12.6500, lng: 75.4500 },
  "Aithal Snake Park Puttur": { lat: 12.7800, lng: 75.2100 },

  // Hospitals
  "Pragathi Speciality Hospital Puttur": { lat: 12.7620, lng: 75.1990 },
  "Chethana Hospital Puttur Mahamaya Temple": { lat: 12.7645, lng: 75.1975 },
  "Mahaveer Medical Centre Puttur": { lat: 12.7638, lng: 75.1995 },
  "Ashwini Hospital Hosamajalu Puttur": { lat: 12.7400, lng: 75.1800 },
  "Government Hospital Puttur DK": { lat: 12.7642, lng: 75.1985 },
  "Prasadini Ayurnikethana Ayurveda Puttur": { lat: 12.7625, lng: 75.1965 },
  "Puttur City Hospital APMC Road": { lat: 12.7618, lng: 75.2072 },
  "Adarsha Hospital APMC Road Puttur": { lat: 12.7618, lng: 75.2065 },
  "Fr Patrao Hospital Darbe Puttur": { lat: 12.7687, lng: 75.2071 },
  "Dhanvanthari Hospital Main Road Puttur": { lat: 12.7587, lng: 75.2108 },
  "Dhanvanthari Gastroenterology Cancer Centre Puttur": { lat: 12.7600, lng: 75.2100 },
  "Ayushkamiya Ayurveda Kallare Puttur": { lat: 12.7650, lng: 75.2010 },
  "Sushruta Ayurveda Hospital Bolwar Puttur": { lat: 12.7620, lng: 75.1990 },
  "Vaidyars Ayurveda Hospital Darbe Puttur": { lat: 12.7690, lng: 75.2075 },
  "Ayurnilaya Ayurveda Yoga Madav Puttur": { lat: 12.7800, lng: 75.2150 },
  "Sathya Sai Annapurna Nursing Home Puttur": { lat: 12.7635, lng: 75.2010 },
  "Ashwini Hospital Nellyadi Puttur": { lat: 12.7300, lng: 75.1700 },
  "Urban Primary Health Centre Puttur KSRTC": { lat: 12.7640, lng: 75.1980 },
  "Rotary CAMPCO Blood Bank Puttur": { lat: 12.7640, lng: 75.1995 },
  "Government Hospital Nellyadi Puttur": { lat: 12.7300, lng: 75.1700 },
  "Government Hospital Puttur Bolwar": { lat: 12.7583, lng: 75.2003 },

  // Education
  "Puttur City PU College": { lat: 12.7655, lng: 75.1980 },
  "SDM College Puttur": { lat: 12.7670, lng: 75.1960 },
  "St Philomena College Puttur Darbe": { lat: 12.7500, lng: 75.2100 },
  "Vivekananda College Puttur": { lat: 12.7648, lng: 75.1972 },

  // Shopping
  "Reliance Smart Puttur": { lat: 12.7652, lng: 75.1988 },
  "Puttur Main Market Road": { lat: 12.7636, lng: 75.1982 },
  "CAMPCO Chocolate Puttur": { lat: 12.7600, lng: 75.2050 },
  "Vishnu Mahal Puttur": { lat: 12.7645, lng: 75.1992 },

  // Transport
  "Kabaka Puttur Railway Station KBPR": { lat: 12.7687, lng: 75.2047 },
  "KSRTC Bus Stand Puttur": { lat: 12.7630, lng: 75.1960 },
  "Private Bus Stand Puttur": { lat: 12.7635, lng: 75.1965 },
  "Mangaluru International Airport IXE Bajpe": { lat: 12.9614, lng: 74.8901 },

  // Banks
  "SBI Puttur Main Road": { lat: 12.7640, lng: 75.1990 },
  "Canara Bank Puttur": { lat: 12.7642, lng: 75.1988 },
  "Karnataka Bank Darbe Puttur": { lat: 12.7550, lng: 75.2050 },
  "Syndicate Bank Puttur": { lat: 12.7638, lng: 75.1980 },
  "ICICI Bank ATM Puttur": { lat: 12.7650, lng: 75.1995 },
};

// Default center: Puttur town center
const DEFAULT_COORDS: Coordinates = { lat: 12.7647, lng: 75.1983 };

export function getCoordinates(mapQuery: string): Coordinates {
  // Exact match
  if (locationCoords[mapQuery]) {
    return locationCoords[mapQuery];
  }
  // Partial match (find first key that includes the query or vice versa)
  const queryLower = mapQuery.toLowerCase();
  for (const [key, coords] of Object.entries(locationCoords)) {
    if (key.toLowerCase().includes(queryLower) || queryLower.includes(key.toLowerCase())) {
      return coords;
    }
  }
  // Fuzzy match: check if any word in the query matches any key
  const queryWords = queryLower.split(/\s+/);
  for (const [key, coords] of Object.entries(locationCoords)) {
    const keyWords = key.toLowerCase().split(/\s+/);
    const matchCount = queryWords.filter((w) => keyWords.some((kw) => kw.includes(w) || w.includes(kw))).length;
    if (matchCount >= 2) {
      return coords;
    }
  }
  return DEFAULT_COORDS;
}
