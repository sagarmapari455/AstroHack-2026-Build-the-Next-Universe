// Vedic Astrology Calculation Engine & Data Reference

export const ZODIAC_SIGNS = [
  { id: 1, name: 'Aries', sanskrit: 'Mesha', lord: 'Mars', element: 'Fire', symbol: '♈', color: '#EF4444' },
  { id: 2, name: 'Taurus', sanskrit: 'Vrishabha', lord: 'Venus', element: 'Earth', symbol: '♉', color: '#10B981' },
  { id: 3, name: 'Gemini', sanskrit: 'Mithuna', lord: 'Mercury', element: 'Air', symbol: '♊', color: '#F59E0B' },
  { id: 4, name: 'Cancer', sanskrit: 'Karka', lord: 'Moon', element: 'Water', symbol: '♋', color: '#60A5FA' },
  { id: 5, name: 'Leo', sanskrit: 'Simha', lord: 'Sun', element: 'Fire', symbol: '♌', color: '#F97316' },
  { id: 6, name: 'Virgo', sanskrit: 'Kanya', lord: 'Mercury', element: 'Earth', symbol: '♍', color: '#84CC16' },
  { id: 7, name: 'Libra', sanskrit: 'Tula', lord: 'Venus', element: 'Air', symbol: '♎', color: '#EC4899' },
  { id: 8, name: 'Scorpio', sanskrit: 'Vrishchika', lord: 'Mars', element: 'Water', symbol: '♏', color: '#DC2626' },
  { id: 9, name: 'Sagittarius', sanskrit: 'Dhanu', lord: 'Jupiter', element: 'Fire', symbol: '♐', color: '#8B5CF6' },
  { id: 10, name: 'Capricorn', sanskrit: 'Makara', lord: 'Saturn', element: 'Earth', symbol: '♑', color: '#64748B' },
  { id: 11, name: 'Aquarius', sanskrit: 'Kumbha', lord: 'Saturn', element: 'Air', symbol: '♒', color: '#06B6D4' },
  { id: 12, name: 'Pisces', sanskrit: 'Meena', lord: 'Jupiter', element: 'Water', symbol: '♓', color: '#3B82F6' },
];

