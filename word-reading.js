var WORD_DATA = {
  en: {
    label: "English",
    speechLang: "en-US",
    chartUrl: "Alphabet.html",
    words: [
      // Level 1: Simple CVC words (LKG)
      { word: "cat", syllables: ["c", "at"], meaning: "Cat", emoji: "🐱", level: 1 },
      { word: "dog", syllables: ["d", "og"], meaning: "Dog", emoji: "🐶", level: 1 },
      { word: "sun", syllables: ["s", "un"], meaning: "Sun", emoji: "☀️", level: 1 },
      { word: "hat", syllables: ["h", "at"], meaning: "Hat", emoji: "👒", level: 1 },
      { word: "pen", syllables: ["p", "en"], meaning: "Pen", emoji: "🖊️", level: 1 },
      { word: "bus", syllables: ["b", "us"], meaning: "Bus", emoji: "🚌", level: 1 },
      { word: "cup", syllables: ["c", "up"], meaning: "Cup", emoji: "☕", level: 1 },
      { word: "bed", syllables: ["b", "ed"], meaning: "Bed", emoji: "🛏️", level: 1 },
      { word: "bat", syllables: ["b", "at"], meaning: "Bat", emoji: "🏏", level: 1 },
      { word: "box", syllables: ["b", "ox"], meaning: "Box", emoji: "📦", level: 1 },
      { word: "fan", syllables: ["f", "an"], meaning: "Fan", emoji: "🌀", level: 1 },
      { word: "red", syllables: ["r", "ed"], meaning: "Red", emoji: "🔴", level: 1 },

      // Level 2: Long vowels & digraphs
      { word: "cake", syllables: ["c", "ake"], meaning: "Cake", emoji: "🎂", level: 2 },
      { word: "bike", syllables: ["b", "ike"], meaning: "Bike", emoji: "🚲", level: 2 },
      { word: "boat", syllables: ["b", "oat"], meaning: "Boat", emoji: "⛵", level: 2 },
      { word: "tree", syllables: ["tr", "ee"], meaning: "Tree", emoji: "🌳", level: 2 },
      { word: "rain", syllables: ["r", "ain"], meaning: "Rain", emoji: "🌧️", level: 2 },
      { word: "ship", syllables: ["sh", "ip"], meaning: "Ship", emoji: "🚢", level: 2 },
      { word: "star", syllables: ["st", "ar"], meaning: "Star", emoji: "⭐", level: 2 },
      { word: "book", syllables: ["b", "ook"], meaning: "Book", emoji: "📖", level: 2 },
      { word: "fish", syllables: ["f", "ish"], meaning: "Fish", emoji: "🐟", level: 2 },
      { word: "moon", syllables: ["m", "oon"], meaning: "Moon", emoji: "🌙", level: 2 },
      { word: "frog", syllables: ["fr", "og"], meaning: "Frog", emoji: "🐸", level: 2 },
      { word: "duck", syllables: ["d", "uck"], meaning: "Duck", emoji: "🦆", level: 2 },

      // Level 3: Multi-syllable words
      { word: "apple", syllables: ["ap", "ple"], meaning: "Apple", emoji: "🍎", level: 3 },
      { word: "mango", syllables: ["man", "go"], meaning: "Mango", emoji: "🥭", level: 3 },
      { word: "water", syllables: ["wa", "ter"], meaning: "Water", emoji: "💧", level: 3 },
      { word: "tiger", syllables: ["ti", "ger"], meaning: "Tiger", emoji: "🐯", level: 3 },
      { word: "happy", syllables: ["hap", "py"], meaning: "Happy", emoji: "😊", level: 3 },
      { word: "flower", syllables: ["flow", "er"], meaning: "Flower", emoji: "🌸", level: 3 },
      { word: "pencil", syllables: ["pen", "cil"], meaning: "Pencil", emoji: "✏️", level: 3 },
      { word: "monkey", syllables: ["mon", "key"], meaning: "Monkey", emoji: "🐒", level: 3 },
      { word: "garden", syllables: ["gar", "den"], meaning: "Garden", emoji: "🏡", level: 3 },
      { word: "rabbit", syllables: ["rab", "bit"], meaning: "Rabbit", emoji: "🐰", level: 3 },
      { word: "planet", syllables: ["plan", "et"], meaning: "Planet", emoji: "🪐", level: 3 },
      { word: "rocket", syllables: ["rock", "et"], meaning: "Rocket", emoji: "🚀", level: 3 },

      // Level 4: Complex & 4th Standard words
      { word: "elephant", syllables: ["el", "e", "phant"], meaning: "Elephant", emoji: "🐘", level: 4 },
      { word: "butterfly", syllables: ["but", "ter", "fly"], meaning: "Butterfly", emoji: "🦋", level: 4 },
      { word: "umbrella", syllables: ["um", "brel", "la"], meaning: "Umbrella", emoji: "☂️", level: 4 },
      { word: "computer", syllables: ["com", "pu", "ter"], meaning: "Computer", emoji: "💻", level: 4 },
      { word: "hospital", syllables: ["hos", "pi", "tal"], meaning: "Hospital", emoji: "🏥", level: 4 },
      { word: "mountain", syllables: ["moun", "tain"], meaning: "Mountain", emoji: "⛰️", level: 4 },
      { word: "bicycle", syllables: ["bi", "cy", "cle"], meaning: "Bicycle", emoji: "🚲", level: 4 },
      { word: "calendar", syllables: ["cal", "en", "dar"], meaning: "Calendar", emoji: "📅", level: 4 },
      { word: "treasure", syllables: ["trea", "sure"], meaning: "Treasure", emoji: "💎", level: 4 },
      { word: "adventure", syllables: ["ad", "ven", "ture"], meaning: "Adventure", emoji: "🧭", level: 4 },
      { word: "strawberry", syllables: ["straw", "ber", "ry"], meaning: "Strawberry", emoji: "🍓", level: 4 },
      { word: "watermelon", syllables: ["wa", "ter", "mel", "on"], meaning: "Watermelon", emoji: "🍉", level: 4 },
      { word: "chocolate", syllables: ["choc", "o", "late"], meaning: "Chocolate", emoji: "🍫", level: 4 },
      { word: "scientist", syllables: ["sci", "en", "tist"], meaning: "Scientist", emoji: "🔬", level: 4 },
      { word: "astronaut", syllables: ["as", "tro", "naut"], meaning: "Astronaut", emoji: "👩‍🚀", level: 4 },
      { word: "vegetable", syllables: ["veg", "e", "ta", "ble"], meaning: "Vegetable", emoji: "🥦", level: 4 },
      { word: "celebrate", syllables: ["cel", "e", "brate"], meaning: "Celebrate", emoji: "🎉", level: 4 },
      { word: "beautiful", syllables: ["beau", "ti", "ful"], meaning: "Beautiful", emoji: "✨", level: 4 }
    ]
  },
  te: {
    label: "తెలుగు (Telugu)",
    speechLang: "te-IN",
    chartUrl: "teluguAlpha.html",
    words: [
      // Level 1: Simple words (no matras)
      { word: "కల", syllables: ["క", "ల"], meaning: "Dream", emoji: "💭", level: 1 },
      { word: "వన", syllables: ["వ", "న"], meaning: "Forest", emoji: "🌲", level: 1 },
      { word: "గద", syllables: ["గ", "ద"], meaning: "Mace / Room", emoji: "🏠", level: 1 },
      { word: "పలక", syllables: ["ప", "ల", "క"], meaning: "Slate", emoji: "📝", level: 1 },
      { word: "నడక", syllables: ["న", "డ", "క"], meaning: "Walk", emoji: "🚶", level: 1 },
      { word: "కలం", syllables: ["క", "లం"], meaning: "Pen", emoji: "🖊️", level: 1 },
      { word: "పడవ", syllables: ["ప", "డ", "వ"], meaning: "Boat", emoji: "⛵", level: 1 },
      { word: "అరక", syllables: ["అ", "ర", "క"], meaning: "Plough", emoji: "🌾", level: 1 },

      // Level 2: Matra words
      { word: "కాకి", syllables: ["కా", "కి"], meaning: "Crow", emoji: "🐦", level: 2 },
      { word: "పాలు", syllables: ["పా", "లు"], meaning: "Milk", emoji: "🥛", level: 2 },
      { word: "పూలు", syllables: ["పూ", "లు"], meaning: "Flowers", emoji: "🌸", level: 2 },
      { word: "కోతి", syllables: ["కో", "తి"], meaning: "Monkey", emoji: "🐒", level: 2 },
      { word: "చేయి", syllables: ["చే", "యి"], meaning: "Hand", emoji: "✋", level: 2 },
      { word: "రాజు", syllables: ["రా", "జు"], meaning: "King", emoji: "👑", level: 2 },
      { word: "తాత", syllables: ["తా", "త"], meaning: "Grandfather", emoji: "👴", level: 2 },
      { word: "నీరు", syllables: ["నీ", "రు"], meaning: "Water", emoji: "💧", level: 2 },

      // Level 3: Ottulu / Conjunct words
      { word: "అమ్మ", syllables: ["అ", "మ్మ"], meaning: "Mother", emoji: "👩", level: 3 },
      { word: "నాన్న", syllables: ["నా", "న్న"], meaning: "Father", emoji: "👨", level: 3 },
      { word: "అక్క", syllables: ["అ", "క్క"], meaning: "Elder Sister", emoji: "👧", level: 3 },
      { word: "చెట్టు", syllables: ["చె", "ట్టు"], meaning: "Tree", emoji: "🌳", level: 3 },
      { word: "పిల్లి", syllables: ["పి", "ల్లి"], meaning: "Cat", emoji: "🐱", level: 3 },
      { word: "మొగ్గ", syllables: ["మొ", "గ్గ"], meaning: "Bud", emoji: "🌷", level: 3 },
      { word: "బస్సు", syllables: ["బ", "స్సు"], meaning: "Bus", emoji: "🚌", level: 3 },
      { word: "కళ్ళు", syllables: ["క", "ళ్ళు"], meaning: "Eyes", emoji: "👀", level: 3 },

      // Level 4: Complex words
      { word: "పాఠశాల", syllables: ["పా", "ఠ", "శా", "ల"], meaning: "School", emoji: "🏫", level: 4 },
      { word: "సీతాకోకచిలుక", syllables: ["సీ", "తా", "కో", "క", "చి", "లు", "క"], meaning: "Butterfly", emoji: "🦋", level: 4 },
      { word: "పుస్తకం", syllables: ["పు", "స్త", "కం"], meaning: "Book", emoji: "📖", level: 4 },
      { word: "ఆకాశం", syllables: ["ఆ", "కా", "శం"], meaning: "Sky", emoji: "🌤️", level: 4 },
      { word: "ఉపాధ్యాయుడు", syllables: ["ఉ", "పా", "ధ్యా", "యు", "డు"], meaning: "Teacher", emoji: "👩‍🏫", level: 4 },
      { word: "చంద్రుడు", syllables: ["చం", "ద్రు", "డు"], meaning: "Moon", emoji: "🌙", level: 4 },
      { word: "సూర్యుడు", syllables: ["సూ", "ర్యు", "డు"], meaning: "Sun", emoji: "☀️", level: 4 },
      { word: "నక్షత్రం", syllables: ["న", "క్ష", "త్రం"], meaning: "Star", emoji: "⭐", level: 4 },
      { word: "సముద్రం", syllables: ["స", "ము", "ద్రం"], meaning: "Ocean", emoji: "🌊", level: 4 },
      { word: "విద్యార్థి", syllables: ["వి", "ద్యా", "ర్థి"], meaning: "Student", emoji: "🎒", level: 4 }
    ]
  },
  hi: {
    label: "हिंदी (Hindi)",
    speechLang: "hi-IN",
    chartUrl: "hindiAlpha.html",
    words: [
      // Level 1: Simple words (no matras)
      { word: "घर", syllables: ["घ", "र"], meaning: "Home", emoji: "🏠", level: 1 },
      { word: "फल", syllables: ["फ", "ल"], meaning: "Fruit", emoji: "🍎", level: 1 },
      { word: "नल", syllables: ["न", "ल"], meaning: "Tap", emoji: "🚰", level: 1 },
      { word: "बस", syllables: ["ब", "स"], meaning: "Bus", emoji: "🚌", level: 1 },
      { word: "कमल", syllables: ["क", "म", "ल"], meaning: "Lotus", emoji: "🪷", level: 1 },
      { word: "मटर", syllables: ["म", "ट", "र"], meaning: "Peas", emoji: "🫛", level: 1 },
      { word: "सड़क", syllables: ["स", "ड़", "क"], meaning: "Road", emoji: "🛣️", level: 1 },
      { word: "नमक", syllables: ["न", "म", "क"], meaning: "Salt", emoji: "🧂", level: 1 },

      // Level 2: Matra words
      { word: "आम", syllables: ["आ", "म"], meaning: "Mango", emoji: "🥭", level: 2 },
      { word: "फूल", syllables: ["फू", "ल"], meaning: "Flower", emoji: "🌸", level: 2 },
      { word: "केला", syllables: ["के", "ला"], meaning: "Banana", emoji: "🍌", level: 2 },
      { word: "मोर", syllables: ["मो", "र"], meaning: "Peacock", emoji: "🦚", level: 2 },
      { word: "किताब", syllables: ["कि", "ता", "ब"], meaning: "Book", emoji: "📖", level: 2 },
      { word: "तारा", syllables: ["ता", "रा"], meaning: "Star", emoji: "⭐", level: 2 },
      { word: "पानी", syllables: ["पा", "नी"], meaning: "Water", emoji: "💧", level: 2 },
      { word: "गाय", syllables: ["गा", "य"], meaning: "Cow", emoji: "🐄", level: 2 },

      // Level 3: Conjunct words
      { word: "बच्चा", syllables: ["ब", "च्चा"], meaning: "Child", emoji: "🧒", level: 3 },
      { word: "बिल्ली", syllables: ["बि", "ल्ली"], meaning: "Cat", emoji: "🐱", level: 3 },
      { word: "कुत्ता", syllables: ["कु", "त्ता"], meaning: "Dog", emoji: "🐶", level: 3 },
      { word: "चिट्ठी", syllables: ["चि", "ट्ठी"], meaning: "Letter", emoji: "✉️", level: 3 },
      { word: "मित्र", syllables: ["मि", "त्र"], meaning: "Friend", emoji: "🤝", level: 3 },
      { word: "पत्ता", syllables: ["प", "त्ता"], meaning: "Leaf", emoji: "🍃", level: 3 },
      { word: "अम्मा", syllables: ["अ", "म्मा"], meaning: "Mother", emoji: "👩", level: 3 },
      { word: "लड्डू", syllables: ["ल", "ड्डू"], meaning: "Laddu", emoji: "🟠", level: 3 },

      // Level 4: Complex words
      { word: "विद्यालय", syllables: ["वि", "द्या", "ल", "य"], meaning: "School", emoji: "🏫", level: 4 },
      { word: "तितली", syllables: ["ति", "त", "ली"], meaning: "Butterfly", emoji: "🦋", level: 4 },
      { word: "सूरजमुखी", syllables: ["सू", "र", "ज", "मु", "खी"], meaning: "Sunflower", emoji: "🌻", level: 4 },
      { word: "इंद्रधनुष", syllables: ["इं", "द्र", "ध", "नु", "ष"], meaning: "Rainbow", emoji: "🌈", level: 4 },
      { word: "पुस्तकालय", syllables: ["पु", "स्त", "का", "ल", "य"], meaning: "Library", emoji: "📚", level: 4 },
      { word: "चिकित्सालय", syllables: ["चि", "कि", "त्सा", "ल", "य"], meaning: "Hospital", emoji: "🏥", level: 4 },
      { word: "पर्यावरण", syllables: ["प", "र्या", "व", "र", "ण"], meaning: "Environment", emoji: "🌍", level: 4 },
      { word: "वैज्ञानिक", syllables: ["वै", "ज्ञा", "नि", "क"], meaning: "Scientist", emoji: "🔬", level: 4 },
      { word: "अध्यापक", syllables: ["अ", "ध्या", "प", "क"], meaning: "Teacher", emoji: "👩‍🏫", level: 4 },
      { word: "अंतरिक्ष", syllables: ["अं", "त", "रि", "क्ष"], meaning: "Space", emoji: "🚀", level: 4 }
    ]
  },
  ur: {
    label: "اردو (Urdu)",
    speechLang: "ur-PK",
    chartUrl: "urduAlpha.html",
    words: [
      // Level 1: Simple words
      { word: "گھر", syllables: ["گھ", "ر"], meaning: "Home", emoji: "🏠", level: 1 },
      { word: "پھل", syllables: ["پھ", "ل"], meaning: "Fruit", emoji: "🍎", level: 1 },
      { word: "بس", syllables: ["ب", "س"], meaning: "Bus", emoji: "🚌", level: 1 },
      { word: "نل", syllables: ["ن", "ل"], meaning: "Tap", emoji: "🚰", level: 1 },
      { word: "قلم", syllables: ["ق", "ل", "م"], meaning: "Pen", emoji: "🖊️", level: 1 },
      { word: "نمک", syllables: ["ن", "م", "ک"], meaning: "Salt", emoji: "🧂", level: 1 },

      // Level 2: Long vowel / Matra words
      { word: "آم", syllables: ["آ", "م"], meaning: "Mango", emoji: "🥭", level: 2 },
      { word: "پھول", syllables: ["پھو", "ل"], meaning: "Flower", emoji: "🌸", level: 2 },
      { word: "کیلا", syllables: ["کی", "لا"], meaning: "Banana", emoji: "🍌", level: 2 },
      { word: "مور", syllables: ["مو", "ر"], meaning: "Peacock", emoji: "🦚", level: 2 },
      { word: "کتاب", syllables: ["ک", "تا", "ب"], meaning: "Book", emoji: "📖", level: 2 },
      { word: "پانی", syllables: ["پا", "نی"], meaning: "Water", emoji: "💧", level: 2 },

      // Level 3: Conjunct / Tashdeed words
      { word: "امی", syllables: ["ا", "می"], meaning: "Mother", emoji: "👩", level: 3 },
      { word: "ابو", syllables: ["ا", "بو"], meaning: "Father", emoji: "👨", level: 3 },
      { word: "بلی", syllables: ["ب", "لی"], meaning: "Cat", emoji: "🐱", level: 3 },
      { word: "کتا", syllables: ["ک", "تا"], meaning: "Dog", emoji: "🐶", level: 3 },
      { word: "بچہ", syllables: ["ب", "چہ"], meaning: "Child", emoji: "🧒", level: 3 },
      { word: "پتہ", syllables: ["پ", "تہ"], meaning: "Leaf", emoji: "🍃", level: 3 },

      // Level 4: Complex words
      { word: "اسکول", syllables: ["ا", "سکو", "ل"], meaning: "School", emoji: "🏫", level: 4 },
      { word: "تتلی", syllables: ["ت", "ت", "لی"], meaning: "Butterfly", emoji: "🦋", level: 4 },
      { word: "ہسپتال", syllables: ["ہ", "سپ", "تا", "ل"], meaning: "Hospital", emoji: "🏥", level: 4 },
      { word: "آسمان", syllables: ["آ", "س", "ما", "ن"], meaning: "Sky", emoji: "🌤️", level: 4 },
      { word: "سمندر", syllables: ["س", "من", "در"], meaning: "Ocean", emoji: "🌊", level: 4 },
      { word: "پہاڑ", syllables: ["پ", "ہا", "ڑ"], meaning: "Mountain", emoji: "⛰️", level: 4 },
      { word: "سائنس", syllables: ["سا", "ئ", "نس"], meaning: "Science", emoji: "🔬", level: 4 },
      { word: "کمپیوٹر", syllables: ["کم", "پیو", "ٹر"], meaning: "Computer", emoji: "💻", level: 4 },
      { word: "خوبصورت", syllables: ["خو", "ب", "صو", "رت"], meaning: "Beautiful", emoji: "✨", level: 4 },
      { word: "دوست", syllables: ["دو", "ست"], meaning: "Friend", emoji: "🤝", level: 4 }
    ]
  },
  ar: {
    label: "العربية (Arabic)",
    speechLang: "ar-SA",
    chartUrl: "arabicAlpha.html",
    words: [
      // Level 1: Simple 3-letter words
      { word: "قَلَم", syllables: ["قَ", "لَ", "م"], meaning: "Pen", emoji: "🖊️", level: 1 },
      { word: "بَيْت", syllables: ["بَ", "يْ", "ت"], meaning: "House", emoji: "🏠", level: 1 },
      { word: "شَمْس", syllables: ["شَ", "مْ", "س"], meaning: "Sun", emoji: "☀️", level: 1 },
      { word: "قَمَر", syllables: ["قَ", "مَ", "ر"], meaning: "Moon", emoji: "🌙", level: 1 },
      { word: "بَحْر", syllables: ["بَ", "حْ", "ر"], meaning: "Sea", emoji: "🌊", level: 1 },
      { word: "نَهْر", syllables: ["نَ", "هْ", "ر"], meaning: "River", emoji: "🏞️", level: 1 },

      // Level 2: Long vowel / Madd words
      { word: "كِتَاب", syllables: ["كِ", "تَا", "ب"], meaning: "Book", emoji: "📖", level: 2 },
      { word: "مَاء", syllables: ["مَا", "ء"], meaning: "Water", emoji: "💧", level: 2 },
      { word: "نُور", syllables: ["نُو", "ر"], meaning: "Light", emoji: "💡", level: 2 },
      { word: "فِيل", syllables: ["فِي", "ل"], meaning: "Elephant", emoji: "🐘", level: 2 },
      { word: "تَاج", syllables: ["تَا", "ج"], meaning: "Crown", emoji: "👑", level: 2 },
      { word: "سَمَاء", syllables: ["سَ", "مَا", "ء"], meaning: "Sky", emoji: "🌤️", level: 2 },

      // Level 3: Shadda / Combined words
      { word: "أُمّ", syllables: ["أُ", "مّ"], meaning: "Mother", emoji: "👩", level: 3 },
      { word: "قِطَّة", syllables: ["قِ", "طَّ", "ة"], meaning: "Cat", emoji: "🐱", level: 3 },
      { word: "تُفَّاح", syllables: ["تُ", "فَّا", "ح"], meaning: "Apple", emoji: "🍎", level: 3 },
      { word: "بَطَّة", syllables: ["بَ", "طَّ", "ة"], meaning: "Duck", emoji: "🦆", level: 3 },
      { word: "سَيَّارَة", syllables: ["سَ", "يَّا", "رَ", "ة"], meaning: "Car", emoji: "🚗", level: 3 },
      { word: "شَجَرَة", syllables: ["شَ", "جَ", "رَ", "ة"], meaning: "Tree", emoji: "🌳", level: 3 },

      // Level 4: Complex words
      { word: "مَدْرَسَة", syllables: ["مَ", "دْ", "رَ", "سَ", "ة"], meaning: "School", emoji: "🏫", level: 4 },
      { word: "فَرَاشَة", syllables: ["فَ", "رَا", "شَ", "ة"], meaning: "Butterfly", emoji: "🦋", level: 4 },
      { word: "مُسْتَشْفَى", syllables: ["مُ", "سْ", "تَ", "شْ", "فَى"], meaning: "Hospital", emoji: "🏥", level: 4 },
      { word: "بُرْتُقَال", syllables: ["بُ", "رْ", "تُ", "قَا", "ل"], meaning: "Orange", emoji: "🍊", level: 4 },
      { word: "حَدِيقَة", syllables: ["حَ", "دِي", "قَ", "ة"], meaning: "Garden", emoji: "🏡", level: 4 },
      { word: "مَكْتَبَة", syllables: ["مَ", "كْ", "تَ", "بَ", "ة"], meaning: "Library", emoji: "📚", level: 4 },
      { word: "طَائِرَة", syllables: ["طَ", "ائِ", "رَ", "ة"], meaning: "Airplane", emoji: "✈️", level: 4 },
      { word: "مُعَلِّم", syllables: ["مُ", "عَ", "لِّ", "م"], meaning: "Teacher", emoji: "👩‍🏫", level: 4 },
      { word: "كَوْكَب", syllables: ["كَ", "وْ", "كَ", "ب"], meaning: "Planet", emoji: "🪐", level: 4 },
      { word: "أَسَد", syllables: ["أَ", "سَ", "د"], meaning: "Lion", emoji: "🦁", level: 4 }
    ]
  }
};

