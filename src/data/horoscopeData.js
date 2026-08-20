// Detailed Horoscope Dataset across Daily, Weekly, Monthly & Yearly

export const HOROSCOPE_DATA = {
  Aries: {
    symbol: '♈',
    element: 'Fire',
    ruler: 'Mars',
    daily: {
      score: 88,
      headline: 'Dynamic Energy & Decisive Leadership',
      overview: 'Mars infuses your 10th house of profession with high vitality today. Important conversations with leadership or potential partners will yield positive outcomes. Avoid impulsive financial speculations in the afternoon.',
      love: { score: 84, text: 'Passionate sparks fly today. Single Aries may encounter a captivating connection in professional or creative circles.' },
      career: { score: 92, text: 'A prime day to pitch new proposals, schedule critical interviews, or take bold project leadership.' },
      health: { score: 79, text: 'High physical stamina; watch out for mental over-exertion or lack of hydration.' },
      finance: { score: 86, text: 'Favorable planetary transit for steady gains. Avoid lending large amounts today.' },
      luckyNumber: 9,
      luckyColor: 'Crimson Red',
      luckyDirection: 'East',
      mantra: 'Om Kram Kreem Kroum Sah Bhaumaya Namah',
      auspiciousHours: '09:30 AM – 11:15 AM'
    },
    weekly: {
      headline: 'Momentum and Strategic Collaborations',
      overview: 'This week highlights expanding your network and resolving long-standing bureaucratic or academic hurdles. Thursday brings a serendipitous financial opportunity.',
      keyFocus: 'Career Expansion & Creative Outlets'
    },
    monthly: {
      headline: 'Month of Recognition and Elevation',
      overview: 'Planetary alignments favor steady elevation in status and social respect. Clear out debts and invest in long-term skill acquisition.',
      keyFocus: 'Long-term Investments & Health Routine'
    }
  },
  Taurus: {
    symbol: '♉',
    element: 'Earth',
    ruler: 'Venus',
    daily: {
      score: 91,
      headline: 'Harmonious Prosperity & Serene Focus',
      overview: 'Venus blesses your 2nd house of speech and wealth. Creative endeavors and monetary discussions flow smoothly. Family gatherings or intimate dinners will bring emotional grounding.',
      love: { score: 94, text: 'Deep tenderness and mutual appreciation in partnerships. Wonderful time to discuss future plans.' },
      career: { score: 88, text: 'Steady progress on complex tasks. Your meticulous attention to detail prevents costly mistakes.' },
      health: { score: 89, text: 'High inner peace; enjoy nature walks and calming herbal teas.' },
      finance: { score: 92, text: 'Lucrative savings insights or unexpected financial returns on past investments.' },
      luckyNumber: 6,
      luckyColor: 'Emerald Green',
      luckyDirection: 'South-East',
      mantra: 'Om Shum Shukraya Namah',
      auspiciousHours: '11:00 AM – 01:00 PM'
    },
    weekly: {
      headline: 'Financial Grounding & Relationship Deepening',
      overview: 'A week where your patient efforts yield fruitful results. Stay receptive to romantic gestures on the weekend.',
      keyFocus: 'Wealth Planning & Romantic Harmony'
    },
    monthly: {
      headline: 'Month of Aesthetic Joy & Domestic Abundance',
      overview: 'Home renovations, property investments, or creative ventures receive strong astrological backing.',
      keyFocus: 'Home Harmony & Self-Care'
    }
  },
  Gemini: {
    symbol: '♊',
    element: 'Air',
    ruler: 'Mercury',
    daily: {
      score: 86,
      headline: 'Intellectual Brilliance & Magnetic Charm',
      overview: 'Mercury stimulates fast thinking and eloquence. You are the life of every discussion. Channel this energy into writing, pitch presentations, and networking.',
      love: { score: 82, text: 'Lively banter and intellectual chemistry spark new romance or rekindle existing passion.' },
      career: { score: 90, text: 'Excellent day for negotiations, brainstorming sessions, and digital commerce.' },
      health: { score: 80, text: 'Mind is active; practice 10 minutes of deep breathing before bed to avoid restlessness.' },
      finance: { score: 84, text: 'Multiple minor financial inflows; budget wisely for upcoming travel.' },
      luckyNumber: 5,
      luckyColor: 'Bright Yellow',
      luckyDirection: 'North',
      mantra: 'Om Bum Budhaya Namah',
      auspiciousHours: '02:15 PM – 04:00 PM'
    },
    weekly: {
      headline: 'Communication Breakthroughs & Travel Yogas',
      overview: 'Mid-week brings a sudden breakthrough on an intellectual deadlock or project milestone.',
      keyFocus: 'Skill Mastery & Networking'
    },
    monthly: {
      headline: 'Month of Innovation & Commercial Growth',
      overview: 'A vibrant month for signing contracts, exploring side ventures, and launching digital products.',
      keyFocus: 'Side Hustles & Mental Clarity'
    }
  },
  Cancer: {
    symbol: '♋',
    element: 'Water',
    ruler: 'Moon',
    daily: {
      score: 84,
      headline: 'Intuitive Wisdom & Emotional Rejuvenation',
      overview: 'The Moon heightens your subconscious intuition today. Trust your gut feelings regarding people and contracts. A peaceful evening with loved ones revitalizes your spirit.',
      love: { score: 88, text: 'Deep emotional intimacy and unconditional empathy strengthen bonds.' },
      career: { score: 80, text: 'Focus on thoughtful execution rather than rushed conclusions. Guard against workplace gossip.' },
      health: { score: 83, text: 'Prioritize restorative sleep and wholesome home-cooked meals.' },
      finance: { score: 85, text: 'Stable day; good time to review family insurance or long-term retirement funds.' },
      luckyNumber: 2,
      luckyColor: 'Pearl Silver',
      luckyDirection: 'North-West',
      mantra: 'Om Som Somaya Namah',
      auspiciousHours: '08:00 AM – 10:00 AM'
    },
    weekly: {
      headline: 'Nurturing Bonds & Intuitive Guidance',
      overview: 'Family matters come into harmonious resolution. Stay attentive to dreams and spiritual synchronicity.',
      keyFocus: 'Emotional Balance & Home Sanctity'
    },
    monthly: {
      headline: 'Month of Inner Transformation & Real Estate',
      overview: 'Planets support home improvements, spiritual practices, and maternal blessings.',
      keyFocus: 'Spiritual Well-being & Stability'
    }
  },
  Leo: {
    symbol: '♌',
    element: 'Fire',
    ruler: 'Sun',
    daily: {
      score: 93,
      headline: 'Radiant Authority & Charismatic Radiance',
      overview: 'The Sun shines brightly on your 1st house of vitality. People look up to you for guidance and authority. Perfect day to step into the spotlight and showcase your talents.',
      love: { score: 89, text: 'Warm, generous expressions of love bring admiration from your partner or crush.' },
      career: { score: 96, text: 'High likelihood of applause, recognition, or leadership elevation. Projects flourish.' },
      health: { score: 90, text: 'Boundless energy; channel it through physical fitness or creative arts.' },
      finance: { score: 89, text: 'Gains through government or corporate channels. Good day for calculated investments.' },
      luckyNumber: 1,
      luckyColor: 'Royal Gold',
      luckyDirection: 'East',
      mantra: 'Om Hram Hreem Hroum Sah Suryaya Namah',
      auspiciousHours: '07:00 AM – 09:00 AM'
    },
    weekly: {
      headline: 'Peak Leadership & High Recognition',
      overview: 'Your influence reaches a crescendo this week. Stakeholders embrace your visionary plans.',
      keyFocus: 'Public Speaking & Executive Decisions'
    },
    monthly: {
      headline: 'Month of Triumphant Achievements',
      overview: 'Solar transits ensure victory over competitors and high professional advancement.',
      keyFocus: 'Career Milestones & Legacy'
    }
  },
  Virgo: {
    symbol: '♍',
    element: 'Earth',
    ruler: 'Mercury',
    daily: {
      score: 87,
      headline: 'Analytical Precision & Practical Mastery',
      overview: 'Your analytical sharpness solves tricky bottlenecks at work. Organizing your workspace and finalizing schedules will yield profound peace of mind.',
      love: { score: 83, text: 'Acts of thoughtful service communicate love more powerfully than flowery words today.' },
      career: { score: 91, text: 'Superb day for audits, data analysis, coding, editing, and client deliverables.' },
      health: { score: 85, text: 'Digestive health is key; favor light, freshly prepared meals with digestive spices.' },
      finance: { score: 88, text: 'Prudent budgeting pays off. You uncover smart ways to optimize monthly expenses.' },
      luckyNumber: 5,
      luckyColor: 'Forest Olive',
      luckyDirection: 'South',
      mantra: 'Om Budhaya Namaha',
      auspiciousHours: '01:30 PM – 03:30 PM'
    },
    weekly: {
      headline: 'Operational Mastery & Wellness Routines',
      overview: 'A productive week for finishing lingering backlogs and establishing a consistent workout routine.',
      keyFocus: 'Organization & Wellness'
    },
    monthly: {
      headline: 'Month of Skill Upgrades & Financial Discipline',
      overview: 'Investments in certifications or tools enhance your professional value substantially.',
      keyFocus: 'Professional Precision & Health'
    }
  },
  Libra: {
    symbol: '♎',
    element: 'Air',
    ruler: 'Venus',
    daily: {
      score: 90,
      headline: 'Graceful Balance & Magnetic Partnerships',
      overview: 'Venus highlights your 7th house of partnerships. Collaborative projects, legal settlements, and romantic commitments find mutual sweet spots today.',
      love: { score: 95, text: 'Exquisite romance! A heartfelt confession or candlelit dinner sets a magical tone.' },
      career: { score: 87, text: 'Diplomacy is your superpower; you bridge conflicting viewpoints effortlessly.' },
      health: { score: 86, text: 'Harmonious vitality; treat yourself to sound healing or aromatherapy.' },
      finance: { score: 90, text: 'Partnership ventures or joint investments show promising upward trends.' },
      luckyNumber: 6,
      luckyColor: 'Pastel Rose & Sky Blue',
      luckyDirection: 'West',
      mantra: 'Om Dram Dreem Droum Sah Shukraya Namah',
      auspiciousHours: '04:00 PM – 06:00 PM'
    },
    weekly: {
      headline: 'Flourishing Alliances & Social Grace',
      overview: 'Social invites and networking events open exciting doors for both business and romance.',
      keyFocus: 'Alliances & Aesthetic Creation'
    },
    monthly: {
      headline: 'Month of Partnership Milestones',
      overview: 'Commitments deepen; single Libras are likely to meet someone truly compatible.',
      keyFocus: 'Marriage, Contracts & Arts'
    }
  },
  Scorpio: {
    symbol: '♏',
    element: 'Water',
    ruler: 'Mars',
    daily: {
      score: 85,
      headline: 'Transformative Insight & Unyielding Will',
      overview: 'Deep psychological insights allow you to see through hidden motivations. A great day for research, occult studies, and eliminating unnecessary clutter.',
      love: { score: 87, text: 'Intense, profound emotional loyalty. Vulnerability deepens your connection.' },
      career: { score: 89, text: 'Unyielding perseverance helps you conquer a complicated challenge.' },
      health: { score: 78, text: 'Recharge your battery with quiet solitude or sauna/detox session.' },
      finance: { score: 86, text: 'Favorable for managing taxes, long-term stocks, and insurance.' },
      luckyNumber: 8,
      luckyColor: 'Deep Maroon',
      luckyDirection: 'North',
      mantra: 'Om Kraam Kreem Kroum Sah Bhaumaya Namah',
      auspiciousHours: '06:00 PM – 07:30 PM'
    },
    weekly: {
      headline: 'Uncovering Hidden Opportunities',
      overview: 'A powerful week for breaking through past limitations and executing strategic moves secretly.',
      keyFocus: 'Transformation & Focus'
    },
    monthly: {
      headline: 'Month of Renewal & Financial Empowerment',
      overview: 'Clearing old karmic baggage unlocks powerful new streams of income and inner resilience.',
      keyFocus: 'Deep Healing & Asset Growth'
    }
  },
  Sagittarius: {
    symbol: '♐',
    element: 'Fire',
    ruler: 'Jupiter',
    daily: {
      score: 92,
      headline: 'Expansive Optimism & Philosophical Luck',
      overview: 'Jupiter elevates your 9th house of fortune, higher wisdom, and travel. Luck is on your side when you take moral, principled leaps of faith.',
      love: { score: 88, text: 'Shared philosophical ideals and joyous laughter create magnetic attraction.' },
      career: { score: 93, text: 'Mentors and teachers offer valuable guidance. Great day for academic or global pursuits.' },
      health: { score: 89, text: 'High spirits; outdoor sports or nature exploration bring joy.' },
      finance: { score: 92, text: 'Fortunate transits bring unexpected gains or blessings from elders.' },
      luckyNumber: 3,
      luckyColor: 'Saffron & Purple',
      luckyDirection: 'North-East',
      mantra: 'Om Gram Greem Groum Sah Gurave Namah',
      auspiciousHours: '10:00 AM – 12:00 PM'
    },
    weekly: {
      headline: 'Higher Horizons & Travel Adventures',
      overview: 'A week full of expanding horizons, international connections, and educational leaps.',
      keyFocus: 'Higher Knowledge & Fortune'
    },
    monthly: {
      headline: 'Month of Auspicious Expansion',
      overview: 'Jupiter showers abundance on your long-term goals and spiritual evolution.',
      keyFocus: 'Wisdom, Dharma & Prosperity'
    }
  },
  Capricorn: {
    symbol: '♑',
    element: 'Earth',
    ruler: 'Saturn',
    daily: {
      score: 86,
      headline: 'Steadfast Discipline & Lasting Foundations',
      overview: 'Saturn rewards your consistent perseverance. A long-term strategic plan takes concrete shape today. Senior colleagues acknowledge your dependability.',
      love: { score: 81, text: 'Show love through reliability and long-term commitments; quiet loyalty speaks volumes.' },
      career: { score: 94, text: 'Unmatched executive stamina; great day for finalizing contracts and corporate structures.' },
      health: { score: 82, text: 'Take care of your posture, knees, and joint mobility with gentle stretches.' },
      finance: { score: 88, text: 'Solid, disciplined growth in real estate, fixed deposits, and blue-chip assets.' },
      luckyNumber: 8,
      luckyColor: 'Steel Grey & Indigo',
      luckyDirection: 'South-West',
      mantra: 'Om Sham Shanaishcharaya Namah',
      auspiciousHours: '05:00 PM – 07:00 PM'
    },
    weekly: {
      headline: 'Karmic Rewards for Diligent Effort',
      overview: 'A structured week where stubborn roadblocks melt away in the face of your methodical strategy.',
      keyFocus: 'Structural Success & Authority'
    },
    monthly: {
      headline: 'Month of Legacy Building',
      overview: 'Saturnian transits solidify your reputation as an indispensable pillar in your industry.',
      keyFocus: 'Career Elevation & Legacy'
    }
  },
  Aquarius: {
    symbol: '♒',
    element: 'Air',
    ruler: 'Saturn',
    daily: {
      score: 89,
      headline: 'Visionary Innovation & Global Community',
      overview: 'Saturn and Rahu fuel your 11th house of aspirations and collective networks. Your out-of-the-box ideas catch the eye of influential community leaders.',
      love: { score: 85, text: 'Friendship forms the foundation of romance. An unexpected message warms your heart.' },
      career: { score: 92, text: 'Breakthrough innovations in tech, research, or humanitarian causes take off.' },
      health: { score: 84, text: 'Keep blood circulation active; take periodic breaks from digital screens.' },
      finance: { score: 90, text: 'Gains through group associations, tech startups, or online communities.' },
      luckyNumber: 4,
      luckyColor: 'Electric Cyan & Violet',
      luckyDirection: 'West',
      mantra: 'Om Pram Preem Proum Sah Shanaischaraya Namah',
      auspiciousHours: '03:00 PM – 05:00 PM'
    },
    weekly: {
      headline: 'Group Dynamics & Technological Breakthroughs',
      overview: 'Collaborations with forward-thinking individuals catalyze your biggest dreams.',
      keyFocus: 'Innovation & Network Expansion'
    },
    monthly: {
      headline: 'Month of Manifesting Ambitions',
      overview: 'Social standing skyrockets as collective projects gain viral momentum.',
      keyFocus: 'Collective Goals & Philanthropy'
    }
  },
  Pisces: {
    symbol: '♓',
    element: 'Water',
    ruler: 'Jupiter',
    daily: {
      score: 90,
      headline: 'Mystic Imagination & Creative Compassion',
      overview: 'Jupiter illuminates your 12th and 1st houses with high divine intuition. Artistic and meditative pursuits flourish. Your empathy heals someone close to you.',
      love: { score: 93, text: 'Soulful, poetic romantic alignment. Telepathic understanding with your beloved.' },
      career: { score: 86, text: 'Creative industries, healing arts, and design projects receive immense inspiration.' },
      health: { score: 88, text: 'Spiritual grounding, salt water baths, or meditation recharge your aura.' },
      finance: { score: 87, text: 'Spiritual donations or foreign investments bring auspicious long-term karma.' },
      luckyNumber: 7,
      luckyColor: 'Aquamarine & Sea Green',
      luckyDirection: 'North-East',
      mantra: 'Om Hreem Kleem Sauh Guruve Namah',
      auspiciousHours: '08:30 AM – 10:30 AM'
    },
    weekly: {
      headline: 'Spiritual Epiphanies & Creative Flow',
      overview: 'Intuitive breakthroughs guide major life choices. Listen closely to nighttime dreams.',
      keyFocus: 'Creativity & Spiritual Meditation'
    },
    monthly: {
      headline: 'Month of Karmic Blessings',
      overview: 'Profound peace and spiritual alignment welcome positive karmic opportunities into your life.',
      keyFocus: 'Inner Awakening & Creative Arts'
    }
  }
};
