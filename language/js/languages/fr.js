// French. Word lists: { en, word, emoji }. Sentences: { text, answer, options, en }.

// Letters for the Missing Letter game.
export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
export const LETTERS = "abcdefghijklmnopqrstuvwxyz";
// Words like "le" and "la" that are skipped when hiding a letter.
export const ARTICLES = /^(le |la |les |l')/i;
// Said when an answer is right.
export const PRAISE = ["🎉 Bravo !", "⭐ Super !", "👏 Très bien !", "🥳 Génial !"];

// Keep each English word unique across all topics (the quiz compares answers by text).
export const CATEGORIES = {
  colors: {
    label: "🎨 Colors",
    words: [
      { en: "red", word: "rouge", emoji: "🔴" },
      { en: "blue", word: "bleu", emoji: "🔵" },
      { en: "green", word: "vert", emoji: "🟢" },
      { en: "yellow", word: "jaune", emoji: "🟡" },
      { en: "orange", word: "orange", emoji: "🟠" },
      { en: "purple", word: "violet", emoji: "🟣" },
      { en: "black", word: "noir", emoji: "⚫" },
      { en: "white", word: "blanc", emoji: "⚪" },
      { en: "pink", word: "rose", emoji: "🩷" },
      { en: "brown", word: "marron", emoji: "🟤" },
      { en: "gray", word: "gris", emoji: "🩶" }
    ]
  },
  clothes: {
    label: "👕 Clothes",
    words: [
      { en: "shirt", word: "la chemise", emoji: "👔" },
      { en: "t-shirt", word: "le t-shirt", emoji: "👕" },
      { en: "pants", word: "le pantalon", emoji: "👖" },
      { en: "dress", word: "la robe", emoji: "👗" },
      { en: "shorts", word: "le short", emoji: "🩳" },
      { en: "shoes", word: "les chaussures", emoji: "👟" },
      { en: "hat", word: "le chapeau", emoji: "🎩" },
      { en: "cap", word: "la casquette", emoji: "🧢" },
      { en: "socks", word: "les chaussettes", emoji: "🧦" },
      { en: "coat", word: "le manteau", emoji: "🧥" },
      { en: "scarf", word: "l'écharpe", emoji: "🧣" },
      { en: "gloves", word: "les gants", emoji: "🧤" },
      { en: "sweater", word: "le pull", emoji: "🧶" },
      { en: "boots", word: "les bottes", emoji: "👢" },
      { en: "pajamas", word: "le pyjama", emoji: "😴" },
      { en: "glasses", word: "les lunettes", emoji: "👓" },
      { en: "bag", word: "le sac", emoji: "👜" },
      { en: "sandals", word: "les sandales", emoji: "👡" },
      { en: "swimsuit", word: "le maillot de bain", emoji: "🩱" },
      { en: "ring", word: "la bague", emoji: "💍" }
    ]
  },
  transport: {
    label: "🚗 Transport",
    words: [
      { en: "car", word: "la voiture", emoji: "🚗" },
      { en: "bus", word: "le bus", emoji: "🚌" },
      { en: "train", word: "le train", emoji: "🚆" },
      { en: "airplane", word: "l'avion", emoji: "✈️" },
      { en: "boat", word: "le bateau", emoji: "⛵" },
      { en: "bike", word: "le vélo", emoji: "🚲" },
      { en: "motorcycle", word: "la moto", emoji: "🏍️" },
      { en: "truck", word: "le camion", emoji: "🚚" },
      { en: "helicopter", word: "l'hélicoptère", emoji: "🚁" },
      { en: "rocket", word: "la fusée", emoji: "🚀" },
      { en: "subway", word: "le métro", emoji: "🚇" },
      { en: "taxi", word: "le taxi", emoji: "🚕" },
      { en: "ambulance", word: "l'ambulance", emoji: "🚑" },
      { en: "fire truck", word: "le camion de pompiers", emoji: "🚒" },
      { en: "police car", word: "la voiture de police", emoji: "🚓" },
      { en: "tractor", word: "le tracteur", emoji: "🚜" },
      { en: "scooter", word: "la trottinette", emoji: "🛴" },
      { en: "tram", word: "le tramway", emoji: "🚊" },
      { en: "hot air balloon", word: "la montgolfière", emoji: "🎈" },
      { en: "ship", word: "le navire", emoji: "🚢" }
    ]
  },
  animals: {
    label: "🐶 Animals",
    words: [
      { en: "cat", word: "le chat", emoji: "🐱" },
      { en: "dog", word: "le chien", emoji: "🐶" },
      { en: "bird", word: "l'oiseau", emoji: "🐦" },
      { en: "fish", word: "le poisson", emoji: "🐟" },
      { en: "horse", word: "le cheval", emoji: "🐴" },
      { en: "cow", word: "la vache", emoji: "🐮" },
      { en: "rabbit", word: "le lapin", emoji: "🐰" },
      { en: "mouse", word: "la souris", emoji: "🐭" },
      { en: "lion", word: "le lion", emoji: "🦁" },
      { en: "elephant", word: "l'éléphant", emoji: "🐘" },
      { en: "pig", word: "le cochon", emoji: "🐷" },
      { en: "duck", word: "le canard", emoji: "🦆" },
      { en: "monkey", word: "le singe", emoji: "🐒" },
      { en: "giraffe", word: "la girafe", emoji: "🦒" },
      { en: "tiger", word: "le tigre", emoji: "🐯" },
      { en: "bear", word: "l'ours", emoji: "🐻" },
      { en: "sheep", word: "le mouton", emoji: "🐑" },
      { en: "hen", word: "la poule", emoji: "🐔" },
      { en: "snake", word: "le serpent", emoji: "🐍" },
      { en: "frog", word: "la grenouille", emoji: "🐸" },
      { en: "turtle", word: "la tortue", emoji: "🐢" },
      { en: "butterfly", word: "le papillon", emoji: "🦋" },
      { en: "bee", word: "l'abeille", emoji: "🐝" },
      { en: "shark", word: "le requin", emoji: "🦈" },
      { en: "zebra", word: "le zèbre", emoji: "🦓" },
      { en: "panda", word: "le panda", emoji: "🐼" },
      { en: "wolf", word: "le loup", emoji: "🐺" }
    ]
  },
  food: {
    label: "🍎 Food",
    words: [
      { en: "apple", word: "la pomme", emoji: "🍎" },
      { en: "banana", word: "la banane", emoji: "🍌" },
      { en: "bread", word: "le pain", emoji: "🍞" },
      { en: "cheese", word: "le fromage", emoji: "🧀" },
      { en: "milk", word: "le lait", emoji: "🥛" },
      { en: "water", word: "l'eau", emoji: "💧" },
      { en: "cake", word: "le gâteau", emoji: "🎂" },
      { en: "egg", word: "l'œuf", emoji: "🥚" },
      { en: "strawberry", word: "la fraise", emoji: "🍓" },
      { en: "carrot", word: "la carotte", emoji: "🥕" },
      { en: "grapes", word: "le raisin", emoji: "🍇" },
      { en: "watermelon", word: "la pastèque", emoji: "🍉" },
      { en: "cherry", word: "la cerise", emoji: "🍒" },
      { en: "lemon", word: "le citron", emoji: "🍋" },
      { en: "tomato", word: "la tomate", emoji: "🍅" },
      { en: "potato", word: "la pomme de terre", emoji: "🥔" },
      { en: "rice", word: "le riz", emoji: "🍚" },
      { en: "pizza", word: "la pizza", emoji: "🍕" },
      { en: "ice cream", word: "la glace", emoji: "🍦" },
      { en: "chocolate", word: "le chocolat", emoji: "🍫" },
      { en: "chicken", word: "le poulet", emoji: "🍗" },
      { en: "soup", word: "la soupe", emoji: "🍲" },
      { en: "juice", word: "le jus", emoji: "🧃" },
      { en: "candy", word: "les bonbons", emoji: "🍬" }
    ]
  },
  numbers: {
    label: "🔢 Numbers",
    words: [
      { en: "one", word: "un", emoji: "1️⃣" },
      { en: "two", word: "deux", emoji: "2️⃣" },
      { en: "three", word: "trois", emoji: "3️⃣" },
      { en: "four", word: "quatre", emoji: "4️⃣" },
      { en: "five", word: "cinq", emoji: "5️⃣" },
      { en: "six", word: "six", emoji: "6️⃣" },
      { en: "seven", word: "sept", emoji: "7️⃣" },
      { en: "eight", word: "huit", emoji: "8️⃣" },
      { en: "nine", word: "neuf", emoji: "9️⃣" },
      { en: "ten", word: "dix", emoji: "🔟" },
      { en: "eleven", word: "onze", emoji: "11" },
      { en: "twelve", word: "douze", emoji: "12" },
      { en: "thirteen", word: "treize", emoji: "13" },
      { en: "fourteen", word: "quatorze", emoji: "14" },
      { en: "fifteen", word: "quinze", emoji: "15" },
      { en: "sixteen", word: "seize", emoji: "16" },
      { en: "seventeen", word: "dix-sept", emoji: "17" },
      { en: "eighteen", word: "dix-huit", emoji: "18" },
      { en: "nineteen", word: "dix-neuf", emoji: "19" },
      { en: "twenty", word: "vingt", emoji: "20" }
    ]
  },
  body: {
    label: "🖐️ Body",
    words: [
      { en: "head", word: "la tête", emoji: "🙂" },
      { en: "hand", word: "la main", emoji: "✋" },
      { en: "foot", word: "le pied", emoji: "🦶" },
      { en: "eye", word: "l'œil", emoji: "👁️" },
      { en: "nose", word: "le nez", emoji: "👃" },
      { en: "mouth", word: "la bouche", emoji: "👄" },
      { en: "ear", word: "l'oreille", emoji: "👂" },
      { en: "hair", word: "les cheveux", emoji: "💇" },
      { en: "tooth", word: "la dent", emoji: "🦷" },
      { en: "arm", word: "le bras", emoji: "💪" },
      { en: "leg", word: "la jambe", emoji: "🦵" },
      { en: "heart", word: "le cœur", emoji: "❤️" }
    ]
  },
  family: {
    label: "👨‍👩‍👧 Family",
    words: [
      { en: "mother", word: "la mère", emoji: "👩" },
      { en: "father", word: "le père", emoji: "👨" },
      { en: "brother", word: "le frère", emoji: "👦" },
      { en: "sister", word: "la sœur", emoji: "👧" },
      { en: "baby", word: "le bébé", emoji: "👶" },
      { en: "grandmother", word: "la grand-mère", emoji: "👵" },
      { en: "grandfather", word: "le grand-père", emoji: "👴" },
      { en: "family", word: "la famille", emoji: "👨‍👩‍👧" },
      { en: "friend", word: "l'ami", emoji: "🧑‍🤝‍🧑" }
    ]
  },
  school: {
    label: "🏫 School",
    words: [
      { en: "school", word: "l'école", emoji: "🏫" },
      { en: "book", word: "le livre", emoji: "📕" },
      { en: "pencil", word: "le crayon", emoji: "✏️" },
      { en: "pen", word: "le stylo", emoji: "🖊️" },
      { en: "ruler", word: "la règle", emoji: "📏" },
      { en: "scissors", word: "les ciseaux", emoji: "✂️" },
      { en: "schoolbag", word: "le cartable", emoji: "🎒" },
      { en: "teacher", word: "le professeur", emoji: "🧑‍🏫" },
      { en: "computer", word: "l'ordinateur", emoji: "💻" },
      { en: "eraser", word: "la gomme", emoji: "🧽" },
      { en: "paint", word: "la peinture", emoji: "🎨" }
    ]
  },
  nature: {
    label: "🌈 Nature & weather",
    words: [
      { en: "sun", word: "le soleil", emoji: "☀️" },
      { en: "moon", word: "la lune", emoji: "🌙" },
      { en: "star", word: "l'étoile", emoji: "⭐" },
      { en: "rain", word: "la pluie", emoji: "🌧️" },
      { en: "snow", word: "la neige", emoji: "❄️" },
      { en: "cloud", word: "le nuage", emoji: "☁️" },
      { en: "wind", word: "le vent", emoji: "💨" },
      { en: "tree", word: "l'arbre", emoji: "🌳" },
      { en: "flower", word: "la fleur", emoji: "🌸" },
      { en: "sea", word: "la mer", emoji: "🌊" },
      { en: "mountain", word: "la montagne", emoji: "⛰️" },
      { en: "rainbow", word: "l'arc-en-ciel", emoji: "🌈" }
    ]
  },
  home: {
    label: "🏠 Home",
    words: [
      { en: "house", word: "la maison", emoji: "🏠" },
      { en: "door", word: "la porte", emoji: "🚪" },
      { en: "window", word: "la fenêtre", emoji: "🪟" },
      { en: "bed", word: "le lit", emoji: "🛏️" },
      { en: "chair", word: "la chaise", emoji: "🪑" },
      { en: "table", word: "la table", emoji: "🍽️" },
      { en: "kitchen", word: "la cuisine", emoji: "🍳" },
      { en: "television", word: "la télévision", emoji: "📺" },
      { en: "phone", word: "le téléphone", emoji: "📱" },
      { en: "lamp", word: "la lampe", emoji: "💡" },
      { en: "key", word: "la clé", emoji: "🔑" }
    ]
  },
  words: {
    label: "💬 Basic words",
    words: [
      { en: "hello", word: "bonjour", emoji: "👋" },
      { en: "goodbye", word: "au revoir", emoji: "🙋" },
      { en: "thank you", word: "merci", emoji: "🙏" },
      { en: "please", word: "s'il vous plaît", emoji: "🥺" },
      { en: "yes", word: "oui", emoji: "✅" },
      { en: "no", word: "non", emoji: "❌" },
      { en: "good night", word: "bonne nuit", emoji: "🌜" },
      { en: "sorry", word: "pardon", emoji: "😔" },
      { en: "how are you?", word: "ça va ?", emoji: "🙂" },
      { en: "happy", word: "content", emoji: "😀" },
      { en: "sad", word: "triste", emoji: "😢" },
      { en: "big", word: "grand", emoji: "🐘" },
      { en: "small", word: "petit", emoji: "🐜" },
      { en: "hot", word: "chaud", emoji: "🔥" },
      { en: "cold", word: "froid", emoji: "🥶" }
    ]
  }
};


// Fill-the-gap sentences. "___" marks the missing word.
export const SENTENCES = [
  { text: "Le ciel est ___.", answer: "bleu", options: ["bleu", "rouge", "noir"], en: "The sky is blue." },
  { text: "La banane est ___.", answer: "jaune", options: ["jaune", "vert", "violet"], en: "The banana is yellow." },
  { text: "L'herbe est ___.", answer: "verte", options: ["verte", "rose", "grise"], en: "The grass is green." },
  { text: "La fraise est ___.", answer: "rouge", options: ["rouge", "bleu", "gris"], en: "The strawberry is red." },
  { text: "Le soleil est ___.", answer: "jaune", options: ["jaune", "bleu", "noir"], en: "The sun is yellow." },
  { text: "La neige est ___.", answer: "blanche", options: ["blanche", "rouge", "verte"], en: "The snow is white." },
  { text: "Je mange une ___.", answer: "pomme", options: ["pomme", "voiture", "chemise"], en: "I eat an apple." },
  { text: "Je bois du ___.", answer: "lait", options: ["lait", "bus", "chapeau"], en: "I drink milk." },
  { text: "Le matin, je mange du ___.", answer: "pain", options: ["pain", "crayon", "lit"], en: "In the morning, I eat bread." },
  { text: "L'___ vole dans le ciel.", answer: "oiseau", options: ["oiseau", "chien", "gâteau"], en: "The bird flies in the sky." },
  { text: "Le ___ dit miaou.", answer: "chat", options: ["chat", "chien", "cheval"], en: "The cat says meow." },
  { text: "Le ___ dit ouaf ouaf.", answer: "chien", options: ["chien", "canard", "lapin"], en: "The dog says woof woof." },
  { text: "La ___ fait meuh.", answer: "vache", options: ["vache", "souris", "fusée"], en: "The cow says moo." },
  { text: "Le ___ est le roi de la jungle.", answer: "lion", options: ["lion", "lapin", "canard"], en: "The lion is the king of the jungle." },
  { text: "La ___ a un long cou.", answer: "girafe", options: ["girafe", "tortue", "poule"], en: "The giraffe has a long neck." },
  { text: "Le ___ nage dans l'eau.", answer: "poisson", options: ["poisson", "lion", "camion"], en: "The fish swims in the water." },
  { text: "Je vais à l'école en ___.", answer: "bus", options: ["bus", "fromage", "gants"], en: "I go to school by bus." },
  { text: "Le ___ roule sur les rails.", answer: "train", options: ["train", "bateau", "avion"], en: "The train rolls on the rails." },
  { text: "La ___ va dans l'espace.", answer: "fusée", options: ["fusée", "vache", "robe"], en: "The rocket goes into space." },
  { text: "Il fait froid, je mets mon ___.", answer: "manteau", options: ["manteau", "short", "train"], en: "It is cold, I put on my coat." },
  { text: "Je mets mes ___ pour courir.", answer: "chaussures", options: ["chaussures", "gants", "pommes"], en: "I put on my shoes to run." },
  { text: "Il pleut, je prends mon ___.", answer: "parapluie", options: ["parapluie", "vélo", "gâteau"], en: "It is raining, I take my umbrella." },
  { text: "Je lis un ___.", answer: "livre", options: ["livre", "chat", "nuage"], en: "I read a book." },
  { text: "J'écris avec un ___.", answer: "crayon", options: ["crayon", "pied", "lion"], en: "I write with a pencil." },
  { text: "Je dors dans mon ___.", answer: "lit", options: ["lit", "bus", "fromage"], en: "I sleep in my bed." },
  { text: "J'ai deux ___ pour voir.", answer: "yeux", options: ["yeux", "mains", "pieds"], en: "I have two eyes to see." },
  { text: "Ma ___ fait un gâteau.", answer: "mère", options: ["mère", "voiture", "règle"], en: "My mother makes a cake." },
  { text: "Deux plus deux font ___.", answer: "quatre", options: ["quatre", "trois", "dix"], en: "Two plus two make four." },
  { text: "Un, deux, ___.", answer: "trois", options: ["trois", "sept", "dix"], en: "One, two, three." },
  { text: "J'ai ___ ans.", answer: "sept", options: ["sept", "rouge", "chat"], en: "I am seven years old." },
  { text: "Le matin, je dis ___.", answer: "bonjour", options: ["bonjour", "bonne nuit", "au revoir"], en: "In the morning, I say hello." },
  { text: "Le soir, je dis ___.", answer: "bonne nuit", options: ["bonne nuit", "bonjour", "merci"], en: "In the evening, I say good night." }
];
