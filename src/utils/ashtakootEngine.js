// Ashtakoot Guna Milan (36-Point Vedic Compatibility Engine)

import { calculateBirthChart } from './vedicAstrology';

export function calculateAshtakootMatching(boyDetails, girlDetails) {
  const boyChart = calculateBirthChart(boyDetails);
  const girlChart = calculateBirthChart(girlDetails);

  // 1. Varna Koota (1 Point) - Spiritual & Egotistical Compatibility
  // Brahmin (Cancer, Scorpio, Pisces) > Kshatriya (Aries, Leo, Sag) > Vaishya (Taurus, Virgo, Cap) > Shudra (Gemini, Libra, Aqua)
  const getVarnaScore = (rashi) => {
    if (['Cancer', 'Scorpio', 'Pisces'].includes(rashi)) return 4;
    if (['Aries', 'Leo', 'Sagittarius'].includes(rashi)) return 3;
    if (['Taurus', 'Virgo', 'Capricorn'].includes(rashi)) return 2;
    return 1;
  };
  const boyVarna = getVarnaScore(boyChart.moonRashi.name);
  const girlVarna = getVarnaScore(girlChart.moonRashi.name);
  const varnaObtained = boyVarna >= girlVarna ? 1 : 0;
  const varnaDescription = varnaObtained === 1
    ? 'Excellent spiritual harmony and mutual ego alignment.'
    : 'Subtle ego clashes possible; mutual respect required.';

  // 2. Vashya Koota (2 Points) - Mutual Magnetic Attraction & Control
  // Chatushpad, Manav, Jalchar, Vanachar, Keeta
  const boyRashiIdx = boyChart.moonRashi.id;
  const girlRashiIdx = girlChart.moonRashi.id;
  let vashyaObtained = 1;
  if (boyRashiIdx === girlRashiIdx) vashyaObtained = 2;
  else if (Math.abs(boyRashiIdx - girlRashiIdx) === 6) vashyaObtained = 0.5;
  else if ([1, 5, 9].includes(boyRashiIdx) && [1, 5, 9].includes(girlRashiIdx)) vashyaObtained = 2;
  else if ([2, 6, 10].includes(boyRashiIdx) && [2, 6, 10].includes(girlRashiIdx)) vashyaObtained = 2;
  else if ([3, 7, 11].includes(boyRashiIdx) && [3, 7, 11].includes(girlRashiIdx)) vashyaObtained = 2;
  else if ([4, 8, 12].includes(boyRashiIdx) && [4, 8, 12].includes(girlRashiIdx)) vashyaObtained = 2;
  else vashyaObtained = 1.5;

  // 3. Tara Koota (3 Points) - Destiny, Health & Well-being
  // Count from boy's nakshatra to girl's % 9 and vice versa
  const boyNakIdx = boyChart.nakshatra.id;
  const girlNakIdx = girlChart.nakshatra.id;
  const countBoyToGirl = ((girlNakIdx - boyNakIdx + 27) % 27) + 1;
  const countGirlToBoy = ((boyNakIdx - girlNakIdx + 27) % 27) + 1;
  const taraBoy = countBoyToGirl % 9;
  const taraGirl = countGirlToBoy % 9;
  const inauspiciousTaras = [3, 5, 7]; // Vipat, Pratyak, Naidhana
  const boyTaraFavorable = !inauspiciousTaras.includes(taraBoy);
  const girlTaraFavorable = !inauspiciousTaras.includes(taraGirl);
  let taraObtained = 1.5;
  if (boyTaraFavorable && girlTaraFavorable) taraObtained = 3;
  else if (boyTaraFavorable || girlTaraFavorable) taraObtained = 1.5;
  else taraObtained = 0;

  // 4. Yoni Koota (4 Points) - Intimate Physical Harmony & Temperament
  const yoniAnimals = {
    'Ashwini': 'Horse', 'Shatabhisha': 'Horse',
    'Bharani': 'Elephant', 'Revati': 'Elephant',
    'Krittika': 'Sheep', 'Pushya': 'Sheep',
    'Rohini': 'Serpent', 'Mrigashira': 'Serpent',
    'Ardra': 'Dog', 'Mula': 'Dog',
    'Punarvasu': 'Cat', 'Ashlesha': 'Cat',
    'Magha': 'Rat', 'Purva Phalguni': 'Rat',
    'Uttara Phalguni': 'Cow', 'Uttara Bhadrapada': 'Cow',
    'Hasta': 'Buffalo', 'Swati': 'Buffalo',
    'Chitra': 'Tiger', 'Vishakha': 'Tiger',
    'Anuradha': 'Deer', 'Jyeshtha': 'Deer',
    'Purva Ashadha': 'Monkey', 'Shravana': 'Monkey',
    'Uttara Ashadha': 'Mongoose',
    'Dhanishta': 'Lion', 'Purva Bhadrapada': 'Lion'
  };
  const boyYoni = yoniAnimals[boyChart.nakshatra.name] || 'Deer';
  const girlYoni = yoniAnimals[girlChart.nakshatra.name] || 'Deer';
  let yoniObtained = 2;
  if (boyYoni === girlYoni) yoniObtained = 4;
  else if (
    (boyYoni === 'Horse' && girlYoni === 'Buffalo') ||
    (boyYoni === 'Elephant' && girlYoni === 'Lion') ||
    (boyYoni === 'Serpent' && girlYoni === 'Mongoose') ||
    (boyYoni === 'Dog' && girlYoni === 'Deer') ||
    (boyYoni === 'Cat' && girlYoni === 'Rat') ||
    (boyYoni === 'Cow' && girlYoni === 'Tiger') ||
    (boyYoni === 'Monkey' && girlYoni === 'Sheep')
  ) {
    yoniObtained = 0; // Natural Enemies (Vairi Yoni)
  } else {
    yoniObtained = 3; // Friendly / Neutral
  }

  // 5. Graha Maitri Koota (5 Points) - Mental Compatibility & Friendship of Moon Lords
  const lordFriendship = {
    'Sun': ['Moon', 'Mars', 'Jupiter'],
    'Moon': ['Sun', 'Mercury'],
    'Mars': ['Sun', 'Moon', 'Jupiter'],
    'Mercury': ['Sun', 'Venus'],
    'Jupiter': ['Sun', 'Moon', 'Mars'],
    'Venus': ['Mercury', 'Saturn'],
    'Saturn': ['Mercury', 'Venus']
  };
  const boyLord = boyChart.moonRashi.lord;
  const girlLord = girlChart.moonRashi.lord;
  let grahaMaitriObtained = 3;
  if (boyLord === girlLord) {
    grahaMaitriObtained = 5;
  } else {
    const boyLikesGirl = lordFriendship[boyLord]?.includes(girlLord);
    const girlLikesBoy = lordFriendship[girlLord]?.includes(boyLord);
    if (boyLikesGirl && girlLikesBoy) grahaMaitriObtained = 5;
    else if (boyLikesGirl || girlLikesBoy) grahaMaitriObtained = 3;
    else grahaMaitriObtained = 0.5;
  }

  // 6. Gana Koota (6 Points) - Temperamental Compatibility
  // Deva, Manushya, Rakshasa
  const boyGana = boyChart.nakshatra.gana;
  const girlGana = girlChart.nakshatra.gana;
  let ganaObtained = 3;
  if (boyGana === girlGana) {
    ganaObtained = 6;
  } else if ((boyGana === 'Deva' && girlGana === 'Manushya') || (boyGana === 'Manushya' && girlGana === 'Deva')) {
    ganaObtained = 5;
  } else if (boyGana === 'Deva' && girlGana === 'Rakshasa') {
    ganaObtained = 1;
  } else if (boyGana === 'Rakshasa' && girlGana === 'Deva') {
    ganaObtained = 0;
  } else {
    ganaObtained = 1;
  }

  // 7. Bhakoot Koota (7 Points) - Family Prosperity, Love & Emotional Longevity
  // Mutual Moon Rashi Distance: 1/1, 1/7, 3/11, 4/10 are auspicious (7 pts)
  // 2/12, 6/8, 9/5 are inauspicious (Bhakoot Dosha: 0 pts)
  const diff = ((girlRashiIdx - boyRashiIdx + 12) % 12) + 1;
  let bhakootObtained = 7;
  let bhakootDosha = false;
  if ([2, 12, 6, 8, 5, 9].includes(diff)) {
    // Check cancellation: If lords are same or friends
    if (boyLord === girlLord || grahaMaitriObtained >= 4) {
      bhakootObtained = 4; // Mitigated
    } else {
      bhakootObtained = 0;
      bhakootDosha = true;
    }
  }

  // 8. Nadi Koota (8 Points) - Genetic & Progeny Health (Aadi, Madhya, Antya)
  const getNadi = (nakIdx) => {
    const rem = nakIdx % 3;
    if (rem === 1) return 'Aadi (Vata)';
    if (rem === 2) return 'Madhya (Pitta)';
    return 'Antya (Kapha)';
  };
  const boyNadi = getNadi(boyNakIdx);
  const girlNadi = getNadi(girlNakIdx);
  let nadiObtained = 8;
  let nadiDosha = false;
  if (boyNadi === girlNadi) {
    // Same Nadi creates Nadi Dosha
    if (boyChart.nakshatra.name === girlChart.nakshatra.name && boyChart.nakshatraPada !== girlChart.nakshatraPada) {
      nadiObtained = 4; // Cancellation by different Padas
    } else if (boyChart.moonRashi.name !== girlChart.moonRashi.name) {
      nadiObtained = 5; // Cancellation by different Rashis
    } else {
      nadiObtained = 0;
      nadiDosha = true;
    }
  }

  const totalScore = varnaObtained + vashyaObtained + taraObtained + yoniObtained + grahaMaitriObtained + ganaObtained + bhakootObtained + nadiObtained;
  const normalizedScore = Math.min(36, Math.max(0, Math.round(totalScore * 10) / 10));

  // Manglik compatibility
  const boyManglik = boyChart.isManglik;
  const girlManglik = girlChart.isManglik;
  const manglikMatch = (boyManglik && girlManglik) || (!boyManglik && !girlManglik);

  let recommendation = '';
  let status = '';
  let badgeColor = '';

  if (normalizedScore >= 28) {
    status = 'Uttam (Excellent Match)';
    badgeColor = 'text-emerald-400 bg-emerald-950/60 border-emerald-500/30';
    recommendation = 'Highly auspicious celestial pairing! Deep emotional bond, strong mutual prosperity, and enduring harmony.';
  } else if (normalizedScore >= 18) {
    status = 'Madhyam (Good to Fair Match)';
    badgeColor = 'text-amber-400 bg-amber-950/60 border-amber-500/30';
    recommendation = 'Favorable alignment with above-average compatibility. Performing recommended remedies and mutual understanding will lead to a joyous union.';
  } else {
    status = 'Varjya / Adham (Requires Astrological Remedies)';
    badgeColor = 'text-rose-400 bg-rose-950/60 border-rose-500/30';
    recommendation = 'Significant doshas present (Nadi/Bhakoot/Gana). Detailed birth chart consultation with an expert astrologer is strongly recommended before finalizing.';
  }

  return {
    boyChart,
    girlChart,
    totalScore: normalizedScore,
    maxScore: 36,
    percentage: Math.round((normalizedScore / 36) * 100),
    status,
    badgeColor,
    recommendation,
    boyManglik,
    girlManglik,
    manglikMatch,
    nadiDosha,
    bhakootDosha,
    breakdown: [
      { name: 'Varna Koota', max: 1, obtained: varnaObtained, significance: 'Ego & Spiritual Work Hierarchy', desc: varnaDescription },
      { name: 'Vashya Koota', max: 2, obtained: vashyaObtained, significance: 'Mutual Magnetism & Control', desc: `${boyChart.moonRashi.name} and ${girlChart.moonRashi.name} attraction dynamic.` },
      { name: 'Tara Koota', max: 3, obtained: taraObtained, significance: 'Destiny, Luck & Health Harmony', desc: `Tara score based on Nakshatra distance.` },
      { name: 'Yoni Koota', max: 4, obtained: yoniObtained, significance: 'Physical Harmony & Intimacy', desc: `Boy: ${boyYoni} | Girl: ${girlYoni}` },
      { name: 'Graha Maitri', max: 5, obtained: grahaMaitriObtained, significance: 'Mental Affinity & Friendship', desc: `Lords: ${boyLord} & ${girlLord}` },
      { name: 'Gana Koota', max: 6, obtained: ganaObtained, significance: 'Temperament & Behavior', desc: `Boy: ${boyGana} | Girl: ${girlGana}` },
      { name: 'Bhakoot Koota', max: 7, obtained: bhakootObtained, significance: 'Family Prosperity & Love Continuity', desc: bhakootDosha ? 'Bhakoot dosha detected (remedies advised).' : 'Auspicious Rashi placement.' },
      { name: 'Nadi Koota', max: 8, obtained: nadiObtained, significance: 'Physiological & Genetic Longevity', desc: nadiDosha ? 'Same Nadi Dosha detected (Maha Mrityunjaya Japa advised).' : `Harmonious Nadis (${boyNadi} + ${girlNadi}).` }
    ]
  };
}