export const NAKSHATRAS = [
  { id: 1, name: 'Ashwini', lord: 'Ketu', deity: 'Ashwini Kumaras', symbol: "Horse's Head", rashi: 'Aries', gana: 'Deva', yoni: 'Horse' },
  { id: 2, name: 'Bharani', lord: 'Venus', deity: 'Yama', symbol: 'Yoni / Vagina', rashi: 'Aries', gana: 'Manushya', yoni: 'Elephant' },
  { id: 3, name: 'Krittika', lord: 'Sun', deity: 'Agni', symbol: 'Razor / Flame', rashi: 'Aries/Taurus', gana: 'Rakshasa', yoni: 'Sheep' },
  { id: 4, name: 'Rohini', lord: 'Moon', deity: 'Brahma', symbol: 'Chariot / Cart', rashi: 'Taurus', gana: 'Manushya', yoni: 'Serpent' },
  { id: 5, name: 'Mrigashira', lord: 'Mars', deity: 'Soma', symbol: "Deer's Head", rashi: 'Taurus/Gemini', gana: 'Deva', yoni: 'Serpent' },
  { id: 6, name: 'Ardra', lord: 'Rahu', deity: 'Rudra', symbol: 'Teardrop / Jewel', rashi: 'Gemini', gana: 'Manushya', yoni: 'Dog' },
  { id: 7, name: 'Punarvasu', lord: 'Jupiter', deity: 'Aditi', symbol: 'Bow & Quiver', rashi: 'Gemini/Cancer', gana: 'Deva', yoni: 'Cat' },
  { id: 8, name: 'Pushya', lord: 'Saturn', deity: 'Brihaspati', symbol: "Cow's Udder / Flower", rashi: 'Cancer', gana: 'Deva', yoni: 'Goat' },
  { id: 9, name: 'Ashlesha', lord: 'Mercury', deity: 'Nagas', symbol: 'Coiled Snake', rashi: 'Cancer', gana: 'Rakshasa', yoni: 'Cat' },
  { id: 10, name: 'Magha', lord: 'Ketu', deity: 'Pitris', symbol: 'Throne / Palanquin', rashi: 'Leo', gana: 'Rakshasa', yoni: 'Rat' },
  { id: 11, name: 'Purva Phalguni', lord: 'Venus', deity: 'Bhaga', symbol: 'Front Legs of Bed', rashi: 'Leo', gana: 'Manushya', yoni: 'Rat' },
  { id: 12, name: 'Uttara Phalguni', lord: 'Sun', deity: 'Aryaman', symbol: 'Back Legs of Bed', rashi: 'Leo/Virgo', gana: 'Manushya', yoni: 'Cow' },
  { id: 13, name: 'Hasta', lord: 'Moon', deity: 'Savitri', symbol: 'Open Hand', rashi: 'Virgo', gana: 'Deva', yoni: 'Buffalo' },
  { id: 14, name: 'Chitra', lord: 'Mars', deity: 'Vishwakarma', symbol: 'Bright Pearl / Gem', rashi: 'Virgo/Libra', gana: 'Rakshasa', yoni: 'Tiger' },
  { id: 15, name: 'Swati', lord: 'Rahu', deity: 'Vayu', symbol: 'Young Sprout / Coral', rashi: 'Libra', gana: 'Deva', yoni: 'Buffalo' },
  { id: 16, name: 'Vishakha', lord: 'Jupiter', deity: 'Indragni', symbol: 'Triumphal Arch', rashi: 'Libra/Scorpio', gana: 'Rakshasa', yoni: 'Tiger' },
  { id: 17, name: 'Anuradha', lord: 'Saturn', deity: 'Mitra', symbol: 'Lotus Flower', rashi: 'Scorpio', gana: 'Deva', yoni: 'Deer' },
  { id: 18, name: 'Jyeshtha', lord: 'Mercury', deity: 'Indra', symbol: 'Earring / Umbrella', rashi: 'Scorpio', gana: 'Rakshasa', yoni: 'Deer' },
  { id: 19, name: 'Mula', lord: 'Ketu', deity: 'Nirriti', symbol: 'Tied Bunch of Roots', rashi: 'Sagittarius', gana: 'Rakshasa', yoni: 'Dog' },
  { id: 20, name: 'Purva Ashadha', lord: 'Venus', deity: 'Apas (Water)', symbol: "Elephant's Tusk / Fan", rashi: 'Sagittarius', gana: 'Manushya', yoni: 'Monkey' },
  { id: 21, name: 'Uttara Ashadha', lord: 'Sun', deity: 'Vishwadevas', symbol: 'Planks of Bed', rashi: 'Sagittarius/Capricorn', gana: 'Manushya', yoni: 'Mongoose' },
  { id: 22, name: 'Shravana', lord: 'Moon', deity: 'Vishnu', symbol: 'Three Footprints / Ear', rashi: 'Capricorn', gana: 'Deva', yoni: 'Monkey' },
  { id: 23, name: 'Dhanishta', lord: 'Mars', deity: 'Eight Vasus', symbol: 'Drum / Flute', rashi: 'Capricorn/Aquarius', gana: 'Rakshasa', yoni: 'Lion' },
  { id: 24, name: 'Shatabhisha', lord: 'Rahu', deity: 'Varuna', symbol: 'Empty Circle / 100 Physicians', rashi: 'Aquarius', gana: 'Rakshasa', yoni: 'Horse' },
  { id: 25, name: 'Purva Bhadrapada', lord: 'Jupiter', deity: 'Aja Ekapada', symbol: 'Front of Funeral Cot', rashi: 'Aquarius/Pisces', gana: 'Manushya', yoni: 'Lion' },
  { id: 26, name: 'Uttara Bhadrapada', lord: 'Saturn', deity: 'Ahirbudhnya', symbol: 'Back of Funeral Cot', rashi: 'Pisces', gana: 'Manushya', yoni: 'Cow' },
  { id: 27, name: 'Revati', lord: 'Mercury', deity: 'Pushan', symbol: 'Fish / Drum for Time', rashi: 'Pisces', gana: 'Deva', yoni: 'Elephant' }
];

