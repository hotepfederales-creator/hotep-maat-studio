/**
 * Shared Kemetic 365-Day Civil Calendar, Decan Watch, Curated Primary-Source Wisdom Catalog,
 * Focus Pillars, Salutations, and Founding Beta UTM Attribution Links.
 * Used identically by Node backend tests/API and browser UI.
 */

export const FOCUS_PILLARS = [
  {
    id: 'family_order',
    label: 'Family Structure',
    summary: 'Household calm, generational stewardship, and fair reciprocity at home',
    visualMotif: 'Ankh flanked by balanced scales and starry desert horizon',
  },
  {
    id: 'herbal_vitality',
    label: 'Herbal Vitality',
    summary: 'Traditional botanical care, clean mineral hydration, and seasonal rest rhythms',
    visualMotif: 'Golden solar disk over rippling Nile water and stylized lotus leaves',
  },
  {
    id: 'economic_sovereignty',
    label: 'Economic Ownership',
    summary: 'Disciplined saving, productive craft mastery, and community wealth building',
    visualMotif: 'Stepped Saqqara stone pyramid aligned to the golden north star',
  },
  {
    id: 'kemetic_scholarship',
    label: 'Kemetic Scholarship',
    summary: 'Per Ankh archive study, Nile Valley history, and primary-source inquiry',
    visualMotif: 'Scarab and celestial constellation geometry framing a Per Ankh arch',
  },
  {
    id: 'calm_discipline',
    label: 'Calm & Ma\'at Focus',
    summary: 'Geru maa composure, measured speech, and clear daily prioritization',
    visualMotif: 'Feather of Ma\'at balanced inside a concentric golden astronomical ring',
  },
];

export const SALUTATIONS = [
  { id: 'neutral', label: 'Balanced (No Title)', greetingPrefix: 'Peace and order.' },
  { id: 'king', label: 'King', greetingPrefix: 'Peace, King.' },
  { id: 'queen', label: 'Queen', greetingPrefix: 'Peace, Queen.' },
  { id: 'brother', label: 'Brother', greetingPrefix: 'Peace, Brother.' },
  { id: 'sister', label: 'Sister', greetingPrefix: 'Peace, Sister.' },
];

export const CANONICAL_PROTOCOLS = [
  {
    id: 'sea-moss-daily',
    name: 'Sea Moss Daily Mineral Protocol',
    category: 'herbs',
    url: 'https://knowledge.askhotep.ai/protocols/#sea-moss-daily',
  },
  {
    id: 'alkaline-breakfast',
    name: 'Alkaline Sunrise Fuel',
    category: 'alkaline',
    url: 'https://knowledge.askhotep.ai/protocols/#alkaline-breakfast',
  },
  {
    id: 'burdock-cleanse',
    name: 'Burdock Blood & Lymph Support',
    category: 'herbs',
    url: 'https://knowledge.askhotep.ai/protocols/#burdock-cleanse',
  },
  {
    id: 'pineal-activation',
    name: 'Pineal Clarity & Mineral Water Cadence',
    category: 'health',
    url: 'https://knowledge.askhotep.ai/protocols/#pineal-activation',
  },
  {
    id: 'electric-mineral-reset',
    name: 'Electric Trace-Mineral Hydration Reset',
    category: 'alkaline',
    url: 'https://knowledge.askhotep.ai/protocols/#electric-mineral-reset',
  },
  {
    id: 'per-ankh-tonic-apothecary',
    name: 'Per-Ankh Tonic Apothecary',
    category: 'herbs',
    url: 'https://knowledge.askhotep.ai/protocols/#per-ankh-tonic-apothecary',
  },
  {
    id: 'kemetic-circadian-mastery',
    name: 'Kemetic Decan Circadian Mastery',
    category: 'health',
    url: 'https://knowledge.askhotep.ai/protocols/#kemetic-circadian-mastery',
  },
  {
    id: 'maat-household-council',
    name: "Ma'at Weekly Household Council",
    category: 'spiritual',
    url: 'https://knowledge.askhotep.ai/protocols/#maat-household-council',
  },
];

