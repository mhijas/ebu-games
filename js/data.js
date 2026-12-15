// Word lists. Add more words or categories here: { en, fr, emoji }.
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
      { en: "gloves", fr: "les gants", emoji: "🧤" }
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
      { en: "taxi", fr: "le taxi", emoji: "🚕" }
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
      { en: "duck", fr: "le canard", emoji: "🦆" }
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
      { en: "carrot", fr: "la carotte", emoji: "🥕" }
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
      { en: "ten", fr: "dix", emoji: "🔟" }
    ]
  },
  words: {
    label: "💬 Basic words",
    words: [
      { en: "hello", fr: "bonjour", emoji: "👋" },
      { en: "goodbye", fr: "au revoir", emoji: "🚪" },
      { en: "thank you", fr: "merci", emoji: "🙏" },
      { en: "please", fr: "s'il vous plaît", emoji: "🥺" },
      { en: "yes", fr: "oui", emoji: "✅" },
      { en: "no", fr: "non", emoji: "❌" },
      { en: "good night", fr: "bonne nuit", emoji: "🌙" },
      { en: "friend", fr: "l'ami", emoji: "🧑‍🤝‍🧑" },
      { en: "school", fr: "l'école", emoji: "🏫" },
      { en: "house", fr: "la maison", emoji: "🏠" }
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
  { fr: "Je mange une ___.", answer: "pomme", options: ["pomme", "voiture", "chemise"], en: "I eat an apple." },
  { fr: "Je bois du ___.", answer: "lait", options: ["lait", "bus", "chapeau"], en: "I drink milk." },
  { fr: "L'___ vole dans le ciel.", answer: "oiseau", options: ["oiseau", "chien", "gâteau"], en: "The bird flies in the sky." },
  { fr: "Le ___ dit miaou.", answer: "chat", options: ["chat", "chien", "cheval"], en: "The cat says meow." },
  { fr: "Le ___ dit ouaf ouaf.", answer: "chien", options: ["chien", "canard", "lapin"], en: "The dog says woof woof." },
  { fr: "Je vais à l'école en ___.", answer: "bus", options: ["bus", "fromage", "gants"], en: "I go to school by bus." },
  { fr: "Il fait froid, je mets mon ___.", answer: "manteau", options: ["manteau", "short", "train"], en: "It is cold, I put on my coat." },
  { fr: "Le ___ nage dans l'eau.", answer: "poisson", options: ["poisson", "lion", "camion"], en: "The fish swims in the water." },
  { fr: "Deux plus deux font ___.", answer: "quatre", options: ["quatre", "trois", "dix"], en: "Two plus two make four." },
  { fr: "Le matin, je dis ___.", answer: "bonjour", options: ["bonjour", "bonne nuit", "au revoir"], en: "In the morning, I say hello." },
  { fr: "Je mets mes ___ pour courir.", answer: "chaussures", options: ["chaussures", "gants", "pommes"], en: "I put on my shoes to run." },
  { fr: "Le ___ roule sur les rails.", answer: "train", options: ["train", "bateau", "avion"], en: "The train rolls on the rails." },
  { fr: "La ___ va dans l'espace.", answer: "fusée", options: ["fusée", "vache", "robe"], en: "The rocket goes into space." },
  { fr: "J'ai ___ ans.", answer: "sept", options: ["sept", "rouge", "chat"], en: "I am seven years old." }
];
