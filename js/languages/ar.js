// Arabic. Word lists: { en, word, emoji }. Sentences: { text, answer, options, en }.
// Words are written without vowel marks, so kids see simple letters.

// Letters for the Missing Letter game (28 letters, in order).
export const ALPHABET = "ابتثجحخدذرزسشصضطظعغفقكلمنهوي";
// Letters offered as wrong choices (also covers ة and أ used inside words).
export const LETTERS = "ابتثجحخدذرزسشصضطظعغفقكلمنهويةأ";
// "al-" (the) is skipped when hiding a letter.
export const ARTICLES = /^ال/;
// Said when an answer is right.
export const PRAISE = ["🎉 أحسنت!", "⭐ رائع!", "👏 ممتاز!", "🥳 برافو!"];

// Keep each English word unique across all topics (the quiz compares answers by text).
export const CATEGORIES = {
  colors: {
    label: "🎨 Colors",
    words: [
      { en: "red", word: "أحمر", emoji: "🔴" },
      { en: "blue", word: "أزرق", emoji: "🔵" },
      { en: "green", word: "أخضر", emoji: "🟢" },
      { en: "yellow", word: "أصفر", emoji: "🟡" },
      { en: "orange", word: "برتقالي", emoji: "🟠" },
      { en: "purple", word: "بنفسجي", emoji: "🟣" },
      { en: "black", word: "أسود", emoji: "⚫" },
      { en: "white", word: "أبيض", emoji: "⚪" },
      { en: "pink", word: "وردي", emoji: "🩷" },
      { en: "brown", word: "بني", emoji: "🟤" },
      { en: "gray", word: "رمادي", emoji: "🩶" }
    ]
  },
  clothes: {
    label: "👕 Clothes",
    words: [
      { en: "shirt", word: "قميص", emoji: "👔" },
      { en: "t-shirt", word: "تيشيرت", emoji: "👕" },
      { en: "pants", word: "بنطلون", emoji: "👖" },
      { en: "dress", word: "فستان", emoji: "👗" },
      { en: "shorts", word: "شورت", emoji: "🩳" },
      { en: "shoes", word: "حذاء", emoji: "👟" },
      { en: "hat", word: "قبعة", emoji: "🎩" },
      { en: "cap", word: "كاب", emoji: "🧢" },
      { en: "socks", word: "جوارب", emoji: "🧦" },
      { en: "coat", word: "معطف", emoji: "🧥" },
      { en: "scarf", word: "وشاح", emoji: "🧣" },
      { en: "gloves", word: "قفازات", emoji: "🧤" },
      { en: "sweater", word: "سترة", emoji: "🧶" },
      { en: "pajamas", word: "بيجامة", emoji: "😴" },
      { en: "glasses", word: "نظارات", emoji: "👓" },
      { en: "bag", word: "حقيبة", emoji: "👜" }
    ]
  },
  transport: {
    label: "🚗 Transport",
    words: [
      { en: "car", word: "سيارة", emoji: "🚗" },
      { en: "bus", word: "حافلة", emoji: "🚌" },
      { en: "train", word: "قطار", emoji: "🚆" },
      { en: "airplane", word: "طائرة", emoji: "✈️" },
      { en: "boat", word: "قارب", emoji: "⛵" },
      { en: "bike", word: "دراجة", emoji: "🚲" },
      { en: "truck", word: "شاحنة", emoji: "🚚" },
      { en: "helicopter", word: "مروحية", emoji: "🚁" },
      { en: "rocket", word: "صاروخ", emoji: "🚀" },
      { en: "subway", word: "مترو", emoji: "🚇" },
      { en: "taxi", word: "تاكسي", emoji: "🚕" },
      { en: "ambulance", word: "إسعاف", emoji: "🚑" },
      { en: "tractor", word: "جرار", emoji: "🚜" },
      { en: "scooter", word: "سكوتر", emoji: "🛴" },
      { en: "ship", word: "سفينة", emoji: "🚢" }
    ]
  },
  animals: {
    label: "🐶 Animals",
    words: [
      { en: "cat", word: "قطة", emoji: "🐱" },
      { en: "dog", word: "كلب", emoji: "🐶" },
      { en: "bird", word: "طائر", emoji: "🐦" },
      { en: "fish", word: "سمكة", emoji: "🐟" },
      { en: "horse", word: "حصان", emoji: "🐴" },
      { en: "cow", word: "بقرة", emoji: "🐮" },
      { en: "rabbit", word: "أرنب", emoji: "🐰" },
      { en: "mouse", word: "فأر", emoji: "🐭" },
      { en: "lion", word: "أسد", emoji: "🦁" },
      { en: "elephant", word: "فيل", emoji: "🐘" },
      { en: "pig", word: "خنزير", emoji: "🐷" },
      { en: "duck", word: "بطة", emoji: "🦆" },
      { en: "monkey", word: "قرد", emoji: "🐒" },
      { en: "giraffe", word: "زرافة", emoji: "🦒" },
      { en: "tiger", word: "نمر", emoji: "🐯" },
      { en: "bear", word: "دب", emoji: "🐻" },
      { en: "sheep", word: "خروف", emoji: "🐑" },
      { en: "hen", word: "دجاجة", emoji: "🐔" },
      { en: "snake", word: "ثعبان", emoji: "🐍" },
      { en: "frog", word: "ضفدع", emoji: "🐸" },
      { en: "turtle", word: "سلحفاة", emoji: "🐢" },
      { en: "butterfly", word: "فراشة", emoji: "🦋" },
      { en: "bee", word: "نحلة", emoji: "🐝" },
      { en: "shark", word: "قرش", emoji: "🦈" },
      { en: "panda", word: "باندا", emoji: "🐼" },
      { en: "wolf", word: "ذئب", emoji: "🐺" },
      { en: "camel", word: "جمل", emoji: "🐪" }
    ]
  },
  food: {
    label: "🍎 Food",
    words: [
      { en: "apple", word: "تفاحة", emoji: "🍎" },
      { en: "banana", word: "موزة", emoji: "🍌" },
      { en: "bread", word: "خبز", emoji: "🍞" },
      { en: "cheese", word: "جبن", emoji: "🧀" },
      { en: "milk", word: "حليب", emoji: "🥛" },
      { en: "water", word: "ماء", emoji: "💧" },
      { en: "cake", word: "كعكة", emoji: "🎂" },
      { en: "egg", word: "بيضة", emoji: "🥚" },
      { en: "strawberry", word: "فراولة", emoji: "🍓" },
      { en: "carrot", word: "جزر", emoji: "🥕" },
      { en: "grapes", word: "عنب", emoji: "🍇" },
      { en: "watermelon", word: "بطيخ", emoji: "🍉" },
      { en: "cherry", word: "كرز", emoji: "🍒" },
      { en: "lemon", word: "ليمون", emoji: "🍋" },
      { en: "tomato", word: "طماطم", emoji: "🍅" },
      { en: "potato", word: "بطاطس", emoji: "🥔" },
      { en: "rice", word: "أرز", emoji: "🍚" },
      { en: "pizza", word: "بيتزا", emoji: "🍕" },
      { en: "chocolate", word: "شوكولاتة", emoji: "🍫" },
      { en: "chicken", word: "دجاج", emoji: "🍗" },
      { en: "soup", word: "شوربة", emoji: "🍲" },
      { en: "juice", word: "عصير", emoji: "🧃" },
      { en: "candy", word: "حلوى", emoji: "🍬" },
      { en: "dates", word: "تمر", emoji: "🌴" }
    ]
  },
  numbers: {
    label: "🔢 Numbers",
    words: [
      { en: "one", word: "واحد", emoji: "1️⃣" },
      { en: "two", word: "اثنان", emoji: "2️⃣" },
      { en: "three", word: "ثلاثة", emoji: "3️⃣" },
      { en: "four", word: "أربعة", emoji: "4️⃣" },
      { en: "five", word: "خمسة", emoji: "5️⃣" },
      { en: "six", word: "ستة", emoji: "6️⃣" },
      { en: "seven", word: "سبعة", emoji: "7️⃣" },
      { en: "eight", word: "ثمانية", emoji: "8️⃣" },
      { en: "nine", word: "تسعة", emoji: "9️⃣" },
      { en: "ten", word: "عشرة", emoji: "🔟" },
      { en: "twenty", word: "عشرون", emoji: "20" }
    ]
  },
  body: {
    label: "🖐️ Body",
    words: [
      { en: "head", word: "رأس", emoji: "🙂" },
      { en: "hand", word: "يد", emoji: "✋" },
      { en: "foot", word: "قدم", emoji: "🦶" },
      { en: "eye", word: "عين", emoji: "👁️" },
      { en: "nose", word: "أنف", emoji: "👃" },
      { en: "mouth", word: "فم", emoji: "👄" },
      { en: "ear", word: "أذن", emoji: "👂" },
      { en: "hair", word: "شعر", emoji: "💇" },
      { en: "tooth", word: "سن", emoji: "🦷" },
      { en: "arm", word: "ذراع", emoji: "💪" },
      { en: "leg", word: "ساق", emoji: "🦵" },
      { en: "heart", word: "قلب", emoji: "❤️" }
    ]
  },
  family: {
    label: "👨‍👩‍👧 Family",
    words: [
      { en: "mother", word: "أم", emoji: "👩" },
      { en: "father", word: "أب", emoji: "👨" },
      { en: "brother", word: "أخ", emoji: "👦" },
      { en: "sister", word: "أخت", emoji: "👧" },
      { en: "baby", word: "رضيع", emoji: "👶" },
      { en: "grandmother", word: "جدة", emoji: "👵" },
      { en: "grandfather", word: "جد", emoji: "👴" },
      { en: "family", word: "عائلة", emoji: "👨‍👩‍👧" },
      { en: "friend", word: "صديق", emoji: "🧑‍🤝‍🧑" }
    ]
  },
  school: {
    label: "🏫 School",
    words: [
      { en: "school", word: "مدرسة", emoji: "🏫" },
      { en: "book", word: "كتاب", emoji: "📕" },
      { en: "pen", word: "قلم", emoji: "🖊️" },
      { en: "ruler", word: "مسطرة", emoji: "📏" },
      { en: "scissors", word: "مقص", emoji: "✂️" },
      { en: "schoolbag", word: "شنطة", emoji: "🎒" },
      { en: "teacher", word: "معلم", emoji: "🧑‍🏫" },
      { en: "computer", word: "حاسوب", emoji: "💻" },
      { en: "eraser", word: "ممحاة", emoji: "🧽" }
    ]
  },
  nature: {
    label: "🌈 Nature & weather",
    words: [
      { en: "sun", word: "شمس", emoji: "☀️" },
      { en: "moon", word: "قمر", emoji: "🌙" },
      { en: "star", word: "نجمة", emoji: "⭐" },
      { en: "rain", word: "مطر", emoji: "🌧️" },
      { en: "snow", word: "ثلج", emoji: "❄️" },
      { en: "cloud", word: "سحابة", emoji: "☁️" },
      { en: "wind", word: "ريح", emoji: "💨" },
      { en: "tree", word: "شجرة", emoji: "🌳" },
      { en: "flower", word: "زهرة", emoji: "🌸" },
      { en: "sea", word: "بحر", emoji: "🌊" },
      { en: "mountain", word: "جبل", emoji: "⛰️" },
      { en: "rainbow", word: "قوس قزح", emoji: "🌈" }
    ]
  },
  home: {
    label: "🏠 Home",
    words: [
      { en: "house", word: "بيت", emoji: "🏠" },
      { en: "door", word: "باب", emoji: "🚪" },
      { en: "window", word: "نافذة", emoji: "🪟" },
      { en: "bed", word: "سرير", emoji: "🛏️" },
      { en: "chair", word: "كرسي", emoji: "🪑" },
      { en: "table", word: "طاولة", emoji: "🍽️" },
      { en: "kitchen", word: "مطبخ", emoji: "🍳" },
      { en: "television", word: "تلفاز", emoji: "📺" },
      { en: "phone", word: "هاتف", emoji: "📱" },
      { en: "lamp", word: "مصباح", emoji: "💡" },
      { en: "key", word: "مفتاح", emoji: "🔑" }
    ]
  },
  words: {
    label: "💬 Basic words",
    words: [
      { en: "hello", word: "مرحبا", emoji: "👋" },
      { en: "goodbye", word: "مع السلامة", emoji: "🙋" },
      { en: "thank you", word: "شكرا", emoji: "🙏" },
      { en: "please", word: "من فضلك", emoji: "🥺" },
      { en: "yes", word: "نعم", emoji: "✅" },
      { en: "no", word: "لا", emoji: "❌" },
      { en: "good night", word: "تصبح على خير", emoji: "🌜" },
      { en: "sorry", word: "آسف", emoji: "😔" },
      { en: "happy", word: "سعيد", emoji: "😀" },
      { en: "sad", word: "حزين", emoji: "😢" },
      { en: "big", word: "كبير", emoji: "🐘" },
      { en: "small", word: "صغير", emoji: "🐜" },
      { en: "hot", word: "حار", emoji: "🔥" },
      { en: "cold", word: "بارد", emoji: "🥶" }
    ]
  }
};

