// English (Grade 1 skills): reading and grammar.
// Based on the "Grade 1 English Skill Based Worksheet" (A Rainy Day + grammar).
// English has no translation words, so CATEGORIES is empty. Its games are in ../english-games.js.

export const CATEGORIES = {};
export const PRAISE = ["🎉 Great job!", "⭐ Super!", "👏 Well done!", "🥳 Awesome!"];

// ---------- Reading: stories with questions ----------
// answer must match one of the options exactly.
export const STORIES = [
  {
    id: "rain",
    title: "A Rainy Day",
    emoji: "🌧️",
    paragraphs: [
      "It was a rainy Monday morning. Ali and his sister Sara were getting ready for school. Dark clouds filled the sky, and soon heavy rain began to fall. Their mother gave them raincoats and umbrellas. She reminded them to walk carefully because the ground could be slippery.",
      "On the way, they saw a large puddle covering the footpath. Ali wanted to walk around it by stepping onto the road. Sara stopped him. \"That is not safe. Cars may be passing,\" she said. They waited under a nearby shelter while their mother looked for a safer way to continue.",
      "A little boy was standing near the shelter. He looked upset because his school bag had fallen beside the puddle. He was afraid his books would get wet. Sara wanted to pick it up quickly, but their mother asked her to stay back. She carefully picked up the bag from the dry side. Ali gave the boy a spare plastic bag to cover his books. The boy thanked them with a big smile.",
      "When they reached the school, the playground was covered with water. Their teacher asked everyone to stay inside until it was safe to go out. Some children felt disappointed because they could not play outdoors. Ali suggested reading a story, while Sara suggested drawing pictures of safe ways to stay safe on a rainy day. Their class enjoyed both activities. By the time the rain became lighter, everyone had learnt something important: it is better to stay calm, listen to adults and think before acting."
    ],
    questions: [
      { q: "Ali and Sara put on their raincoats before leaving the house. What does this tell us about the weather that day?", options: ["It was sunny and hot.", "It was raining, or likely to rain.", "They wanted to dress up."], answer: "It was raining, or likely to rain." },
      { q: "Sara stopped Ali before he stepped onto the road. What was she most likely thinking?", options: ["Some cars might be passing.", "Ali might get his shoes dirty.", "They might reach school late."], answer: "Some cars might be passing." },
      { q: "Which word best describes Sara based on her actions near the road?", options: ["Careless", "Careful", "Playful"], answer: "Careful" },
      { q: "The little boy looked upset near the puddle. Which detail best explains why he might have been upset?", options: ["His school bag had fallen near the puddle.", "He wanted to play with his friends.", "He did not like his raincoat."], answer: "His school bag had fallen near the puddle." },
      { q: "Their mother asked Sara to stay back. What was she most likely worried about?", options: ["The water could be unsafe.", "Sara would get bored.", "They would miss their school bus."], answer: "The water could be unsafe." },
      { q: "What might happen if the little boy's books got wet in the rainwater?", options: ["The pages might get damaged.", "The books might become heavier toys.", "The words might become colourful."], answer: "The pages might get damaged." },
      { q: "Why was staying indoors a sensible choice at school on a rainy day?", options: ["The playground could be wet and slippery.", "The children did not want to study.", "The classroom was more colourful."], answer: "The playground could be wet and slippery." },
      { q: "The children had to wait indoors until the rain stopped. Which activity would be the best choice?", options: ["Playing a quiet board game.", "Running along the corridors.", "Jumping on the classroom furniture."], answer: "Playing a quiet board game." },
      { q: "Imagine you see someone trying to cross a flooded path. What is the safest thing to do?", options: ["Tell an adult and stay away from the water.", "Run across the water with them.", "Walk through the water to see how deep it is."], answer: "Tell an adult and stay away from the water." },
      { q: "What important lesson can we learn from the story?", options: ["Think carefully and make safe choices.", "Rainy days are only meant for playing.", "It is best to solve every problem alone."], answer: "Think carefully and make safe choices." }
    ]
  },
  {
    id: "puppy",
    title: "The Lost Puppy",
    emoji: "🐶",
    paragraphs: [
      "Mia was walking home from school when she heard a small cry near the park gate. She looked down and saw a little brown puppy. It was shivering and had no collar.",
      "Mia took off her warm scarf and wrapped it around the puppy. Then she carried it to her father, who was waiting at the gate. Her father called the animal helper, and they all waited together.",
      "Soon an old man came running down the road. \"That is my puppy, Coco!\" he said. \"She ran away this morning.\" Coco wagged her tail and jumped into his arms. The old man thanked Mia again and again."
    ],
    questions: [
      { q: "Why was the puppy shivering?", options: ["It was cold and scared.", "It was very happy.", "It was sleepy."], answer: "It was cold and scared." },
      { q: "What did Mia use to keep the puppy warm?", options: ["Her scarf", "Her school bag", "Her hat"], answer: "Her scarf" },
      { q: "Which word best describes Mia?", options: ["Kind", "Lazy", "Rude"], answer: "Kind" },
      { q: "How do we know the puppy had a home?", options: ["An old man came looking for it.", "It was wearing shoes.", "It could talk."], answer: "An old man came looking for it." },
      { q: "What can we learn from this story?", options: ["Be kind and help others.", "Never touch animals.", "Puppies are always noisy."], answer: "Be kind and help others." }
    ]
  },
  {
    id: "beach",
    title: "A Day at the Beach",
    emoji: "🏖️",
    paragraphs: [
      "On a hot Sunday, Sam and his family went to the beach. They packed sandwiches, juice and a big umbrella. They sat under the umbrella to stay cool.",
      "Sam built a tall sandcastle near the water. Then a big wave came and washed it away. Sam felt sad. His sister said, \"Let us build a bigger one, farther from the water.\"",
      "They worked together and built a new castle. This time the waves could not reach it. At sunset, the family went home tired and happy."
    ],
    questions: [
      { q: "Why did the family take a big umbrella?", options: ["To stay cool in the hot sun.", "Because it was raining.", "To build a castle."], answer: "To stay cool in the hot sun." },
      { q: "Why did Sam's sandcastle disappear?", options: ["A big wave washed it away.", "Sam kicked it.", "The wind blew it."], answer: "A big wave washed it away." },
      { q: "How did Sam feel when his sandcastle was gone?", options: ["Sad", "Angry", "Sleepy"], answer: "Sad" },
      { q: "What did Sam's sister suggest?", options: ["Build a bigger castle farther from the water.", "Go home right away.", "Swim in the sea."], answer: "Build a bigger castle farther from the water." },
      { q: "What can we learn from this story?", options: ["If something goes wrong, try again in a smarter way.", "Never go to the beach.", "Sandcastles are not fun."], answer: "If something goes wrong, try again in a smarter way." }
    ]
  }
];

