// All languages in the app. To add one:
// 1. Copy fr.js to a new file (for example es.js) and translate the words.
// 2. Add a line below with its code, names, flag and voice.
export const LANGUAGES = {
  fr: { name: "Français", label: "French", flag: "🇫🇷", voice: "fr-FR", load: () => import("./fr.js") },
  ar: { name: "العربية", label: "Arabic", flag: "🇸🇦", voice: "ar-SA", load: () => import("./ar.js") },
  // English is a skills language (reading and grammar), not a translation language.
  // It brings its own games, so load() returns them as GAMES.
  en: {
    name: "English", label: "English", flag: "🇬🇧", voice: "en-US",
    load: async () => {
      const [data, games] = await Promise.all([import("./en.js"), import("../english-games.js")]);
      return { ...data, GAMES: games.ENGLISH_GAMES };
    }
  }
  // es: { name: "Español", label: "Spanish", flag: "🇪🇸", voice: "es-ES", load: () => import("./es.js") },
};