export const HOUSES = [
  { number: 1, name: 'Tanu Bhava (Ascendant)', sanskrit: 'तनु भाव', signifies: 'Self, Physical Body, Personality, Vitality, Outlook on Life' },
  { number: 2, name: 'Dhana Bhava', sanskrit: 'धन भाव', signifies: 'Wealth, Family, Speech, Assets, Food Habits, Values' },
  { number: 3, name: 'Sahaja Bhava', sanskrit: 'सहज भाव', signifies: 'Courage, Siblings, Communication, Short Travel, Skills' },
  { number: 4, name: 'Sukha Bhava', sanskrit: 'सुख भाव', signifies: 'Mother, Home, Happiness, Vehicles, Land, Inner Peace' },
  { number: 5, name: 'Putra Bhava', sanskrit: 'पुत्र भाव', signifies: 'Creativity, Children, Intellect, Past Karma (Purva Punya), Romance' },
  { number: 6, name: 'Ari Bhava', sanskrit: 'अरि भाव', signifies: 'Enemies, Debts, Health/Diseases, Daily Work, Overcoming Obstacles' },
  { number: 7, name: 'Yuvati Bhava', sanskrit: 'युवती भाव', signifies: 'Spouse, Marriage, Business Partnerships, Public Relations' },
  { number: 8, name: 'Randhra Bhava', sanskrit: 'रन्ध्र भाव', signifies: 'Longevity, Transformation, Hidden Knowledge, Occult, Inheritances' },
  { number: 9, name: 'Dharma Bhava', sanskrit: 'धर्म भाव', signifies: 'Luck, Fortune, Guru, Higher Philosophy, Long Travels, Father' },
  { number: 10, name: 'Karma Bhava', sanskrit: 'कर्म भाव', signifies: 'Career, Profession, Fame, Social Status, Authority, Achievements' },
  { number: 11, name: 'Labha Bhava', sanskrit: 'लाभ भाव', signifies: 'Gains, Income, Friendships, Large Networks, Aspirations' },
  { number: 12, name: 'Vyaya Bhava', sanskrit: 'व्यय भाव', signifies: 'Expenditure, Foreign Lands, Moksha, Meditation, Subconscious' }
];