export const DAILY_WISDOM_ENTRIES = [
  {
    id: 'maat_reciprocity',
    affirmation: 'I align my words and actions today with truth, balance, and fair reciprocity.',
    historicalFact:
      "In ancient Kemet, Ma'at represented cosmic harmony, truth, and social justice — an ethic practiced daily through fair speech and care for community.",
    sourceAttribution: "Curated Kemetic Archive · Concept of Ma'at (Old & Middle Kingdom texts)",
    proThematicReflection:
      'Where in your week does a small act of fairness or clarity restore calm for everyone involved?',
    proChatPrompt:
      "How did Old and Middle Kingdom Kemetic texts contrast Ma'at with Isfet in everyday life?",
    pairedProtocol: CANONICAL_PROTOCOLS[7],
  },
  {
    id: 'ptahhotep_listening',
    affirmation: 'I listen deeply before speaking, honoring wisdom wherever it appears.',
    historicalFact:
      'The Instruction of Ptahhotep counsels leaders and students alike to listen patiently and learn from both scholars and everyday craftspeople.',
    sourceAttribution: 'Curated Kemetic Archive · Instruction of Ptahhotep (Papyrus Prisse)',
    proThematicReflection:
      'What changes in a difficult conversation when your first goal is understanding accurately rather than winning?',
    proChatPrompt: 'Explain the key maxims on listening and humility in the Instruction of Ptahhotep.',
    pairedProtocol: CANONICAL_PROTOCOLS[0],
  },
  {
    id: 'eloquent_peasant_justice',
    affirmation: 'I stand for fairness with clarity, patience, and dignity.',
    historicalFact:
      'Composed in the Middle Kingdom (c. 2040-1782 BCE), The Tale of the Eloquent Peasant frames justice not as passive rule-keeping, but as active protection of the vulnerable.',
    sourceAttribution: 'Curated Kemetic Archive · Tale of the Eloquent Peasant (Middle Kingdom)',
    proThematicReflection:
      'Why did Middle Kingdom scribes teach civil officials using the voice of a wronged farmer rather than a royal decree?',
    proChatPrompt: 'Walk me through the themes of accountability in The Tale of the Eloquent Peasant.',
    pairedProtocol: CANONICAL_PROTOCOLS[7],
  },
  {
    id: 'amenemope_equanimity',
    affirmation: 'I cultivate a calm, rooted mind rather than reacting in haste.',
    historicalFact:
      "The Instruction of Amenemope contrasts rashness with the 'composed person' (geru maa), likened to a flourishing tree planted beside sunlit water.",
    sourceAttribution: 'Curated Kemetic Archive · Instruction of Amenemope (BM EA 10474)',
    proThematicReflection:
      'What helps you pause between an external frustration and your spoken response?',
    proChatPrompt: "Tell me about the 'geru maa' (truly composed person) in the Instruction of Amenemope.",
    pairedProtocol: CANONICAL_PROTOCOLS[3],
  },
  {
    id: 'imhotep_saqqara',
    affirmation: 'I build enduring work step by step through study and careful craft.',
    historicalFact:
      "Around 2650 BCE during the 3rd Dynasty, the chancellor and architect Imhotep designed the Step Pyramid complex at Saqqara — history's earliest monumental cut-stone architecture.",
    sourceAttribution: 'Curated Kemetic Archive · Step Pyramid Complex at Saqqara (3rd Dynasty)',
    proThematicReflection:
      'How can breaking an ambitious goal into testable, stepped stages make complex work sustainable?',
    proChatPrompt:
      'What archaeological evidence survives about Imhotep and the engineering of the Step Pyramid complex at Saqqara?',
    pairedProtocol: CANONICAL_PROTOCOLS[5],
  },
  {
    id: 'per_ankh_scholarship',
    affirmation: 'I treat learning as a lifelong sanctuary of curiosity and stewardship.',
    historicalFact:
      "Across Kemet, temple institutions called the Per Ankh ('House of Life') served as scriptoria and libraries preserving astronomical, liturgical, and historical scrolls.",
    sourceAttribution: "Curated Kemetic Archive · Per Ankh ('House of Life') institutional records",
    proThematicReflection:
      'What body of verified knowledge are you actively organizing and passing down rather than letting attention scatter?',
    proChatPrompt:
      "How did the Per Ankh ('House of Life') operate in ancient Kemet as library, clinic, and scriptorium?",
    pairedProtocol: CANONICAL_PROTOCOLS[5],
  },
  {
    id: 'kemetic_calendar_cycles',
    affirmation: 'I honor natural seasons of planting, steady effort, and rest.',
    historicalFact:
      'Kemetic astronomers established a 365-day civil calendar organized into three Nile seasons — Akhet (inundation), Peret (emergence/growth), and Shemu (harvest) — alongside observations of Sopdet (Sirius).',
    sourceAttribution: 'Curated Kemetic Archive · Kemetic 365-day civil calendar & decan star tables',
    proThematicReflection:
      'How does aligning your focus window, movement, and rest across ten-day decan intervals improve steadiness?',
    proChatPrompt:
      'Explain how the 365-day Kemetic civil calendar and 36 decan star tables organized seasonal life.',
    pairedProtocol: CANONICAL_PROTOCOLS[6],
  },
  {
    id: 'papyrus_ani_integrity',
    affirmation: 'I keep my conscience light through honesty in small, unseen choices.',
    historicalFact:
      'Chapter 125 of the Book of Coming Forth by Day (attested in manuscripts such as the Papyrus of Ani) preserves the 42 Declarations of Innocence, examining truthfulness, non-harm, and stewardship.',
    sourceAttribution: 'Curated Kemetic Archive · Book of Coming Forth by Day, Ch. 125 (Papyrus of Ani)',
    proThematicReflection:
      'Which concrete everyday habit — honest measure, calm speech, or shared care — feels most relevant to practice today?',
    proChatPrompt:
      'What is the historical context of Chapter 125 in the Book of Coming Forth by Day and its civic values?',
    pairedProtocol: CANONICAL_PROTOCOLS[1],
  },
  {
    id: 'kush_napata_meroe',
    affirmation: 'I carry forward cultural memory with resilience and creative renewal.',
    historicalFact:
      'Centered at Napata and later Meroe (c. 1070 BCE - 350 CE), the Nile Valley Kingdom of Kush built over two hundred pyramids, developed the Meroitic script, and excelled in ironworking.',
    sourceAttribution: 'Curated Kemetic Archive · Nile Valley Archaeology of Napata & Meroe',
    proThematicReflection:
      'What foundational infrastructure — practical skills, household resilience, and margin — underpins your independence?',
    proChatPrompt: 'Compare the archaeological achievements of Napata and Meroe in the Kingdom of Kush.',
    pairedProtocol: CANONICAL_PROTOCOLS[4],
  },
  {
    id: 'giza_precision',
    affirmation: 'I bring patience and precision to the foundations I lay today.',
    historicalFact:
      'Constructed during the 4th Dynasty (c. 2560 BCE) on the Giza plateau, the Great Pyramid was aligned to true cardinal directions within fractions of a degree using stellar/solar surveying.',
    sourceAttribution: 'Curated Kemetic Archive · Old Kingdom Giza Plateau Survey (4th Dynasty)',
    proThematicReflection:
      'What foundation in your household or craft deserves cardinal alignment before adding height?',
    proChatPrompt:
      'How did Old Kingdom surveyors align monuments on the Giza plateau to cardinal directions?',
    pairedProtocol: CANONICAL_PROTOCOLS[6],
  },
  {
    id: 'punt_botanical_stewardship',
    affirmation: "I approach earth's botanical traditions with gratitude and informed care.",
    historicalFact:
      "Reliefs at Deir el-Bahari document 18th-Dynasty ruler Hatshepsut's expedition to the Land of Punt, recording living myrrh trees, aromatic resins, and botanical exchange along the Red Sea.",
    sourceAttribution: 'Curated Kemetic Archive · Temple of Hatshepsut at Deir el-Bahari (18th Dynasty)',
    proThematicReflection:
      'How can you pair gratitude for traditional botanicals with structured observation and clean sourcing?',
    proChatPrompt:
      "Describe the botanical and trade reliefs from Hatshepsut's expedition to Punt at Deir el-Bahari.",
    pairedProtocol: CANONICAL_PROTOCOLS[2],
  },
  {
    id: 'empirical_observation',
    affirmation: 'I observe carefully and verify facts before drawing conclusions.',
    historicalFact:
      'Copied around 1600 BCE from earlier Kemetic sources, the Edwin Smith Papyrus is celebrated in the history of science for organizing cases systematically into examination, observation, and assessment.',
    sourceAttribution: 'Curated Kemetic Archive · Edwin Smith Papyrus (historical science record)',
    proThematicReflection:
      'Where can you replace assumption with calm, documented observation before acting today?',
    proChatPrompt:
      'Walk through the four-step clinical examination method documented in the Edwin Smith Papyrus.',
    pairedProtocol: CANONICAL_PROTOCOLS[0],
  },
];