// ---------- Grammar quiz ----------
// s = optional sentence shown big. Use ___ for a blank.
export const GRAMMAR_QS = [
  // From the worksheet (questions 11 to 20)
  { q: "Which word is an action word?", options: ["jump", "blue", "happy"], answer: "jump" },
  { q: "Read the sentence and find the verb.", s: "Ali kicked the ball towards his friend.", options: ["Ali", "kicked", "ball"], answer: "kicked" },
  { q: "Sara reads a book. Which word tells what Sara does?", options: ["Sara", "reads", "book"], answer: "reads" },
  { q: "Which words are adjectives (describing words)?", options: ["rainy, cold", "run, play", "school, assembly"], answer: "rainy, cold" },
  { q: "Find the adjective in this sentence.", s: "Ali walked on the wet road.", options: ["Ali", "wet", "walked"], answer: "wet" },
  { q: "Which word best describes a cold day?", options: ["chilly", "quickly", "dance"], answer: "chilly" },
  { q: "Choose the correct helping verb.", s: "Ali ___ a red umbrella in his hand.", options: ["have", "has", "are"], answer: "has" },
  { q: "Fill in the blank with the correct verb.", s: "Sara and Ali ___ raincoats to wear.", options: ["has", "have", "is"], answer: "have" },
  { q: "Which word fits the sentence?", s: "I ___ a blue school bag.", options: ["has", "have", "am"], answer: "have" },
  { q: "Which sentence is correct?", options: ["The children has books.", "The children have books.", "The children having books."], answer: "The children have books." },
  // Extra practice
  { q: "Which word is an action word?", options: ["swim", "yellow", "soft"], answer: "swim" },
  { q: "Which word is an action word?", options: ["table", "clap", "sweet"], answer: "clap" },
  { q: "Find the verb.", s: "The girl eats an apple.", options: ["girl", "eats", "apple"], answer: "eats" },
  { q: "Find the verb.", s: "Birds fly in the sky.", options: ["Birds", "fly", "sky"], answer: "fly" },
  { q: "Which word tells what the dog does?", s: "The dog jumps over the log.", options: ["dog", "jumps", "log"], answer: "jumps" },
  { q: "Which word is an adjective (describing word)?", options: ["tall", "run", "desk"], answer: "tall" },
  { q: "Which word is a describing word?", options: ["happy", "sing", "chair"], answer: "happy" },
  { q: "Find the adjective.", s: "The soft pillow is on the bed.", options: ["soft", "pillow", "bed"], answer: "soft" },
  { q: "Find the adjective.", s: "Mia has a red balloon.", options: ["Mia", "red", "has"], answer: "red" },
  { q: "Which word best describes a hot day?", options: ["sunny", "slowly", "jump"], answer: "sunny" },
  { q: "Which word is a naming word (noun)?", options: ["teacher", "run", "quick"], answer: "teacher" },
  { q: "Which word is a naming word (noun)?", options: ["umbrella", "jump", "wet"], answer: "umbrella" },
  { q: "Choose the correct word.", s: "Tom ___ a big dog.", options: ["has", "have", "are"], answer: "has" },
  { q: "Choose the correct word.", s: "They ___ happy.", options: ["is", "are", "am"], answer: "are" },
  { q: "Choose the correct word.", s: "She ___ my best friend.", options: ["are", "am", "is"], answer: "is" },
  { q: "Choose the correct word.", s: "I ___ seven years old.", options: ["is", "am", "are"], answer: "am" },
  { q: "Choose the correct word.", s: "We ___ two books.", options: ["has", "have", "is"], answer: "have" },
  { q: "Choose the correct word.", s: "The cat ___ a soft tail.", options: ["have", "has", "are"], answer: "has" },
  { q: "Which sentence is correct?", options: ["He have a pen.", "He has a pen.", "He having a pen."], answer: "He has a pen." },
  { q: "Which sentence is correct?", options: ["The boys is happy.", "The boys are happy.", "The boys am happy."], answer: "The boys are happy." },
  { q: "Which sentence is correct?", options: ["I is a student.", "I are a student.", "I am a student."], answer: "I am a student." }
];