// Fill-the-gap sentences. "___" marks the missing word.
export const SENTENCES = [
  { text: "السماء ___.", answer: "زرقاء", options: ["زرقاء", "حمراء", "سوداء"], en: "The sky is blue." },
  { text: "الموزة ___.", answer: "صفراء", options: ["صفراء", "خضراء", "بنفسجية"], en: "The banana is yellow." },
  { text: "العشب ___.", answer: "أخضر", options: ["أخضر", "وردي", "رمادي"], en: "The grass is green." },
  { text: "الفراولة ___.", answer: "حمراء", options: ["حمراء", "زرقاء", "رمادية"], en: "The strawberry is red." },
  { text: "الثلج ___.", answer: "أبيض", options: ["أبيض", "أحمر", "أخضر"], en: "The snow is white." },
  { text: "الشمس ___.", answer: "صفراء", options: ["صفراء", "زرقاء", "سوداء"], en: "The sun is yellow." },
  { text: "أنا آكل ___.", answer: "تفاحة", options: ["تفاحة", "سيارة", "قميص"], en: "I eat an apple." },
  { text: "أنا أشرب ___.", answer: "الحليب", options: ["الحليب", "القطار", "القبعة"], en: "I drink milk." },
  { text: "في الصباح آكل ___.", answer: "الخبز", options: ["الخبز", "القلم", "السرير"], en: "In the morning, I eat bread." },
  { text: "الطائر ___ في السماء.", answer: "يطير", options: ["يطير", "يسبح", "ينام"], en: "The bird flies in the sky." },
  { text: "القطة تقول ___.", answer: "مواء", options: ["مواء", "نباح", "خوار"], en: "The cat says meow." },
  { text: "الكلب ___.", answer: "ينبح", options: ["ينبح", "يطير", "يسبح"], en: "The dog barks." },
  { text: "الأسد ملك ___.", answer: "الغابة", options: ["الغابة", "البحر", "المدرسة"], en: "The lion is the king of the jungle." },
  { text: "السمكة تسبح في ___.", answer: "الماء", options: ["الماء", "السماء", "السرير"], en: "The fish swims in the water." },
  { text: "أركب ___ إلى المدرسة.", answer: "الحافلة", options: ["الحافلة", "الجبن", "القفازات"], en: "I ride the bus to school." },
  { text: "القطار يسير على ___.", answer: "السكة", options: ["السكة", "البحر", "السحابة"], en: "The train runs on the rails." },
  { text: "الصاروخ يذهب إلى ___.", answer: "الفضاء", options: ["الفضاء", "المطبخ", "الشجرة"], en: "The rocket goes into space." },
  { text: "الجو بارد، ألبس ___.", answer: "المعطف", options: ["المعطف", "الشورت", "القارب"], en: "It is cold, I put on my coat." },
  { text: "أقرأ ___.", answer: "الكتاب", options: ["الكتاب", "القطة", "السحابة"], en: "I read the book." },
  { text: "أنام على ___.", answer: "السرير", options: ["السرير", "القلم", "الأسد"], en: "I sleep on the bed." },
  { text: "أمي تصنع ___.", answer: "كعكة", options: ["كعكة", "شاحنة", "مسطرة"], en: "My mother makes a cake." },
  { text: "اثنان زائد اثنين يساوي ___.", answer: "أربعة", options: ["أربعة", "ثلاثة", "عشرة"], en: "Two plus two make four." },
  { text: "واحد، اثنان، ___.", answer: "ثلاثة", options: ["ثلاثة", "سبعة", "عشرة"], en: "One, two, three." },
  { text: "عمري ___ سنوات.", answer: "سبع", options: ["سبع", "حمراء", "قطة"], en: "I am seven years old." },
  { text: "في الصباح أقول ___.", answer: "صباح الخير", options: ["صباح الخير", "تصبح على خير", "مع السلامة"], en: "In the morning, I say good morning." },
  { text: "في المساء أقول ___.", answer: "تصبح على خير", options: ["تصبح على خير", "صباح الخير", "شكرا"], en: "In the evening, I say good night." }
];