export function getUtcDayOfYear(date = new Date()) {
  const year = date.getUTCFullYear();
  const startUtc = Date.UTC(year, 0, 1);
  const currentUtc = Date.UTC(year, date.getUTCMonth(), date.getUTCDate());
  const diffDays = Math.floor((currentUtc - startUtc) / 86_400_000) + 1;
  return Math.max(1, Math.min(366, diffDays));
}

export function parseDateToUtcDayOfYear(dateStr) {
  if (typeof dateStr !== 'string') return getUtcDayOfYear(new Date());
  const match = dateStr.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return getUtcDayOfYear(new Date());
  const year = Number.parseInt(match[1], 10);
  const month = Number.parseInt(match[2], 10);
  const day = Number.parseInt(match[3], 10);
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return getUtcDayOfYear(new Date());
  }
  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    return getUtcDayOfYear(new Date());
  }
  return getUtcDayOfYear(parsed);
}

export function computeKemeticCalendar(dayOfYearRaw) {
  const dayOfYear = Math.max(1, Math.min(366, Math.trunc(Number(dayOfYearRaw) || 1)));

  if (dayOfYear <= 120) {
    const dayInSeason = dayOfYear;
    const monthInSeason = Math.floor((dayInSeason - 1) / 30) + 1;
    const dayInMonth = ((dayInSeason - 1) % 30) + 1;
    const decanNumber = Math.min(36, Math.floor((dayOfYear - 1) / 10) + 1);
    return {
      dayOfYear,
      seasonKey: 'akhet',
      seasonName: 'Akhet',
      seasonMeaning: 'Inundation & Renewal',
      monthInSeason,
      dayInSeason,
      dayInMonth,
      decanNumber,
      decanWatchLabel: `Decan Watch ${decanNumber} of 36`,
      badgeText: `Akhet (Inundation) · Decan ${decanNumber}/36`,
    };
  }

  if (dayOfYear <= 240) {
    const dayInSeason = dayOfYear - 120;
    const monthInSeason = Math.floor((dayInSeason - 1) / 30) + 1;
    const dayInMonth = ((dayInSeason - 1) % 30) + 1;
    const decanNumber = Math.min(36, Math.floor((dayOfYear - 1) / 10) + 1);
    return {
      dayOfYear,
      seasonKey: 'peret',
      seasonName: 'Peret',
      seasonMeaning: 'Emergence & Cultivation',
      monthInSeason,
      dayInSeason,
      dayInMonth,
      decanNumber,
      decanWatchLabel: `Decan Watch ${decanNumber} of 36`,
      badgeText: `Peret (Emergence) · Decan ${decanNumber}/36`,
    };
  }

  if (dayOfYear <= 360) {
    const dayInSeason = dayOfYear - 240;
    const monthInSeason = Math.floor((dayInSeason - 1) / 30) + 1;
    const dayInMonth = ((dayInSeason - 1) % 30) + 1;
    const decanNumber = Math.min(36, Math.floor((dayOfYear - 1) / 10) + 1);
    return {
      dayOfYear,
      seasonKey: 'shemu',
      seasonName: 'Shemu',
      seasonMeaning: 'Harvest & Fulfillment',
      monthInSeason,
      dayInSeason,
      dayInMonth,
      decanNumber,
      decanWatchLabel: `Decan Watch ${decanNumber} of 36`,
      badgeText: `Shemu (Harvest) · Decan ${decanNumber}/36`,
    };
  }

  const dayInSeason = Math.min(6, Math.max(1, dayOfYear - 360));
  return {
    dayOfYear,
    seasonKey: 'heriu_renpet',
    seasonName: 'Heriu Renpet',
    seasonMeaning: '5 Epagomenal Days Upon the Year',
    monthInSeason: 1,
    dayInSeason,
    dayInMonth: dayInSeason,
    decanNumber: 36,
    decanWatchLabel: 'Epagomenal Festival Watch (Sopdet Alignment)',
    badgeText: `Heriu Renpet (Day ${dayInSeason}) · Renewal`,
  };
}