// Helper: Seeded pseudo-random from date and time
function hashBirthDetails(dob, time, place) {
  let str = `${dob}_${time}_${place}`;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function calculateBirthChart(birthDetails) {
  const { dob, time = '12:00', place = 'New Delhi', name = 'Seeker' } = birthDetails;
  const hash = hashBirthDetails(dob, time, place);
  
  // Date parsing
  const birthDate = new Date(dob || '1998-05-15');
  const month = birthDate.getMonth() + 1; // 1-12
  const day = birthDate.getDate();
  const year = birthDate.getFullYear();

  // Time parsing
  const [hoursStr, minutesStr] = time.split(':');
  const hours = parseInt(hoursStr || '12', 10);
  const minutes = parseInt(minutesStr || '0', 10);
  const totalMinutes = (hours * 60) + minutes;

  // 1. Calculate Lagna (Ascendant): Earth rotates 360 deg in 24 hours (~1 sign every 2 hours)
  // Sun sign moves ~1 sign per month. Lagna = (Sun Sign + (Total Minutes / 120)) % 12
  const approximateSunSignIndex = (month + 8) % 12; // Approx Vedic Sun sign
  const lagnaOffset = Math.floor(totalMinutes / 120);
  const lagnaIndex = (approximateSunSignIndex + lagnaOffset) % 12;
  const lagnaRashi = ZODIAC_SIGNS[lagnaIndex];

  // 2. Moon Sign (Chandra Rashi) & Nakshatra: Moon changes sign every 2.25 days (27 Nakshatras)
  const nakshatraIndex = (day * 3 + month * 2 + (year % 100) + Math.floor(hours / 2)) % 27;
  const nakshatra = NAKSHATRAS[nakshatraIndex];
  const nakshatraPada = ((hash % 4) + 1);

  // Derive Moon Rashi from Nakshatra index (27 Nakshatras span 12 Rashis: 2.25 Nakshatras per Rashi)
  const moonRashiIndex = Math.floor((nakshatraIndex * 4 + nakshatraPada - 1) / 9) % 12;
  const moonRashi = ZODIAC_SIGNS[moonRashiIndex];

  // 3. Sun Sign (Surya Rashi)
  const sunRashi = ZODIAC_SIGNS[approximateSunSignIndex];

  // 4. Planetary placements in 12 Houses (Relative to Lagna)
  const planetsList = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];
  const housePlacements = {};
  for (let i = 1; i <= 12; i++) housePlacements[i] = [];

  // Seed planet positions
  const planetPositions = [
    { name: 'Ascendant (Lagna)', symbol: 'Asc', house: 1, sign: lagnaRashi.name, deg: '14°28\'' },
    { name: 'Sun (Surya)', symbol: 'Su', house: ((approximateSunSignIndex - lagnaIndex + 12) % 12) + 1, sign: sunRashi.name, deg: `${(hash % 28) + 1}°12'` },
    { name: 'Moon (Chandra)', symbol: 'Mo', house: ((moonRashiIndex - lagnaIndex + 12) % 12) + 1, sign: moonRashi.name, deg: `${((hash >> 2) % 28) + 1}°45'` },
    { name: 'Mars (Mangal)', symbol: 'Ma', house: ((hash % 12) + 1), sign: ZODIAC_SIGNS[(lagnaIndex + (hash % 12)) % 12].name, deg: `${((hash >> 3) % 28) + 1}°08'` },
    { name: 'Mercury (Budha)', symbol: 'Me', house: ((hash % 3 + 11) % 12) + 1, sign: ZODIAC_SIGNS[(approximateSunSignIndex + (hash % 2)) % 12].name, deg: `${((hash >> 4) % 28) + 1}°33'` },
    { name: 'Jupiter (Guru)', symbol: 'Ju', house: (((hash * 3) % 12) + 1), sign: ZODIAC_SIGNS[(lagnaIndex + ((hash * 3) % 12)) % 12].name, deg: `${((hash >> 5) % 28) + 1}°19'` },
    { name: 'Venus (Shukra)', symbol: 'Ve', house: ((hash % 3 + 1) % 12) + 1, sign: ZODIAC_SIGNS[(approximateSunSignIndex + ((hash % 3) - 1 + 12) % 12) % 12].name, deg: `${((hash >> 6) % 28) + 1}°52'` },
    { name: 'Saturn (Shani)', symbol: 'Sa', house: (((hash * 7) % 12) + 1), sign: ZODIAC_SIGNS[(lagnaIndex + ((hash * 7) % 12)) % 12].name, deg: `${((hash >> 7) % 28) + 1}°41'` },
    { name: 'Rahu (North Node)', symbol: 'Ra', house: (((hash * 5) % 12) + 1), sign: ZODIAC_SIGNS[(lagnaIndex + ((hash * 5) % 12)) % 12].name, deg: `${((hash >> 8) % 28) + 1}°04'` },
    { name: 'Ketu (South Node)', symbol: 'Ke', house: (((((hash * 5) % 12) + 6) % 12) + 1), sign: ZODIAC_SIGNS[(lagnaIndex + ((((hash * 5) % 12) + 6) % 12)) % 12].name, deg: `${((hash >> 8) % 28) + 1}°04'` },
  ];

  planetPositions.forEach(p => {
    if (housePlacements[p.house]) {
      housePlacements[p.house].push(p);
    }
  });

  // 5. Check Manglik Dosha
  // Mars in 1st, 4th, 7th, 8th, or 12th house from Lagna or Moon
  const marsPlanet = planetPositions.find(p => p.name.startsWith('Mars'));
  const marsHouse = marsPlanet ? marsPlanet.house : 1;
  const isManglik = [1, 4, 7, 8, 12].includes(marsHouse);
  const manglikSeverity = isManglik ? (marsHouse === 7 || marsHouse === 8 ? 'High (Poorna Manglik)' : 'Mild (Anshik Manglik)') : 'Non-Manglik (Kumbha Vivaha Not Required)';

  // 6. Sade Sati Calculation
  // Saturn currently in Aquarius / Pisces. If Moon sign is Capricorn, Aquarius, or Pisces -> Sade Sati active
  const sadeSatiSigns = ['Capricorn', 'Aquarius', 'Pisces'];
  const isSadeSati = sadeSatiSigns.includes(moonRashi.name);
  const sadeSatiPhase = moonRashi.name === 'Capricorn' ? 'Setting Phase (3rd Cycle)' :
                        moonRashi.name === 'Aquarius' ? 'Peak Phase (2nd Cycle)' :
                        moonRashi.name === 'Pisces' ? 'Rising Phase (1st Cycle)' : 'Inactive';

  // 7. Vimshottari Mahadasha Timeline
  const dashaLords = ['Ketu (7 yrs)', 'Venus (20 yrs)', 'Sun (6 yrs)', 'Moon (10 yrs)', 'Mars (7 yrs)', 'Rahu (18 yrs)', 'Jupiter (16 yrs)', 'Saturn (19 yrs)', 'Mercury (17 yrs)'];
  const startLordIndex = nakshatraIndex % 9;
  const currentMahadasha = dashaLords[startLordIndex];
  const nextMahadasha = dashaLords[(startLordIndex + 1) % 9];
  const activeAntardasha = dashaLords[(startLordIndex + 2) % 9].split(' ')[0];

  return {
    name,
    dob,
    time,
    place,
    lagnaRashi,
    moonRashi,
    sunRashi,
    nakshatra,
    nakshatraPada,
    planetPositions,
    housePlacements,
    isManglik,
    manglikSeverity,
    isSadeSati,
    sadeSatiPhase,
    currentMahadasha,
    nextMahadasha,
    activeAntardasha,
    element: moonRashi.element,
    luckyColor: moonRashi.name === 'Aries' || moonRashi.name === 'Scorpio' ? 'Coral Red & Amber' :
                moonRashi.name === 'Taurus' || moonRashi.name === 'Libra' ? 'Opal White & Emerald Green' :
                moonRashi.name === 'Gemini' || moonRashi.name === 'Virgo' ? 'Vibrant Green & Gold' :
                moonRashi.name === 'Cancer' ? 'Pearl White & Silver' :
                moonRashi.name === 'Leo' ? 'Ruby Gold & Saffron' :
                moonRashi.name === 'Sagittarius' || moonRashi.name === 'Pisces' ? 'Golden Yellow & Royal Purple' :
                'Navy Blue & Charcoal',
    luckyGemstone: moonRashi.lord === 'Mars' ? 'Red Coral (Moonga)' :
                   moonRashi.lord === 'Venus' ? 'Diamond / White Sapphire' :
                   moonRashi.lord === 'Mercury' ? 'Emerald (Panna)' :
                   moonRashi.lord === 'Moon' ? 'Natural Pearl (Moti)' :
                   moonRashi.lord === 'Sun' ? 'Ruby (Manikya)' :
                   moonRashi.lord === 'Jupiter' ? 'Yellow Sapphire (Pukhraj)' :
                   'Blue Sapphire (Neelam)',
    rulingDeity: moonRashi.lord === 'Mars' ? 'Lord Kartikeya & Hanuman' :
                 moonRashi.lord === 'Venus' ? 'Goddess Mahalakshmi' :
                 moonRashi.lord === 'Mercury' ? 'Lord Vishnu' :
                 moonRashi.lord === 'Moon' ? 'Lord Shiva & Parvati' :
                 moonRashi.lord === 'Sun' ? 'Lord Surya Narayana' :
                 moonRashi.lord === 'Jupiter' ? 'Lord Dakshinamurthy / Brihaspati' :
                 'Lord Shani Dev & Bhairava'
  };
}

// Calculate Auspicious Daily Timings (Muhurat)
export function getDailyMuhurat(date = new Date()) {
  return {
    abhijitMuhurat: '11:48 AM – 12:38 PM (Highly Auspicious for New Beginnings)',
    amritKaal: '04:15 PM – 05:45 PM (Best for Deals, Study & Puja)',
    brahmaMuhurat: '04:32 AM – 05:20 AM (Ideal for Meditation & Mantras)',
    rahuKaal: '03:00 PM – 04:30 PM (Avoid Auspicious Registrations)',
    yamaganda: '09:00 AM – 10:30 AM (Inauspicious Period)',
    gulikaKaal: '12:00 PM – 01:30 PM (Neutral to Favorable)',
    tithi: 'Shukla Paksha Dashami',
    nakshatraToday: 'Rohini Nakshatra',
    yoga: 'Siddha Yoga',
    karana: 'Garaja'
  };
}