// ---------- Word banks (a word must be in only one list) ----------
export const VERBS = [
  "run", "jump", "play", "eat", "read", "write", "sing", "dance", "swim", "walk", "kick", "throw",
  "draw", "drink", "sleep", "laugh", "climb", "catch", "open", "cook", "push", "clap", "paint", "fly"
];
export const ADJECTIVES = [
  "big", "small", "tall", "short", "happy", "sad", "red", "cold", "hot", "chilly", "wet", "dry",
  "soft", "hard", "slippery", "loud", "quiet", "fast", "slow", "tasty", "clean", "dirty", "kind", "brave"
];
export const NOUNS = [
  "ball", "book", "school", "teacher", "umbrella", "boy", "girl", "cat", "dog", "bag", "road", "rain",
  "table", "apple", "car", "tree", "house", "friend", "puddle", "raincoat", "pencil", "bird", "shoe", "flower"
];

// ---------- Spot the Word: sentences with tagged words ----------
// verb: the action word. adj: the describing word (or null). nouns: naming words.
export const SPOT = [
  { text: "Ali kicked the ball.", verb: "kicked", adj: null, nouns: ["Ali", "ball"] },
  { text: "The tall girl sings.", verb: "sings", adj: "tall", nouns: ["girl"] },
  { text: "A small bird sat on the branch.", verb: "sat", adj: "small", nouns: ["bird", "branch"] },
  { text: "Mia drinks cold milk.", verb: "drinks", adj: "cold", nouns: ["Mia", "milk"] },
  { text: "The happy children play games.", verb: "play", adj: "happy", nouns: ["children", "games"] },
  { text: "Dad cooks tasty soup.", verb: "cooks", adj: "tasty", nouns: ["Dad", "soup"] },
  { text: "The kind teacher reads a story.", verb: "reads", adj: "kind", nouns: ["teacher", "story"] },
  { text: "Sara drew a red flower.", verb: "drew", adj: "red", nouns: ["Sara", "flower"] },
  { text: "The brave boy climbed the tree.", verb: "climbed", adj: "brave", nouns: ["boy", "tree"] },
  { text: "The wet dog shook its body.", verb: "shook", adj: "wet", nouns: ["dog", "body"] },
  { text: "Tom threw the ball.", verb: "threw", adj: null, nouns: ["Tom", "ball"] }
];

// ---------- Has / Have / Is / Are / Am ----------
// number: "one" = he, she, it, one person or thing. "many" = we, you, they, many.
export const SUBJECTS = [
  { text: "I", kind: "I" },
  { text: "He", kind: "one" }, { text: "She", kind: "one" }, { text: "It", kind: "one" },
  { text: "Ali", kind: "one" }, { text: "Sara", kind: "one" }, { text: "The dog", kind: "one" },
  { text: "My mother", kind: "one" }, { text: "The bird", kind: "one" },
  { text: "We", kind: "many" }, { text: "You", kind: "many" }, { text: "They", kind: "many" },
  { text: "The children", kind: "many" }, { text: "Ali and Sara", kind: "many" }, { text: "The boys", kind: "many" }
];
export const THINGS = ["a red umbrella", "a blue school bag", "a big ball", "a new pencil", "a soft toy", "a yellow raincoat"];
export const FEELINGS = ["happy", "tall", "kind", "ready", "tired", "brave"];