export function resolveDailyWisdom(dayOrDate) {
  const dayOfYear =
    typeof dayOrDate === 'number' && Number.isFinite(dayOrDate)
      ? Math.max(1, Math.min(366, Math.trunc(dayOrDate)))
      : getUtcDayOfYear(dayOrDate instanceof Date ? dayOrDate : new Date());

  const calendar = computeKemeticCalendar(dayOfYear);
  const dayIndex = (dayOfYear - 1) % DAILY_WISDOM_ENTRIES.length;
  const entry = DAILY_WISDOM_ENTRIES[dayIndex];

  return {
    dayOfYear,
    calendar,
    entry,
    dayIndex,
    totalEntries: DAILY_WISDOM_ENTRIES.length,
  };
}

export function buildUtmLinks(pillarId, dayOfYear, chatPrompt = '') {
  const safePillar = FOCUS_PILLARS.some((p) => p.id === pillarId) ? pillarId : FOCUS_PILLARS[0].id;
  const clampedDay = Math.max(1, Math.min(366, Math.trunc(Number(dayOfYear) || 1)));
  const utmBase =
    `utm_source=maat_studio&utm_medium=cloud_run_app&utm_campaign=founding_beta_v1013&utm_content=${encodeURIComponent(safePillar)}`;
  const chatQuery = chatPrompt ? `q=${encodeURIComponent(chatPrompt)}&` : '';

  return {
    iosUrl: `https://askhotep.ai/ios/?${utmBase}`,
    androidUrl: `https://askhotep.ai/android/?${utmBase}`,
    pricingUrl: `https://askhotep.ai/pricing/?${utmBase}`,
    dailyUrl: `https://knowledge.askhotep.ai/daily/?day=${clampedDay}&${utmBase}`,
    chatUrl: `https://knowledge.askhotep.ai/chat/?${chatQuery}${utmBase}`,
  };
}