var app = angular.module("newApp", []);

app.directive('loader', function($http, $templateCache) {
  return {
    restrict: 'E',
    link: function(scope, element) {
      $http.get('loader.html', { cache: $templateCache }).then(function(response) {
        element.html(response.data);
      });
    }
  };
});

app.controller('wordReadingCtrl', function($scope, $timeout) {
  var params = new URLSearchParams(window.location.search);
  var rawLang = params.get('lang');
  $scope.langLocked = !!(rawLang && WORD_DATA[rawLang]);
  var initialLang = $scope.langLocked ? rawLang : 'te';

  $scope.languages = [
    { id: 'en', label: 'English' },
    { id: 'te', label: 'తెలుగు (Telugu)' },
    { id: 'hi', label: 'हिंदी (Hindi)' },
    { id: 'ur', label: 'اردو (Urdu)' },
    { id: 'ar', label: 'العربية (Arabic)' }
  ];
  $scope.levels = [
    { id: 0, label: 'All Levels' },
    { id: 1, label: 'Level 1: Simple' },
    { id: 2, label: 'Level 2: Matras' },
    { id: 3, label: 'Level 3: Conjuncts' },
    { id: 4, label: 'Level 4: Complex' }
  ];
  $scope.modes = [
    { id: 'learn', label: '📖 Learn' },
    { id: 'practise', label: '🧩 Practise' },
    { id: 'test', label: '🎯 Test' }
  ];

  $scope.lang = initialLang;
  $scope.level = 0;
  $scope.mode = 'learn';

  // Learn state
  $scope.learnIdx = 0;

  // Practise state
  $scope.practiseIdx = 0;
  $scope.practiseTiles = [];
  $scope.placedTiles = [];
  $scope.practiseStatus = '';
  $scope.hideTargetWord = false;

  // Test state
  $scope.testQuestions = [];
  $scope.testIdx = 0;
  $scope.testScore = 0;
  $scope.testStreak = 0;
  $scope.testAnswered = false;
  $scope.testCorrect = false;
  $scope.testSelectedWord = '';
  $scope.testMissed = [];
  $scope.testDone = false;

  var PROGRESS_KEY = 'aforapple-quiz-progress';

  function saveTestProgress(score, total) {
    try {
      var raw = localStorage.getItem(PROGRESS_KEY);
      var entries = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(entries)) entries = [];
      entries.push({
        page: document.title,
        lang: $scope.lang,
        level: $scope.level,
        score: score,
        total: total,
        date: new Date().toISOString()
      });
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(entries.slice(-20)));
    } catch (e) {}
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  $scope.getChartUrl = function() {
    return WORD_DATA[$scope.lang].chartUrl;
  };

  $scope.isRtl = function() {
    return $scope.lang === 'ur' || $scope.lang === 'ar';
  };

  $scope.getTitle = function() {
    var titles = {
      en: 'English Word Reading',
      te: 'తెలుగు పదాలు చదవడం',
      hi: 'हिंदी शब्द पढ़ना',
      ur: 'اردو الفاظ پڑھنا',
      ar: 'قراءة الكلمات العربية'
    };
    return titles[$scope.lang] || titles.te;
  };

  $scope.getPool = function() {
    var all = WORD_DATA[$scope.lang].words;
    if ($scope.level === 0) return all;
    return all.filter(function(w) { return w.level === $scope.level; });
  };

  $scope.speak = function(text) {
    if (!text) return;
    var lang = WORD_DATA[$scope.lang].speechLang;
    if (window.AFORAPPLE_TTS) {
      window.AFORAPPLE_TTS.speak(text, lang, 0.82);
      return;
    }
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    var utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = 0.82;
    window.speechSynthesis.speak(utter);
  };

  // --- Learn ---
  $scope.currentLearnWord = function() {
    var pool = $scope.getPool();
    return pool[$scope.learnIdx] || pool[0];
  };

  $scope.selectLearnWord = function(idx) {
    $scope.learnIdx = idx;
    $scope.speak($scope.currentLearnWord().word);
  };

  $scope.prevLearn = function() {
    var pool = $scope.getPool();
    $scope.learnIdx = ($scope.learnIdx - 1 + pool.length) % pool.length;
    $scope.speak($scope.currentLearnWord().word);
  };

  $scope.nextLearn = function() {
    var pool = $scope.getPool();
    $scope.learnIdx = ($scope.learnIdx + 1) % pool.length;
    $scope.speak($scope.currentLearnWord().word);
  };

  // --- Practise ---
  $scope.currentPractiseWord = function() {
    var pool = $scope.getPool();
    return pool[$scope.practiseIdx] || pool[0];
  };

  $scope.setupPractiseRound = function() {
    var pool = $scope.getPool();
    var target = $scope.currentPractiseWord();
    var distractorSyllables = [];

    pool.forEach(function(w) {
      if (w.word !== target.word) {
        w.syllables.forEach(function(s) {
          if (target.syllables.indexOf(s) === -1 && distractorSyllables.indexOf(s) === -1) {
            distractorSyllables.push(s);
          }
        });
      }
    });

    var extras = shuffle(distractorSyllables).slice(0, 2);
    var combined = target.syllables.concat(extras);
    $scope.practiseTiles = shuffle(combined).map(function(s, i) {
      return { id: i, text: s, used: false };
    });
    $scope.placedTiles = [];
    $scope.practiseStatus = '';
  };

  $scope.pickTile = function(tile) {
    if (tile.used || $scope.practiseStatus === 'correct') return;
    tile.used = true;
    $scope.placedTiles.push(tile);
    $scope.practiseStatus = '';
    $scope.speak(tile.text);
  };

  $scope.removePlacedTile = function(tile, idx) {
    if ($scope.practiseStatus === 'correct') return;
    tile.used = false;
    $scope.placedTiles.splice(idx, 1);
    $scope.practiseStatus = '';
  };

  $scope.checkPractise = function() {
    var target = $scope.currentPractiseWord();
    var built = $scope.placedTiles.map(function(t) { return t.text; }).join('');
    if (built === target.syllables.join('')) {
      $scope.practiseStatus = 'correct';
      $scope.speak(target.word);
      if (typeof confetti === 'function' && (!window.settings || settings.confettiEnabled !== false)) {
        confetti({ particleCount: 35, spread: 80, origin: { y: 0.6 } });
      }
    } else {
      $scope.practiseStatus = 'wrong';
    }
  };

  $scope.nextPractise = function() {
    var pool = $scope.getPool();
    $scope.practiseIdx = ($scope.practiseIdx + 1) % pool.length;
    $scope.setupPractiseRound();
    $scope.speak($scope.currentPractiseWord().word);
  };

  // --- Test ---
  $scope.startTest = function() {
    var pool = $scope.getPool();
    var count = Math.min(10, pool.length);
    var targets = shuffle(pool).slice(0, count);

    $scope.testQuestions = targets.map(function(target) {
      var distractors = shuffle(pool.filter(function(w) {
        return w.word !== target.word;
      })).slice(0, 3);
      return {
        target: target,
        options: shuffle([target].concat(distractors))
      };
    });

    $scope.testIdx = 0;
    $scope.testScore = 0;
    $scope.testStreak = 0;
    $scope.testAnswered = false;
    $scope.testCorrect = false;
    $scope.testSelectedWord = '';
    $scope.testMissed = [];
    $scope.testDone = false;

  var PROGRESS_KEY = 'aforapple-quiz-progress';

  function saveTestProgress(score, total) {
    try {
      var raw = localStorage.getItem(PROGRESS_KEY);
      var entries = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(entries)) entries = [];
      entries.push({
        page: document.title,
        lang: $scope.lang,
        level: $scope.level,
        score: score,
        total: total,
        date: new Date().toISOString()
      });
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(entries.slice(-20)));
    } catch (e) {}
  }

    if ($scope.testQuestions.length) {
      $scope.speak($scope.testQuestions[0].target.word);
    }
  };

  $scope.currentTestQuestion = function() {
    return $scope.testQuestions[$scope.testIdx];
  };

  $scope.chooseTestOption = function(opt) {
    if ($scope.testAnswered) return;
    var q = $scope.currentTestQuestion();
    $scope.testAnswered = true;
    $scope.testSelectedWord = opt.word;

    if (opt.word === q.target.word) {
      $scope.testCorrect = true;
      $scope.testScore += 1;
      $scope.testStreak += 1;
      if (typeof confetti === 'function' && (!window.settings || settings.confettiEnabled !== false)) {
        confetti({ particleCount: 35, spread: 80, origin: { y: 0.6 } });
      }
    } else {
      $scope.testCorrect = false;
      $scope.testStreak = 0;
      $scope.testMissed.push(q.target);
    }
  };

  $scope.nextTestQuestion = function() {
    if ($scope.testIdx + 1 < $scope.testQuestions.length) {
      $scope.testIdx += 1;
      $scope.testAnswered = false;
      $scope.testCorrect = false;
      $scope.testSelectedWord = '';
      $scope.speak($scope.currentTestQuestion().target.word);
    } else {
      $scope.testDone = true;
      saveTestProgress($scope.testScore, $scope.testQuestions.length);
      if ($scope.testScore === $scope.testQuestions.length && typeof confetti === 'function' && (!window.settings || settings.confettiEnabled !== false)) {
        confetti({ particleCount: 80, spread: 120, origin: { y: 0.5 } });
      }
    }
  };

  // --- Switching ---
  function refreshCurrentMode() {
    $scope.learnIdx = 0;
    $scope.practiseIdx = 0;
    if ($scope.mode === 'practise') {
      $scope.setupPractiseRound();
    } else if ($scope.mode === 'test') {
      $scope.startTest();
    }
  }

  $scope.setLang = function(langId) {
    $scope.lang = langId;
    refreshCurrentMode();
  };

  $scope.setLevel = function(lvlId) {
    $scope.level = lvlId;
    refreshCurrentMode();
  };

  $scope.setMode = function(modeId) {
    $scope.mode = modeId;
    refreshCurrentMode();
  };

  $scope.initiate = function() {
    $('#loader').hide();
  };

  $timeout(function() {
    $('#loader').hide();
  }, 500);

  refreshCurrentMode();
});
