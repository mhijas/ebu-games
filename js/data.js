// Word lists. Add more words or categories here: { en, fr, emoji }.
// Keep each English word unique across all topics (the quiz compares answers by text).
export const CATEGORIES = {
  colors: {
    label: "🎨 Colors",
    words: [
      { en: "red", fr: "rouge", emoji: "🔴" },
      { en: "blue", fr: "bleu", emoji: "🔵" },
      { en: "green", fr: "vert", emoji: "🟢" },
      { en: "yellow", fr: "jaune", emoji: "🟡" },
      { en: "orange", fr: "orange", emoji: "🟠" },
      { en: "purple", fr: "violet", emoji: "🟣" },
      { en: "black", fr: "noir", emoji: "⚫" },
      { en: "white", fr: "blanc", emoji: "⚪" },
      { en: "pink", fr: "rose", emoji: "🩷" },
      { en: "brown", fr: "marron", emoji: "🟤" },
      { en: "gray", fr: "gris", emoji: "🩶" }
    ]
  },
  clothes: {
    label: "👕 Clothes",
    words: [
      { en: "shirt", fr: "la chemise", emoji: "👔" },
      { en: "t-shirt", fr: "le t-shirt", emoji: "👕" },
      { en: "pants", fr: "le pantalon", emoji: "👖" },
      { en: "dress", fr: "la robe", emoji: "👗" },
      { en: "shorts", fr: "le short", emoji: "🩳" },
      { en: "shoes", fr: "les chaussures", emoji: "👟" },
      { en: "hat", fr: "le chapeau", emoji: "🎩" },
      { en: "cap", fr: "la casquette", emoji: "🧢" },
      { en: "socks", fr: "les chaussettes", emoji: "🧦" },
      { en: "coat", fr: "le manteau", emoji: "🧥" },
      { en: "scarf", fr: "l'écharpe", emoji: "🧣" },
      { en: "gloves", fr: "les gants", emoji: "🧤" },
      { en: "sweater", fr: "le pull", emoji: "🧶" },
      { en: "boots", fr: "les bottes", emoji: "👢" },
      { en: "pajamas", fr: "le pyjama", emoji: "😴" },
      { en: "glasses", fr: "les lunettes", emoji: "👓" },
      { en: "bag", fr: "le sac", emoji: "👜" },
      { en: "sandals", fr: "les sandales", emoji: "👡" },
      { en: "swimsuit", fr: "le maillot de bain", emoji: "🩱" },
      { en: "ring", fr: "la bague", emoji: "💍" }
    ]
  },
  transport: {
    label: "🚗 Transport",
    words: [
      { en: "car", fr: "la voiture", emoji: "🚗" },
      { en: "bus", fr: "le bus", emoji: "🚌" },
      { en: "train", fr: "le train", emoji: "🚆" },
      { en: "airplane", fr: "l'avion", emoji: "✈️" },
      { en: "boat", fr: "le bateau", emoji: "⛵" },
      { en: "bike", fr: "le vélo", emoji: "🚲" },
      { en: "motorcycle", fr: "la moto", emoji: "🏍️" },
      { en: "truck", fr: "le camion", emoji: "🚚" },
      { en: "helicopter", fr: "l'hélicoptère", emoji: "🚁" },
      { en: "rocket", fr: "la fusée", emoji: "🚀" },
      { en: "subway", fr: "le métro", emoji: "🚇" },
      { en: "taxi", fr: "le taxi", emoji: "🚕" },
      { en: "ambulance", fr: "l'ambulance", emoji: "🚑" },
      { en: "fire truck", fr: "le camion de pompiers", emoji: "🚒" },
      { en: "police car", fr: "la voiture de police", emoji: "🚓" },
      { en: "tractor", fr: "le tracteur", emoji: "🚜" },
      { en: "scooter", fr: "la trottinette", emoji: "🛴" },
      { en: "tram", fr: "le tramway", emoji: "🚊" },
      { en: "hot air balloon", fr: "la montgolfière", emoji: "🎈" },
      { en: "ship", fr: "le navire", emoji: "🚢" }
    ]
  },
  animals: {
    label: "🐶 Animals",
    words: [
      { en: "cat", fr: "le chat", emoji: "🐱" },
      { en: "dog", fr: "le chien", emoji: "🐶" },
      { en: "bird", fr: "l'oiseau", emoji: "🐦" },
      { en: "fish", fr: "le poisson", emoji: "🐟" },
      { en: "horse", fr: "le cheval", emoji: "🐴" },
      { en: "cow", fr: "la vache", emoji: "🐮" },
      { en: "rabbit", fr: "le lapin", emoji: "🐰" },
      { en: "mouse", fr: "la souris", emoji: "🐭" },
      { en: "lion", fr: "le lion", emoji: "🦁" },
      { en: "elephant", fr: "l'éléphant", emoji: "🐘" },
      { en: "pig", fr: "le cochon", emoji: "🐷" },
      { en: "duck", fr: "le canard", emoji: "🦆" },
      { en: "monkey", fr: "le singe", emoji: "🐒" },
      { en: "giraffe", fr: "la girafe", emoji: "🦒" },
      { en: "tiger", fr: "le tigre", emoji: "🐯" },
      { en: "bear", fr: "l'ours", emoji: "🐻" },
      { en: "sheep", fr: "le mouton", emoji: "🐑" },
      { en: "hen", fr: "la poule", emoji: "🐔" },
      { en: "snake", fr: "le serpent", emoji: "🐍" },
      { en: "frog", fr: "la grenouille", emoji: "🐸" },
      { en: "turtle", fr: "la tortue", emoji: "🐢" },
      { en: "butterfly", fr: "le papillon", emoji: "🦋" },
      { en: "bee", fr: "l'abeille", emoji: "🐝" },
      { en: "shark", fr: "le requin", emoji: "🦈" },
      { en: "zebra", fr: "le zèbre", emoji: "🦓" },
      { en: "panda", fr: "le panda", emoji: "🐼" },
      { en: "wolf", fr: "le loup", emoji: "🐺" }
    ]
  },
  food: {
    label: "🍎 Food",
    words: [
      { en: "apple", fr: "la pomme", emoji: "🍎" },
      { en: "banana", fr: "la banane", emoji: "🍌" },
      { en: "bread", fr: "le pain", emoji: "🍞" },
      { en: "cheese", fr: "le fromage", emoji: "🧀" },
      { en: "milk", fr: "le lait", emoji: "🥛" },
      { en: "water", fr: "l'eau", emoji: "💧" },
      { en: "cake", fr: "le gâteau", emoji: "🎂" },
      { en: "egg", fr: "l'œuf", emoji: "🥚" },
      { en: "strawberry", fr: "la fraise", emoji: "🍓" },
      { en: "carrot", fr: "la carotte", emoji: "🥕" },
      { en: "grapes", fr: "le raisin", emoji: "🍇" },
      { en: "watermelon", fr: "la pastèque", emoji: "🍉" },
      { en: "cherry", fr: "la cerise", emoji: "🍒" },
      { en: "lemon", fr: "le citron", emoji: "🍋" },
      { en: "tomato", fr: "la tomate", emoji: "🍅" },
      { en: "potato", fr: "la pomme de terre", emoji: "🥔" },
      { en: "rice", fr: "le riz", emoji: "🍚" },
      { en: "pizza", fr: "la pizza", emoji: "🍕" },
      { en: "ice cream", fr: "la glace", emoji: "🍦" },
      { en: "chocolate", fr: "le chocolat", emoji: "🍫" },
      { en: "chicken", fr: "le poulet", emoji: "🍗" },
      { en: "soup", fr: "la soupe", emoji: "🍲" },
      { en: "juice", fr: "le jus", emoji: "🧃" },
      { en: "candy", fr: "les bonbons", emoji: "🍬" }
    ]
  },
  numbers: {
    label: "🔢 Numbers",
    words: [
      { en: "one", fr: "un", emoji: "1️⃣" },
      { en: "two", fr: "deux", emoji: "2️⃣" },
      { en: "three", fr: "trois", emoji: "3️⃣" },
      { en: "four", fr: "quatre", emoji: "4️⃣" },
      { en: "five", fr: "cinq", emoji: "5️⃣" },
      { en: "six", fr: "six", emoji: "6️⃣" },
      { en: "seven", fr: "sept", emoji: "7️⃣" },
      { en: "eight", fr: "huit", emoji: "8️⃣" },
      { en: "nine", fr: "neuf", emoji: "9️⃣" },
      { en: "ten", fr: "dix", emoji: "🔟" },
      { en: "eleven", fr: "onze", emoji: "11" },
      { en: "twelve", fr: "douze", emoji: "12" },
      { en: "thirteen", fr: "treize", emoji: "13" },
      { en: "fourteen", fr: "quatorze", emoji: "14" },
      { en: "fifteen", fr: "quinze", emoji: "15" },
      { en: "sixteen", fr: "seize", emoji: "16" },
      { en: "seventeen", fr: "dix-sept", emoji: "17" },
      { en: "eighteen", fr: "dix-huit", emoji: "18" },
      { en: "nineteen", fr: "dix-neuf", emoji: "19" },
      { en: "twenty", fr: "vingt", emoji: "20" }
    ]
  },
  body: {
    label: "🖐️ Body",
    words: [
      { en: "head", fr: "la tête", emoji: "🙂" },
      { en: "hand", fr: "la main", emoji: "✋" },
      { en: "foot", fr: "le pied", emoji: "🦶" },
      { en: "eye", fr: "l'œil", emoji: "👁️" },
      { en: "nose", fr: "le nez", emoji: "👃" },
      { en: "mouth", fr: "la bouche", emoji: "👄" },
      { en: "ear", fr: "l'oreille", emoji: "👂" },
      { en: "hair", fr: "les cheveux", emoji: "💇" },
      { en: "tooth", fr: "la dent", emoji: "🦷" },
      { en: "arm", fr: "le bras", emoji: "💪" },
      { en: "leg", fr: "la jambe", emoji: "🦵" },
      { en: "heart", fr: "le cœur", emoji: "❤️" }
    ]
  },
  family: {
    label: "👨‍👩‍👧 Family",
    words: [
      { en: "mother", fr: "la mère", emoji: "👩" },
      { en: "father", fr: "le père", emoji: "👨" },
      { en: "brother", fr: "le frère", emoji: "👦" },
      { en: "sister", fr: "la sœur", emoji: "👧" },
      { en: "baby", fr: "le bébé", emoji: "👶" },
      { en: "grandmother", fr: "la grand-mère", emoji: "👵" },
      { en: "grandfather", fr: "le grand-père", emoji: "👴" },
      { en: "family", fr: "la famille", emoji: "👨‍👩‍👧" },
      { en: "friend", fr: "l'ami", emoji: "🧑‍🤝‍🧑" }
    ]
  },
  school: {
    label: "🏫 School",
    words: [
      { en: "school", fr: "l'école", emoji: "🏫" },
      { en: "book", fr: "le livre", emoji: "📕" },
      { en: "pencil", fr: "le crayon", emoji: "✏️" },
      { en: "pen", fr: "le stylo", emoji: "🖊️" },
      { en: "ruler", fr: "la règle", emoji: "📏" },
      { en: "scissors", fr: "les ciseaux", emoji: "✂️" },
      { en: "schoolbag", fr: "le cartable", emoji: "🎒" },
      { en: "teacher", fr: "le professeur", emoji: "🧑‍🏫" },
      { en: "computer", fr: "l'ordinateur", emoji: "💻" },
      { en: "eraser", fr: "la gomme", emoji: "🧽" },
      { en: "paint", fr: "la peinture", emoji: "🎨" }
    ]
  },
  nature: {
    label: "🌈 Nature & weather",
    words: [
      { en: "sun", fr: "le soleil", emoji: "☀️" },
      { en: "moon", fr: "la lune", emoji: "🌙" },
      { en: "star", fr: "l'étoile", emoji: "⭐" },
      { en: "rain", fr: "la pluie", emoji: "🌧️" },
      { en: "snow", fr: "la neige", emoji: "❄️" },
      { en: "cloud", fr: "le nuage", emoji: "☁️" },
      { en: "wind", fr: "le vent", emoji: "💨" },
      { en: "tree", fr: "l'arbre", emoji: "🌳" },
      { en: "flower", fr: "la fleur", emoji: "🌸" },
      { en: "sea", fr: "la mer", emoji: "🌊" },
      { en: "mountain", fr: "la montagne", emoji: "⛰️" },
      { en: "rainbow", fr: "l'arc-en-ciel", emoji: "🌈" }
    ]
  },
  home: {
    label: "🏠 Home",
    words: [
      { en: "house", fr: "la maison", emoji: "🏠" },
      { en: "door", fr: "la porte", emoji: "🚪" },
      { en: "window", fr: "la fenêtre", emoji: "🪟" },
      { en: "bed", fr: "le lit", emoji: "🛏️" },
      { en: "chair", fr: "la chaise", emoji: "🪑" },
      { en: "table", fr: "la table", emoji: "🍽️" },
      { en: "kitchen", fr: "la cuisine", emoji: "🍳" },
      { en: "television", fr: "la télévision", emoji: "📺" },
      { en: "phone", fr: "le téléphone", emoji: "📱" },
      { en: "lamp", fr: "la lampe", emoji: "💡" },
      { en: "key", fr: "la clé", emoji: "🔑" }
    ]
  },
  words: {
    label: "💬 Basic words",
    words: [
      { en: "hello", fr: "bonjour", emoji: "👋" },
      { en: "goodbye", fr: "au revoir", emoji: "🙋" },
      { en: "thank you", fr: "merci", emoji: "🙏" },
      { en: "please", fr: "s'il vous plaît", emoji: "🥺" },
      { en: "yes", fr: "oui", emoji: "✅" },
      { en: "no", fr: "non", emoji: "❌" },
      { en: "good night", fr: "bonne nuit", emoji: "🌜" },
      { en: "sorry", fr: "pardon", emoji: "😔" },
      { en: "how are you?", fr: "ça va ?", emoji: "🙂" },
      { en: "happy", fr: "content", emoji: "😀" },
      { en: "sad", fr: "triste", emoji: "😢" },
      { en: "big", fr: "grand", emoji: "🐘" },
      { en: "small", fr: "petit", emoji: "🐜" },
      { en: "hot", fr: "chaud", emoji: "🔥" },
      { en: "cold", fr: "froid", emoji: "🥶" }
    ]
  }
};