export const MINI_CHRONICLES = [
  {
    id: 'meroe-iron-council',
    title: 'Meroë: Iron & Hafir Council',
    region: 'Nile Valley · Kingdom of Kush',
    era: 'c. 250 BCE',
    pillarId: 'economic_sovereignty',
    summary:
      'Steward Meroë’s ironworks, savannah water reservoirs (hafirs), and Red Sea trade envoys across three council turns.',
    sourceAttribution:
      'Curated Nile Valley Archive · Archaeology of Meroë Iron Furnaces & Musawwarat Hafirs',
    startingStats: { sustenance: 52, craft: 54, maat: 52 },
    turns: [
      {
        title: 'Turn 1 · The Acacia Timber & Furnace Quota',
        prompt:
          'Iron smelters along the Meroë ridge request double charcoal rations to forge plows and spearheads before the trade rains. Elders warn the acacia groves near the riverbanks are thinning.',
        choices: [
          {
            id: 'coppice-rotation',
            label: 'Mandate coppiced acacia rotation & repair existing bellows',
            consequence:
              'Output rises steadily without stripping the watershed; master smiths refine tuyere airflow and cut charcoal waste by a third.',
            deltas: { sustenance: 4, craft: 12, maat: 14 },
          },
          {
            id: 'full-burn',
            label: 'Clear riverbank timber now to maximize seasonal iron ingots',
            consequence:
              'Trade coffers swell fast with heavy ingots, yet dust storms erode nearby millet terraces by late season.',
            deltas: { sustenance: -10, craft: 18, maat: -8 },
          },
        ],
      },
      {
        title: 'Turn 2 · The Great Hafir Before Dry Season',
        prompt:
          'Seasonal wadis fill the stone-lined hafir reservoirs outside Musawwarat. Pastoral herders from the Butana plains arrive requesting guaranteed watering turns alongside royal grain farms.',
        choices: [
          {
            id: 'shared-schedule',
            label: 'Inscribe a public watering ledger shared by herders and farmers',
            consequence:
              'Clear daily turns prevent disputes; herders return the favor by guarding caravan wells and supplying hides to city workshops.',
            deltas: { sustenance: 14, craft: 6, maat: 14 },
          },
          {
            id: 'levy-gates',
            label: 'Gate the reservoir strictly for palace granaries and charge tolls',
            consequence:
              'Palace grain stores peak, but outside clans divert trade caravans toward rival eastern crossings.',
            deltas: { sustenance: 12, craft: -6, maat: -10 },
          },
        ],
      },
      {
        title: 'Turn 3 · The Meroitic Script Trade Compact',
        prompt:
          'Red Sea merchants ask to record long-term iron and cotton tallies solely in Greek commercial shorthand. Kushite scribes propose bilingual stelae pairing cursive Meroitic records for local guilds.',
        choices: [
          {
            id: 'bilingual-guild',
            label: 'Commission bilingual Meroitic-Greek guild records and apprentice local scribes',
            consequence:
              'Local artisans retain full pricing transparency and institutional memory across generations, honoring the Kandake’s treasury charter.',
            deltas: { sustenance: 8, craft: 14, maat: 16 },
          },
          {
            id: 'foreign-ledger',
            label: 'Use external ledgers alone to close the shipment two days faster',
            consequence:
              'Caravans depart early, though local weavers later uncover unverified weight deductions in the off-season audit.',
            deltas: { sustenance: 4, craft: 6, maat: -12 },
          },
        ],
      },
    ],
  },
  {
    id: 'per-ankh-flood-measure',
    title: 'Per Ankh: The Akhet Nilometer',
    region: 'Upper & Lower Kemet',
    era: 'c. 1950 BCE (Middle Kingdom)',
    pillarId: 'kemetic_scholarship',
    summary:
      'Oversee honest Nilometer measurements, Per Ankh library preservation, and household granary reciprocity during Akhet inundation.',
    sourceAttribution:
      'Curated Kemetic Archive · Tale of the Eloquent Peasant & Per Ankh Institutional Records',
    startingStats: { sustenance: 54, craft: 50, maat: 54 },
    turns: [
      {
        title: 'Turn 1 · Reading the Cubit Scale in Public',
        prompt:
          'The Akhet flood peaks two palms lower than last year. A district steward quietly suggests rounding the official cubit reading upward so tax projections look unchanged.',
        choices: [
          {
            id: 'true-measure',
            label: 'Carve the exact cubit height and adjust grain levies proportionally',
            consequence:
              'Farmers keep seed grain for Peret planting instead of fleeing debt; the nome records a calm, honest harvest ledger.',
            deltas: { sustenance: 14, craft: 6, maat: 16 },
          },
          {
            id: 'inflated-cubit',
            label: 'Approve the inflated figure to please the regional inspector',
            consequence:
              'Short-term revenue looks impressive on papyrus, yet three riverside villages exhaust winter seed stock early.',
            deltas: { sustenance: -12, craft: 4, maat: -14 },
          },
        ],
      },
      {
        title: 'Turn 2 · Copying the Fragile Astronomical & Herbal Scrolls',
        prompt:
          'Damp flood air threatens older papyrus rolls in the Per Ankh documenting 36-decan star rises and botanical poultices. Junior scribes are split between copying scrolls and drafting festival hymns.',
        choices: [
          {
            id: 'archive-first',
            label: 'Assign senior copyists to transcribe decan tables and empirical observations first',
            consequence:
              'Clean duplicate rolls survive in dry limestone chests, preserving measurable methods for the next generation of students.',
            deltas: { sustenance: 4, craft: 16, maat: 12 },
          },
          {
            id: 'ceremony-first',
            label: 'Prioritize lavish festival banners and postpone scroll transcription',
            consequence:
              'The procession dazzles visiting dignitaries, but two decan transit columns are lost to mildew.',
            deltas: { sustenance: 2, craft: -10, maat: -6 },
          },
        ],
      },
      {
        title: 'Turn 3 · The Petition at the Granary Steps',
        prompt:
          'A travelling salt trader petitions the court after an estate official seized his donkeys on a narrow towpath. Courtiers urge dismissing the minor claim to save time.',
        choices: [
          {
            id: 'hear-petition',
            label: 'Hear the full testimony and restore the trader’s goods with public restitution',
            consequence:
              'Echoing the Tale of the Eloquent Peasant, fair judgment reassures every caravan that roads under your stewardship obey Ma’at.',
            deltas: { sustenance: 10, craft: 10, maat: 16 },
          },
          {
            id: 'quiet-dismissal',
            label: 'Settle quietly in favor of the estate official to avoid embarrassment',
            consequence:
              'The afternoon docket clears quickly, but smallholders lose trust in the district weighing scales.',
            deltas: { sustenance: -4, craft: 2, maat: -14 },
          },
        ],
      },
    ],
  },
  {
    id: 'sankore-manuscript-exchange',
    title: 'Timbuktu: Sankore Scholar Caravan',
    region: 'West Sahel · Niger Bend',
    era: 'c. 1490 CE',
    pillarId: 'family_order',
    summary:
      'Balance trans-Saharan salt-and-book caravans, household library endowments, and courtyard jurisprudence in Timbuktu.',
    sourceAttribution:
      'Curated Sahel Archive · Timbuktu Manuscript Families & Sankore Scholarly Tradition',
    startingStats: { sustenance: 50, craft: 54, maat: 54 },
    turns: [
      {
        title: 'Turn 1 · Salt Slabs vs. Rag Paper & Ink',
        prompt:
          'A caravan arrives from Taghaza carrying rock salt and rare Venetian rag paper prized by Sankore astronomers and calligraphers. Warehouse space along the Niger port is tight.',
        choices: [
          {
            id: 'balanced-manifest',
            label: 'Reserve half the depot for staple salt and endow paper lots for family libraries',
            consequence:
              'Food preservation stays secure while copyist households produce annotated legal and astronomical commentaries.',
            deltas: { sustenance: 12, craft: 14, maat: 12 },
          },
          {
            id: 'speculate-luxury',
            label: 'Corner luxury trade goods alone and resell at peak dry-season markup',
            consequence:
              'Merchant margins spike briefly, but apprenticeship circles stall for want of affordable paper and ink.',
            deltas: { sustenance: 8, craft: -8, maat: -8 },
          },
        ],
      },
      {
        title: 'Turn 2 · Evening Household Study Circle',
        prompt:
          'Older scholars propose opening courtyard lantern sessions to working artisans, mothers, and teenage apprentices rather than restricting commentary solely to titled jurists.',
        choices: [
          {
            id: 'open-courtyard',
            label: 'Host structured dusk study circles open to artisans and families',
            consequence:
              'Literacy, household bookkeeping, and conflict mediation spread across every ward of the city.',
            deltas: { sustenance: 8, craft: 14, maat: 16 },
          },
          {
            id: 'closed-chamber',
            label: 'Keep debates strictly inside closed private chambers',
            consequence:
              'Treatises stay prestigious, yet everyday families miss practical tools for commercial fairness.',
            deltas: { sustenance: 2, craft: 6, maat: -10 },
          },
        ],
      },
      {
        title: 'Turn 3 · Arbitrating a River-Barge Dispute',
        prompt:
          'Two river guilds dispute who bears loss after a sudden squall damaged a jointly loaded barge of millet and bound treatises. Both sides present written witness contracts.',
        choices: [
          {
            id: 'proportional-reciprocity',
            label: 'Enforce shared-risk maritime precedent and organize joint salvage of the books',
            consequence:
              'Water-logged folios are dried and re-bound by apprentices; both guilds renew their multi-year river compact.',
            deltas: { sustenance: 12, craft: 12, maat: 16 },
          },
          {
            id: 'winner-takes-all',
            label: 'Assign total liability to the smaller boatmen guild to close the case fast',
            consequence:
              'Large financiers cheer briefly, but skilled Niger pilots refuse winter grain charters.',
            deltas: { sustenance: -10, craft: -6, maat: -12 },
          },
        ],
      },
    ],
  },
];

export function clampChronicleStat(value) {
  return Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
}

export function scoreChronicleOutcome(stats) {
  const sustenance = clampChronicleStat(stats?.sustenance);
  const craft = clampChronicleStat(stats?.craft);
  const maat = clampChronicleStat(stats?.maat);
  const avg = Math.round((sustenance + craft + maat) / 3);

  if (maat >= 80 && avg >= 74) {
    return {
      rank: "Scribe of Ma'at",
      average: avg,
      summary:
        'Your council balanced material provision, durable craft, and public fairness — the exact triad celebrated in Kemetic & Sahelian stewardship texts.',
    };
  }
  if (avg >= 60 && maat >= 55) {
    return {
      rank: 'Steward of the Balance',
      average: avg,
      summary:
        'Solid stewardship under real resource pressure. Replay to test whether tighter reciprocity unlocks higher generational stability.',
    };
  }
  return {
    rank: 'Seeker of Order',
    average: avg,
    summary:
      'Short-term trade-offs strained either provision or trust. Try another council path to see how transparent measure restores equilibrium.',
  };
}
