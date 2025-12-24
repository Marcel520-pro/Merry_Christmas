import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'fr' | 'en' | 'de' | 'es';

interface Translations {
  [key: string]: {
    fr: string;
    en: string;
    de: string;
    es: string;
  };
}

export const translations: Translations = {
  youAre: {
    fr: "Tu es :",
    en: "You are:",
    de: "Du bist:",
    es: "Eres:"
  },
  girl: {
    fr: "Fille",
    en: "Girl",
    de: "Mädchen",
    es: "Chica"
  },
  boy: {
    fr: "Garçon",
    en: "Boy",
    de: "Junge",
    es: "Chico"
  },
  enterName: {
    fr: "Entre ton prénom...",
    en: "Enter your name...",
    de: "Gib deinen Namen ein...",
    es: "Introduce tu nombre..."
  },
  discover: {
    fr: "Découvrir",
    en: "Discover",
    de: "Entdecken",
    es: "Descubrir"
  },
  openGift: {
    fr: "Clique pour ouvrir ton cadeau",
    en: "Click to open your gift",
    de: "Klicke, um dein Geschenk zu öffnen",
    es: "Haz clic para abrir tu regalo"
  },
  alreadyUsed: {
    fr: "Cette expérience a déjà été utilisée 🎄✨",
    en: "This experience has already been used 🎄✨",
    de: "Diese Erfahrung wurde bereits genutzt 🎄✨",
    es: "Esta experiencia ya ha sido utilizada 🎄✨"
  },
  magicalChristmas: {
    fr: "Un Noël Magique",
    en: "A Magical Christmas",
    de: "Ein Magisches Weihnachten",
    es: "Una Navidad Mágica"
  },
  // Laeticia message
  laeticiaMessage: {
    fr: "Chère Laeticia,\n\nEn cette nuit de Noël, je voulais te dire que tu es une personne extraordinaire. Ta douceur et ta gentillesse illuminent chaque moment passé ensemble. Que cette période de fêtes t'apporte tout le bonheur que tu mérites.\n\nJoyeux Noël avec tout mon affection 💝",
    en: "Dear Laeticia,\n\nOn this Christmas night, I wanted to tell you that you are an extraordinary person. Your sweetness and kindness illuminate every moment spent together. May this holiday season bring you all the happiness you deserve.\n\nMerry Christmas with all my affection 💝",
    de: "Liebe Laeticia,\n\nIn dieser Weihnachtsnacht wollte ich dir sagen, dass du ein außergewöhnlicher Mensch bist. Deine Sanftheit und Freundlichkeit erhellen jeden gemeinsamen Moment. Möge diese Festzeit dir all das Glück bringen, das du verdienst.\n\nFrohe Weihnachten mit all meiner Zuneigung 💝",
    es: "Querida Laeticia,\n\nEn esta noche de Navidad, quería decirte que eres una persona extraordinaria. Tu dulzura y amabilidad iluminan cada momento juntos. Que esta temporada festiva te traiga toda la felicidad que mereces.\n\nFeliz Navidad con todo mi cariño 💝"
  },
  // Rihanna message
  rihannaMessage: {
    fr: "Ma chère Rihanna,\n\nNotre amitié est un cadeau précieux que je chéris chaque jour. En cette période magique, je voulais te remercier d'être là, toujours sincère et authentique.\n\nQue ce Noël soit rempli de joie et de belles surprises pour toi.\n\nAvec toute mon amitié 🌟",
    en: "My dear Rihanna,\n\nOur friendship is a precious gift that I cherish every day. In this magical time, I wanted to thank you for being there, always sincere and authentic.\n\nMay this Christmas be filled with joy and beautiful surprises for you.\n\nWith all my friendship 🌟",
    de: "Meine liebe Rihanna,\n\nUnsere Freundschaft ist ein kostbares Geschenk, das ich jeden Tag schätze. In dieser magischen Zeit wollte ich dir danken, dass du immer da bist, aufrichtig und authentisch.\n\nMöge dieses Weihnachten voller Freude und schöner Überraschungen für dich sein.\n\nMit all meiner Freundschaft 🌟",
    es: "Mi querida Rihanna,\n\nNuestra amistad es un regalo precioso que aprecio cada día. En este tiempo mágico, quería agradecerte por estar siempre ahí, sincera y auténtica.\n\nQue esta Navidad esté llena de alegría y hermosas sorpresas para ti.\n\nCon toda mi amistad 🌟"
  },
  // Default girl message
  defaultGirlMessage: {
    fr: "Chère amie,\n\nL'amitié véritable est un trésor rare. Merci d'être une étoile dans ma vie. En cette période de Noël, je te souhaite tout le bonheur du monde.\n\nQue la magie de Noël illumine ton cœur.\n\nAvec gratitude 🎄✨",
    en: "Dear friend,\n\nTrue friendship is a rare treasure. Thank you for being a star in my life. During this Christmas season, I wish you all the happiness in the world.\n\nMay the magic of Christmas illuminate your heart.\n\nWith gratitude 🎄✨",
    de: "Liebe Freundin,\n\nWahre Freundschaft ist ein seltener Schatz. Danke, dass du ein Stern in meinem Leben bist. In dieser Weihnachtszeit wünsche ich dir alles Glück der Welt.\n\nMöge die Magie von Weihnachten dein Herz erhellen.\n\nMit Dankbarkeit 🎄✨",
    es: "Querida amiga,\n\nLa verdadera amistad es un tesoro raro. Gracias por ser una estrella en mi vida. En esta temporada navideña, te deseo toda la felicidad del mundo.\n\nQue la magia de la Navidad ilumine tu corazón.\n\nCon gratitud 🎄✨"
  },
  // Boy message
  boyMessage: {
    fr: "Mon frère,\n\nEn cette nuit de Noël, je voulais te dire que ton amitié compte énormément. La loyauté, le respect, les moments partagés - tout ça construit quelque chose de solide.\n\nQue cette période t'apporte de bonnes vibes et de bons moments. On continue d'avancer ensemble.\n\nRespect total 🤝🎄",
    en: "My brother,\n\nOn this Christmas night, I wanted to tell you that your friendship means a lot. Loyalty, respect, shared moments - all of this builds something solid.\n\nMay this season bring you good vibes and great moments. We keep moving forward together.\n\nTotal respect 🤝🎄",
    de: "Mein Bruder,\n\nIn dieser Weihnachtsnacht wollte ich dir sagen, dass deine Freundschaft sehr viel bedeutet. Loyalität, Respekt, gemeinsame Momente - all das baut etwas Solides auf.\n\nMöge diese Zeit dir gute Vibes und großartige Momente bringen. Wir gehen weiter zusammen voran.\n\nTotaler Respekt 🤝🎄",
    es: "Mi hermano,\n\nEn esta noche de Navidad, quería decirte que tu amistad significa mucho. Lealtad, respeto, momentos compartidos - todo esto construye algo sólido.\n\nQue esta temporada te traiga buenas vibras y grandes momentos. Seguimos avanzando juntos.\n\nRespeto total 🤝🎄"
  },
  // Brenda page
  brendaTitle: {
    fr: "Pour Brenda ✨",
    en: "For Brenda ✨",
    de: "Für Brenda ✨",
    es: "Para Brenda ✨"
  },
  brendaSubtitle: {
    fr: "Ma fan numéro un",
    en: "My number one fan",
    de: "Mein größter Fan",
    es: "Mi fan número uno"
  },
  brendaMessage: {
    fr: `Brenda,

Dans l'univers de mes pensées, tu occupes une place à part. Tu es cette personne rare qui comprend sans qu'on ait besoin d'expliquer, qui reste quand d'autres partent.

Ma fan numéro un... Ces mots portent tellement plus de sens qu'il n'y paraît. Tu as été là dans les moments de doute, tu as cru en moi quand je n'y croyais plus. Ta présence est un cadeau que la vie m'a offert.

Ce Noël, je voulais te créer quelque chose d'unique. Pas juste des mots, mais une étoile dans ce ciel digital. Parce que tu mérites de savoir que tu comptes, que ta lumière brille plus fort que tu ne le penses.

Merci d'être toi. Merci d'être là. Merci d'exister dans ma vie.

Que cette nuit de Noël soit aussi douce que ton cœur.

Avec toute mon affection,
Ton ami pour toujours 💫`,
    en: `Brenda,

In the universe of my thoughts, you hold a special place. You are that rare person who understands without needing explanation, who stays when others leave.

My number one fan... These words carry so much more meaning than they appear. You've been there in moments of doubt, you believed in me when I no longer did. Your presence is a gift that life has given me.

This Christmas, I wanted to create something unique for you. Not just words, but a star in this digital sky. Because you deserve to know that you matter, that your light shines brighter than you think.

Thank you for being you. Thank you for being there. Thank you for existing in my life.

May this Christmas night be as sweet as your heart.

With all my affection,
Your friend forever 💫`,
    de: `Brenda,

Im Universum meiner Gedanken nimmst du einen besonderen Platz ein. Du bist diese seltene Person, die versteht, ohne dass man erklären muss, die bleibt, wenn andere gehen.

Mein größter Fan... Diese Worte tragen so viel mehr Bedeutung als es scheint. Du warst in Momenten des Zweifels da, du hast an mich geglaubt, als ich es nicht mehr tat. Deine Anwesenheit ist ein Geschenk, das mir das Leben gemacht hat.

Dieses Weihnachten wollte ich etwas Einzigartiges für dich erschaffen. Nicht nur Worte, sondern einen Stern in diesem digitalen Himmel. Weil du verdienst zu wissen, dass du zählst, dass dein Licht heller strahlt als du denkst.

Danke, dass du du bist. Danke, dass du da bist. Danke, dass du in meinem Leben existierst.

Möge diese Weihnachtsnacht so süß sein wie dein Herz.

Mit all meiner Zuneigung,
Dein Freund für immer 💫`,
    es: `Brenda,

En el universo de mis pensamientos, ocupas un lugar especial. Eres esa persona rara que entiende sin necesidad de explicación, que se queda cuando otros se van.

Mi fan número uno... Estas palabras llevan mucho más significado del que parece. Has estado ahí en momentos de duda, creíste en mí cuando yo ya no lo hacía. Tu presencia es un regalo que la vida me ha dado.

Esta Navidad, quería crear algo único para ti. No solo palabras, sino una estrella en este cielo digital. Porque mereces saber que importas, que tu luz brilla más de lo que crees.

Gracias por ser tú. Gracias por estar ahí. Gracias por existir en mi vida.

Que esta noche de Navidad sea tan dulce como tu corazón.

Con todo mi cariño,
Tu amigo para siempre 💫`
  },
  backToHome: {
    fr: "Retour",
    en: "Back",
    de: "Zurück",
    es: "Volver"
  },
  merrychristmas: {
    fr: "Joyeux Noël",
    en: "Merry Christmas",
    de: "Frohe Weihnachten",
    es: "Feliz Navidad"
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('fr');

  const t = (key: string): string => {
    if (translations[key]) {
      return translations[key][language];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};