export const ALL_WORDS = Object.values(CATEGORIES).flatMap((c) => c.words);

// Fill-the-gap sentences. "___" marks the missing word.
export const SENTENCES = [
  { fr: "Le ciel est ___.", answer: "bleu", options: ["bleu", "rouge", "noir"], en: "The sky is blue." },
  { fr: "La banane est ___.", answer: "jaune", options: ["jaune", "vert", "violet"], en: "The banana is yellow." },
  { fr: "L'herbe est ___.", answer: "verte", options: ["verte", "rose", "grise"], en: "The grass is green." },
  { fr: "La fraise est ___.", answer: "rouge", options: ["rouge", "bleu", "gris"], en: "The strawberry is red." },
  { fr: "Le soleil est ___.", answer: "jaune", options: ["jaune", "bleu", "noir"], en: "The sun is yellow." },
  { fr: "La neige est ___.", answer: "blanche", options: ["blanche", "rouge", "verte"], en: "The snow is white." },
  { fr: "Je mange une ___.", answer: "pomme", options: ["pomme", "voiture", "chemise"], en: "I eat an apple." },
  { fr: "Je bois du ___.", answer: "lait", options: ["lait", "bus", "chapeau"], en: "I drink milk." },
  { fr: "Le matin, je mange du ___.", answer: "pain", options: ["pain", "crayon", "lit"], en: "In the morning, I eat bread." },
  { fr: "L'___ vole dans le ciel.", answer: "oiseau", options: ["oiseau", "chien", "gâteau"], en: "The bird flies in the sky." },
  { fr: "Le ___ dit miaou.", answer: "chat", options: ["chat", "chien", "cheval"], en: "The cat says meow." },
  { fr: "Le ___ dit ouaf ouaf.", answer: "chien", options: ["chien", "canard", "lapin"], en: "The dog says woof woof." },
  { fr: "La ___ fait meuh.", answer: "vache", options: ["vache", "souris", "fusée"], en: "The cow says moo." },
  { fr: "Le ___ est le roi de la jungle.", answer: "lion", options: ["lion", "lapin", "canard"], en: "The lion is the king of the jungle." },
  { fr: "La ___ a un long cou.", answer: "girafe", options: ["girafe", "tortue", "poule"], en: "The giraffe has a long neck." },
  { fr: "Le ___ nage dans l'eau.", answer: "poisson", options: ["poisson", "lion", "camion"], en: "The fish swims in the water." },
  { fr: "Je vais à l'école en ___.", answer: "bus", options: ["bus", "fromage", "gants"], en: "I go to school by bus." },
  { fr: "Le ___ roule sur les rails.", answer: "train", options: ["train", "bateau", "avion"], en: "The train rolls on the rails." },
  { fr: "La ___ va dans l'espace.", answer: "fusée", options: ["fusée", "vache", "robe"], en: "The rocket goes into space." },
  { fr: "Il fait froid, je mets mon ___.", answer: "manteau", options: ["manteau", "short", "train"], en: "It is cold, I put on my coat." },
  { fr: "Je mets mes ___ pour courir.", answer: "chaussures", options: ["chaussures", "gants", "pommes"], en: "I put on my shoes to run." },
  { fr: "Il pleut, je prends mon ___.", answer: "parapluie", options: ["parapluie", "vélo", "gâteau"], en: "It is raining, I take my umbrella." },
  { fr: "Je lis un ___.", answer: "livre", options: ["livre", "chat", "nuage"], en: "I read a book." },
  { fr: "J'écris avec un ___.", answer: "crayon", options: ["crayon", "pied", "lion"], en: "I write with a pencil." },
  { fr: "Je dors dans mon ___.", answer: "lit", options: ["lit", "bus", "fromage"], en: "I sleep in my bed." },
  { fr: "J'ai deux ___ pour voir.", answer: "yeux", options: ["yeux", "mains", "pieds"], en: "I have two eyes to see." },
  { fr: "Ma ___ fait un gâteau.", answer: "mère", options: ["mère", "voiture", "règle"], en: "My mother makes a cake." },
  { fr: "Deux plus deux font ___.", answer: "quatre", options: ["quatre", "trois", "dix"], en: "Two plus two make four." },
  { fr: "Un, deux, ___.", answer: "trois", options: ["trois", "sept", "dix"], en: "One, two, three." },
  { fr: "J'ai ___ ans.", answer: "sept", options: ["sept", "rouge", "chat"], en: "I am seven years old." },
  { fr: "Le matin, je dis ___.", answer: "bonjour", options: ["bonjour", "bonne nuit", "au revoir"], en: "In the morning, I say hello." },
  { fr: "Le soir, je dis ___.", answer: "bonne nuit", options: ["bonne nuit", "bonjour", "merci"], en: "In the evening, I say good night." }
];
