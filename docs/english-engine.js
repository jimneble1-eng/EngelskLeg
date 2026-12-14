/**
 * EngelskLeg English Vocabulary Engine (0. klasse -> 3. klasse+)
 * Native en-GB / en-US pronunciation paired with friendly Danish scaffolding:
 *   L1: Colors & Numbers 1-10 (Listen -> pick swatch / number)
 *   L2: Animals, Food & Everyday (Listen -> pick 1 of 4 clear pictures)
 *   L3: Sports, Toys & Christmas (Listen -> pick 1 of 6 clear pictures)
 *   L4: Picture + Danish word -> read 6 written English words
 *   L5: Spell short English words (3-4 letters, e.g. SUN, DOG, BALL, STAR)
 *   L6+: Short English sentences ("Two yellow bananas", "A blue car")
 */
(function (globalScope) {
  "use strict";

  const LEVEL_INFO = [
    { level: 1, title: "Niveau 1", grade: "0.–1. kl.", desc: "Farver & tal på engelsk (lyt & tryk)" },
    { level: 2, title: "Niveau 2", grade: "1. klasse", desc: "Dyr, mad & hverdag (4 billeder)" },
    { level: 3, title: "Niveau 3", grade: "1.–2. kl.", desc: "Sport, leg & jul (6 billeder)" },
    { level: 4, title: "Niveau 4", grade: "2. klasse", desc: "Se billedet & find det engelske ord" },
    { level: 5, title: "Niveau 5", grade: "2.–3. kl.", desc: "Stav korte engelske ord (SUN, DOG, BALL)" },
    { level: 6, title: "Niveau 6+", grade: "3. klasse", desc: "Små engelske sætninger (A red car)" }
  ];

  const COLORS = [
    { en: "red",    da: "rød",    hex: "#EF4444" },
    { en: "blue",   da: "blå",    hex: "#3B82F6" },
    { en: "green",  da: "grøn",   hex: "#22C55E" },
    { en: "yellow", da: "gul",    hex: "#FACC15" },
    { en: "orange", da: "orange", hex: "#F97316" },
    { en: "purple", da: "lilla",  hex: "#A855F7" },
    { en: "pink",   da: "lyserød",hex: "#EC4899" },
    { en: "black",  da: "sort",   hex: "#1E293B" },
    { en: "white",  da: "hvid",   hex: "#FFFFFF" },
    { en: "brown",  da: "brun",   hex: "#92400E" }
  ];

  const NUMBERS = [
    { en: "one",   da: "et",   num: "1" },
    { en: "two",   da: "to",   num: "2" },
    { en: "three", da: "tre",  num: "3" },
    { en: "four",  da: "fire", num: "4" },
    { en: "five",  da: "fem",  num: "5" },
    { en: "six",   da: "seks", num: "6" },
    { en: "seven", da: "syv",  num: "7" },
    { en: "eight", da: "otte", num: "8" },
    { en: "nine",  da: "ni",   num: "9" },
    { en: "ten",   da: "ti",   num: "10" }
  ];

  const WORDS_L2 = [
    { en: "dog",      da: "hund",    e: "🐶", spell: true },
    { en: "cat",      da: "kat",     e: "🐱", spell: true },
    { en: "lion",     da: "løve",    e: "🦁", spell: true },
    { en: "frog",     da: "frø",     e: "🐸", spell: true },
    { en: "fish",     da: "fisk",    e: "🐟", spell: true },
    { en: "bird",     da: "fugl",    e: "🐦", spell: true },
    { en: "fox",      da: "ræv",     e: "🦊", spell: true },
    { en: "bear",     da: "bjørn",   e: "🐻", spell: true },
    { en: "duck",     da: "and",     e: "🦆", spell: true },
    { en: "pig",      da: "gris",    e: "🐷", spell: true },
    { en: "cow",      da: "ko",      e: "🐄", spell: true },
    { en: "horse",    da: "hest",    e: "🐴", spell: false },
    { en: "shark",    da: "haj",     e: "🦈", spell: false },
    { en: "apple",    da: "æble",    e: "🍎", spell: false },
    { en: "banana",   da: "banan",   e: "🍌", spell: false },
    { en: "pizza",    da: "pizza",   e: "🍕", spell: false },
    { en: "cake",     da: "kage",    e: "🎂", spell: true },
    { en: "ice cream",da: "is",      e: "🍦", spell: false },
    { en: "bread",    da: "brød",    e: "🍞", spell: false },
    { en: "cheese",   da: "ost",     e: "🧀", spell: false },
    { en: "carrot",   da: "gulerod", e: "🥕", spell: false },
    { en: "car",      da: "bil",     e: "🚗", spell: true },
    { en: "bus",      da: "bus",     e: "🚌", spell: true },
    { en: "train",    da: "tog",     e: "🚂", spell: false },
    { en: "bike",     da: "cykel",   e: "🚲", spell: true },
    { en: "house",    da: "hus",     e: "🏠", spell: false },
    { en: "sun",      da: "sol",     e: "☀️", spell: true },
    { en: "moon",     da: "måne",    e: "🌙", spell: true },
    { en: "star",     da: "stjerne", e: "⭐️", spell: true },
    { en: "book",     da: "bog",     e: "📖", spell: true },
    { en: "bed",      da: "seng",    e: "🛏️", spell: true },
    { en: "hat",      da: "hat",     e: "🎩", spell: true }
  ];

  const WORDS_L3 = [
    { en: "football",       da: "fodbold",    e: "⚽️", spell: false },
    { en: "basketball",     da: "basketball", e: "🏀", spell: false },
    { en: "goal",           da: "mål",        e: "🥅", spell: true },
    { en: "gift",           da: "gave",       e: "🎁", spell: true },
    { en: "balloon",        da: "ballon",     e: "🎈", spell: false },
    { en: "snowman",        da: "snemand",    e: "⛄️", spell: false },
    { en: "Santa",          da: "julemand",   e: "🎅", spell: false },
    { en: "Christmas tree", da: "juletræ",    e: "🎄", spell: false },
    { en: "snow",           da: "sne",        e: "❄️", spell: true },
    { en: "rainbow",        da: "regnbue",    e: "🌈", spell: false },
    { en: "rocket",         da: "raket",      e: "🚀", spell: false },
    { en: "dinosaur",       da: "dinosaur",   e: "🦖", spell: false },
    { en: "guitar",         da: "guitar",     e: "🎸", spell: false },
    { en: "drum",           da: "tromme",     e: "🥁", spell: true },
    { en: "backpack",       da: "skoletaske", e: "🎒", spell: false },
    { en: "pencil",         da: "blyant",     e: "✏️", spell: false },
    { en: "king",           da: "konge",      e: "🤴", spell: true },
    { en: "crown",          da: "krone",      e: "👑", spell: false },
    { en: "clock",          da: "ur",         e: "🕒", spell: false },
    { en: "key",            da: "nøgle",      e: "🔑", spell: true },
    { en: "boat",           da: "båd",        e: "⛵️", spell: true },
    { en: "plane",          da: "flyver",     e: "✈️", spell: false },
    { en: "fire truck",     da: "brandbil",   e: "🚒", spell: false },
    { en: "shoe",           da: "sko",        e: "👟", spell: true }
  ];

  const SENTENCES = [
    {
      en: "A red car", da: "En rød bil",
      correct: { visual: "🚗", tint: "#FEE2E2" },
      wrongs: [{ visual: "🚙", tint: "#DBEAFE" }, { visual: "🚕", tint: "#FEF3C7" }, { visual: "🚌", tint: "#FEE2E2" }]
    },
    {
      en: "A blue car", da: "En blå bil",
      correct: { visual: "🚙", tint: "#DBEAFE" },
      wrongs: [{ visual: "🚗", tint: "#FEE2E2" }, { visual: "🚕", tint: "#FEF3C7" }, { visual: "🚲", tint: "#DBEAFE" }]
    },
    {
      en: "Two yellow bananas", da: "To gule bananer",
      correct: { visual: "🍌🍌", tint: "#FEF9C3" },
      wrongs: [{ visual: "🍌", tint: "#FEF9C3" }, { visual: "🍌🍌🍌", tint: "#FEF9C3" }, { visual: "🍎🍎", tint: "#FEE2E2" }]
    },
    {
      en: "Three red apples", da: "Tre røde æbler",
      correct: { visual: "🍎🍎🍎", tint: "#FEE2E2" },
      wrongs: [{ visual: "🍎🍎", tint: "#FEE2E2" }, { visual: "🍏🍏🍏", tint: "#DCFCE7" }, { visual: "🍓🍓🍓", tint: "#FEE2E2" }]
    },
    {
      en: "A green frog", da: "En grøn frø",
      correct: { visual: "🐸", tint: "#DCFCE7" },
      wrongs: [{ visual: "🐸🐸", tint: "#DCFCE7" }, { visual: "🐶", tint: "#FEF3C7" }, { visual: "🐱", tint: "#FEF3C7" }]
    },
    {
      en: "Two cute dogs", da: "To søde hunde",
      correct: { visual: "🐶🐶", tint: "#FEF3C7" },
      wrongs: [{ visual: "🐶", tint: "#FEF3C7" }, { visual: "🐱🐱", tint: "#FEF3C7" }, { visual: "🐶🐶🐶", tint: "#FEF3C7" }]
    },
    {
      en: "Three big gifts", da: "Tre store gaver",
      correct: { visual: "🎁🎁🎁", tint: "#FCE7F3" },
      wrongs: [{ visual: "🎁", tint: "#FCE7F3" }, { visual: "🎁🎁", tint: "#FCE7F3" }, { visual: "🎈🎈🎈", tint: "#FEE2E2" }]
    },
    {
      en: "Two footballs", da: "To fodbolde",
      correct: { visual: "⚽️⚽️", tint: "#DCFCE7" },
      wrongs: [{ visual: "⚽️", tint: "#DCFCE7" }, { visual: "🏀🏀", tint: "#FFEDD5" }, { visual: "⚽️⚽️⚽️", tint: "#DCFCE7" }]
    },
    {
      en: "A yellow sun", da: "En gul sol",
      correct: { visual: "☀️", tint: "#FEF9C3" },
      wrongs: [{ visual: "🌙", tint: "#E0E7FF" }, { visual: "❄️", tint: "#E0F2FE" }, { visual: "🌈", tint: "#FCE7F3" }]
    },
    {
      en: "Two red hearts", da: "To røde hjerter",
      correct: { visual: "❤️❤️", tint: "#FFE4E6" },
      wrongs: [{ visual: "💙💙", tint: "#DBEAFE" }, { visual: "❤️❤️❤️", tint: "#FFE4E6" }, { visual: "💚💚", tint: "#DCFCE7" }]
    },
    {
      en: "A blue heart", da: "Et blåt hjerte",
      correct: { visual: "💙", tint: "#DBEAFE" },
      wrongs: [{ visual: "❤️", tint: "#FFE4E6" }, { visual: "💙💙", tint: "#DBEAFE" }, { visual: "💚", tint: "#DCFCE7" }]
    },
    {
      en: "Two cold ice creams", da: "To kolde is",
      correct: { visual: "🍦🍦", tint: "#FCE7F3" },
      wrongs: [{ visual: "🍦", tint: "#FCE7F3" }, { visual: "🍦🍦🍦", tint: "#FCE7F3" }, { visual: "🎂🎂", tint: "#FEF3C7" }]
    }
  ];

  const ALL_WORDS = [...WORDS_L2, ...WORDS_L3];
  const SPELL_WORDS = ALL_WORDS.filter(w => w.spell);
  const EN_ALPHABET = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function makeChoice(payload, isCorrect) {
    return {
      id: `en_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      isCorrect,
      eliminated: false,
      ...payload
    };
  }

  function genLevel1() {
    // 0.-1. kl.: 55% Colors (swatch tiles), 45% Numbers 1-10
    if (Math.random() < 0.55) {
      const target = pick(COLORS);
      const wrongs = shuffle(COLORS.filter(c => c.en !== target.en)).slice(0, 3);
      return {
        key: `l1c:${target.en}`,
        level: 1,
        mode: "listen-swatch",
        enWord: target.en.toUpperCase(),
        daHint: target.da,
        spokenEn: target.en,
        choices: shuffle([
          makeChoice({ hex: target.hex, label: target.en }, true),
          ...wrongs.map(w => makeChoice({ hex: w.hex, label: w.en }, false))
        ])
      };
    }

    const target = pick(NUMBERS);
    const wrongs = shuffle(NUMBERS.filter(n => n.en !== target.en)).slice(0, 3);
    return {
      key: `l1n:${target.en}`,
      level: 1,
      mode: "listen-number",
      enWord: target.en.toUpperCase(),
      daHint: target.da,
      spokenEn: target.en,
      choices: shuffle([
        makeChoice({ display: target.num, label: target.en }, true),
        ...wrongs.map(w => makeChoice({ display: w.num, label: w.en }, false))
      ])
    };
  }

  function genLevel2() {
    const target = pick(WORDS_L2);
    const wrongs = shuffle(WORDS_L2.filter(w => w.en !== target.en && w.e !== target.e)).slice(0, 3);
    return {
      key: `l2:${target.en}`,
      level: 2,
      mode: "listen-pic",
      enWord: target.en.toUpperCase(),
      daHint: target.da,
      spokenEn: target.en,
      choices: shuffle([
        makeChoice({ display: target.e, label: target.en }, true),
        ...wrongs.map(w => makeChoice({ display: w.e, label: w.en }, false))
      ])
    };
  }

  function genLevel3() {
    const target = pick(WORDS_L3);
    const pool = ALL_WORDS.filter(w => w.en !== target.en && w.e !== target.e);
    const wrongs = shuffle(pool).slice(0, 5);
    return {
      key: `l3:${target.en}`,
      level: 3,
      mode: "listen-pic",
      enWord: target.en.toUpperCase(),
      daHint: target.da,
      spokenEn: target.en,
      choices: shuffle([
        makeChoice({ display: target.e, label: target.en }, true),
        ...wrongs.map(w => makeChoice({ display: w.e, label: w.en }, false))
      ])
    };
  }

  function genLevel4() {
    // Picture + Danish subtitle -> pick written English word out of 6
    const target = pick(ALL_WORDS);
    const wrongs = shuffle(ALL_WORDS.filter(w => w.en !== target.en && w.e !== target.e)).slice(0, 5);
    return {
      key: `l4:${target.en}`,
      level: 4,
      mode: "pic-to-en",
      emoji: target.e,
      daHint: target.da,
      enWord: target.en.toUpperCase(),
      spokenEn: target.en,
      choices: shuffle([
        makeChoice({ display: target.en.toUpperCase(), label: target.en }, true),
        ...wrongs.map(w => makeChoice({ display: w.en.toUpperCase(), label: w.en }, false))
      ])
    };
  }

  function genLevel5() {
    // Spell short English word (3-4 letters) with 2 distractors
    const target = pick(SPELL_WORDS);
    const letters = [...target.en.toUpperCase()];
    const used = new Set(letters);
    const distractors = shuffle(EN_ALPHABET.filter(ch => !used.has(ch))).slice(0, 2);
    const tiles = shuffle([...letters, ...distractors]).map((ch, idx) => ({
      id: `lt_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
      letter: ch,
      used: false
    }));
    return {
      key: `l5:${target.en}`,
      level: 5,
      mode: "spell-en",
      emoji: target.e,
      daHint: target.da,
      enWord: target.en.toUpperCase(),
      letters,
      tiles,
      spokenEn: target.en
    };
  }

  function genLevel6Plus(level) {
    const s = pick(SENTENCES);
    return {
      key: `l6:${s.en}`,
      level,
      mode: "sentence-pic",
      enSentence: s.en,
      daHint: s.da,
      spokenEn: s.en,
      choices: shuffle([
        makeChoice({ display: s.correct.visual, tint: s.correct.tint }, true),
        ...s.wrongs.map(w => makeChoice({ display: w.visual, tint: w.tint }, false))
      ])
    };
  }

  function generateTask(level, recentKeys) {
    const lvl = Math.max(1, level);
    const makeOne = () => {
      switch (lvl) {
        case 1: return genLevel1();
        case 2: return genLevel2();
        case 3: return genLevel3();
        case 4: return genLevel4();
        case 5: return genLevel5();
        default: return genLevel6Plus(lvl);
      }
    };
    let task = makeOne();
    if (recentKeys && recentKeys.size > 0) {
      for (let tries = 0; tries < 14; tries++) {
        if (!recentKeys.has(task.key)) break;
        task = makeOne();
      }
    }
    return task;
  }

  globalScope.EngelskLegEngine = {
    LEVEL_INFO,
    WORD_COUNT: COLORS.length + NUMBERS.length + ALL_WORDS.length,
    SENTENCE_COUNT: SENTENCES.length,
    generateTask
  };
})(typeof window !== "undefined" ? window : globalThis);
