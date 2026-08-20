// Numerology Calculation Engine (Life Path, Destiny, Soul Urge, Personal Year)

const PYTHAGOREAN_MAP = {
  a: 1, j: 1, s: 1,
  b: 2, k: 2, t: 2,
  c: 3, l: 3, u: 3,
  d: 4, m: 4, v: 4,
  e: 5, n: 5, w: 5,
  f: 6, o: 6, x: 6,
  g: 7, p: 7, y: 7,
  h: 8, q: 8, z: 8,
  i: 9, r: 9
};

const VOWELS = ['a', 'e', 'i', 'o', 'u'];

// Reduce number to single digit (keep Master numbers 11, 22, 33 if applicable)
function reduceNumber(num, keepMaster = true) {
  if (keepMaster && [11, 22, 33].includes(num)) return num;
  while (num > 9) {
    if (keepMaster && [11, 22, 33].includes(num)) return num;
    num = num.toString().split('').reduce((acc, digit) => acc + parseInt(digit, 10), 0);
  }
  return num;
}

export function calculateNumerology(name = 'Seeker', dob = '1998-05-15') {
  const birthDate = new Date(dob);
  const day = birthDate.getDate();
  const month = birthDate.getMonth() + 1;
  const year = birthDate.getFullYear();

  // 1. Life Path Number: Sum of (day) + (month) + (year) reduced
  const rDay = reduceNumber(day);
  const rMonth = reduceNumber(month);
  const rYear = reduceNumber(year);
  const lifePathNumber = reduceNumber(rDay + rMonth + rYear);

  // 2. Birthday Number: Day of birth reduced
  const birthdayNumber = reduceNumber(day, false);

  // 3. Destiny (Expression) Number: Sum of all letters in name
  const cleanName = name.toLowerCase().replace(/[^a-z]/g, '');
  let nameSum = 0;
  for (let char of cleanName) {
    nameSum += PYTHAGOREAN_MAP[char] || 0;
  }
  const destinyNumber = reduceNumber(nameSum);

  // 4. Soul Urge (Heart's Desire) Number: Sum of vowels
  let vowelSum = 0;
  for (let char of cleanName) {
    if (VOWELS.includes(char)) {
      vowelSum += PYTHAGOREAN_MAP[char] || 0;
    }
  }
  const soulUrgeNumber = reduceNumber(vowelSum || 3);

  // 5. Personal Year for 2026
  const targetYear = 2026;
  const personalYear = reduceNumber(rDay + rMonth + reduceNumber(targetYear));

  // Trait interpretations
  const NUMEROLOGY_TRAITS = {
    1: { title: 'The Pioneer & Leader', ruler: 'Sun', traits: 'Independent, ambitious, trailblazing, innovative', gemstone: 'Ruby / Red Garnet', luckyDay: 'Sunday' },
    2: { title: 'The Diplomat & Peacemaker', ruler: 'Moon', traits: 'Intuitive, cooperative, empathetic, balanced', gemstone: 'Pearl / Moonstone', luckyDay: 'Monday' },
    3: { title: 'The Creative Communicator', ruler: 'Jupiter', traits: 'Expressive, artistic, optimistic, magnetic', gemstone: 'Yellow Topaz', luckyDay: 'Thursday' },
    4: { title: 'The Master Builder', ruler: 'Rahu / Uranus', traits: 'Disciplined, pragmatic, grounded, loyal', gemstone: 'Hessonite / Blue Sapphire', luckyDay: 'Saturday' },
    5: { title: 'The Freedom Seeker', ruler: 'Mercury', traits: 'Dynamic, versatile, adventurous, visionary', gemstone: 'Emerald / Green Tourmaline', luckyDay: 'Wednesday' },
    6: { title: 'The Nurturer & Healer', ruler: 'Venus', traits: 'Loving, protective, harmonious, artistic', gemstone: 'Diamond / White Zircon', luckyDay: 'Friday' },
    7: { title: 'The Mystic Thinker', ruler: 'Ketu / Neptune', traits: 'Philosophical, analytical, spiritual, introspective', gemstone: "Cat's Eye / Amethyst", luckyDay: 'Monday / Thursday' },
    8: { title: 'The Powerhouse of Abundance', ruler: 'Saturn', traits: 'Authoritative, business-savvy, resilient, karmic', gemstone: 'Blue Sapphire / Lapis Lazuli', luckyDay: 'Saturday' },
    9: { title: 'The Universal Humanitarian', ruler: 'Mars', traits: 'Compassionate, selfless, visionary, courageous', gemstone: 'Red Coral / Bloodstone', luckyDay: 'Tuesday' },
    11: { title: 'Master 11 — The Spiritual Illuminator', ruler: 'Cosmic Antenna', traits: 'High intuition, visionary, spiritual awakening', gemstone: 'Opal / Clear Quartz', luckyDay: 'Monday' },
    22: { title: 'Master 22 — The Master Architect', ruler: 'Cosmic Creator', traits: 'Manifesting grand visions into reality, limitless potential', gemstone: 'Jade / Emerald', luckyDay: 'Wednesday' },
    33: { title: 'Master 33 — The Master Teacher', ruler: 'Universal Love', traits: 'Uplifting humanity, profound wisdom, healing', gemstone: 'Golden Beryl', luckyDay: 'Thursday' }
  };

  const lifePathInfo = NUMEROLOGY_TRAITS[lifePathNumber] || NUMEROLOGY_TRAITS[1];

  const PERSONAL_YEAR_FORECAST = {
    1: 'New Beginnings: A year of initiation, planting fresh seeds, and bold career moves.',
    2: 'Cooperation & Patience: Focus on relationships, contracts, patience, and inner growth.',
    3: 'Expansion & Joy: Social networking, creative breakthroughs, and joyous celebrations.',
    4: 'Hard Work & Foundation: Focus on stability, financial discipline, health, and structures.',
    5: 'Transformation & Travel: Major pivots, exciting new horizons, adventures, and flexibility.',
    6: 'Family & Harmony: Domestic bliss, love commitments, marriage, and healing relationships.',
    7: 'Spiritual Awakening: Sabbatical, study, research, meditation, and inner revelation.',
    8: 'Harvest & Wealth: Material achievement, executive authority, financial prosperity, and karmic rewards.',
    9: 'Completion & Release: Letting go of the old to welcome a brand new 9-year cycle.'
  };

  return {
    lifePathNumber,
    destinyNumber,
    soulUrgeNumber,
    birthdayNumber,
    personalYear,
    personalYearForecast: PERSONAL_YEAR_FORECAST[personalYear] || PERSONAL_YEAR_FORECAST[1],
    title: lifePathInfo.title,
    ruler: lifePathInfo.ruler,
    traits: lifePathInfo.traits,
    gemstone: lifePathInfo.gemstone,
    luckyDay: lifePathInfo.luckyDay
  };
}
