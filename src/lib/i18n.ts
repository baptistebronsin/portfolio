export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];

// Static paths for `[...lang]` routes: English at the root, French under /fr.
// A fresh array each call: Astro mutates what getStaticPaths returns.
export const langPaths = () => [
  { params: { lang: undefined as string | undefined } },
  { params: { lang: "fr" } },
];

// The item in `locale`, else the first one following the order of `locales`.
export function pickLang<T>(
  items: T[],
  langOf: (item: T) => Locale,
  locale: Locale,
): T {
  return (
    items.find((i) => langOf(i) === locale) ??
    [...items].sort(
      (a, b) => locales.indexOf(langOf(a)) - locales.indexOf(langOf(b)),
    )[0]
  );
}

// Language names as written in each interface language.
export const langNames: Record<Locale, Record<Locale, string>> = {
  en: { en: "English", fr: "French" },
  fr: { en: "anglais", fr: "français" },
};

// Notice for content shown in `lang` because it is missing in the interface language `locale`.
export function langNotice(locale: Locale, lang: Locale) {
  const name = langNames[locale][lang];
  return locale === "fr"
    ? {
        short: `en ${name}`,
        long: `Ce contenu n’est pas encore disponible en français. Il est affiché en ${name}.`,
      }
    : {
        short: `in ${name}`,
        long: `This content is not available in English yet. It is shown in ${name}.`,
      };
}

export function toLocale(lang: string | undefined): Locale {
  return lang === "fr" ? "fr" : "en";
}

// Prefixes an absolute path with the locale ('/projects' -> '/fr/projects').
export function localePath(locale: Locale, path: string): string {
  return locale === "en" ? path : `/${locale}${path === "/" ? "" : path}`;
}

// Same page in the other locale, from the current URL path.
export function switchLocale(pathname: string, to: Locale): string {
  const bare = pathname.replace(/^\/fr(?=\/|$)/, "") || "/";
  return localePath(to, bare);
}

export const ui = {
  en: {
    tagline: "DevOps engineer · CNCF Kubestronaut 🚀",
    intro:
      "DevOps engineer at Groupe ISIA, an IT services company specialised in responsible digital and a purpose-driven company. Polytech Montpellier graduate and CNCF Kubestronaut, I build tools and automate the boring parts so teams ship faster.",
    graduate: "graduate",
    role: "DevOps Engineer",
    location: "Montpellier, France",
    projects: "Projects",
    articles: "Articles",
    openSource: "Open source",
    talks: "Talks",
    personal: "personal",
    university: "university",
    projectsIntro: "Projects I have worked on or am currently working on.",
    articlesIntro:
      "My discoveries, thoughts and notes on topics I find interesting.",
    noProjects: "No projects found.",
    colName: "NAME",
    colDescription: "DESCRIPTION",
    colType: "TYPE",
    colAge: "AGE",
    noArticles: "No articles found.",
    openSourceIntro: "My contributions to open source projects.",
    noOpenSource: "No contributions found.",
    talksIntro: "Talks I have given in public.",
    noTalks: "No talks found.",
    seeAll: "see all",
    video: "video",
    contact: "# want me to speak at your meetup? → contact",
    publishedAt: "Published on",
    readingTime: "min read",
    onThisPage: "On this page",
    links: "Links",
    tags: "Tags",
    back: "cd ..",
    footer: "built with Astro",
    themeLabel: "Switch light / dark theme",
    langLabel: "Language",
    notFound: "It seems this page does not exist or has been moved.",
    goHome: "cd ~",
    copyCode: "Copy code",
    search: "Search",
    searchPlaceholder: "title, tag, technology…",
    noResults: "No results.",
    codeCopied: "Copied",
  },
  fr: {
    tagline: "Ingénieur DevOps · CNCF Kubestronaut 🚀",
    intro:
      "Ingénieur DevOps au sein du Groupe ISIA, ESN spécialisée dans le numérique responsable et société à mission. Diplômé de Polytech Montpellier et CNCF Kubestronaut, je construis des outils et j’automatise les tâches répétitives pour que les équipes livrent plus vite.",
    graduate: "diplômé",
    role: "Ingénieur DevOps",
    location: "Montpellier, France",
    projects: "Projets",
    articles: "Articles",
    openSource: "Open source",
    talks: "Conférences",
    personal: "perso",
    university: "école",
    projectsIntro:
      "Les projets sur lesquels j’ai travaillé ou je travaille actuellement.",
    articlesIntro:
      "Mes découvertes, réflexions et notes sur des sujets qui m’intéressent.",
    noProjects: "Aucun projet trouvé.",
    colName: "NOM",
    colDescription: "DESCRIPTION",
    colType: "TYPE",
    colAge: "ANNÉE",
    noArticles: "Aucun article trouvé.",
    openSourceIntro: "Mes contributions à des projets open source.",
    noOpenSource: "Aucune contribution trouvée.",
    talksIntro: "Les conférences que j’ai données en public.",
    noTalks: "Aucune conférence trouvée.",
    seeAll: "tout voir",
    video: "vidéo",
    contact: "# envie que je parle à votre meetup ? → contact",
    publishedAt: "Publié le",
    readingTime: "min de lecture",
    onThisPage: "Sur cette page",
    links: "Liens",
    tags: "Tags",
    back: "cd ..",
    footer: "construit avec Astro",
    themeLabel: "Basculer thème clair / sombre",
    langLabel: "Langue",
    notFound: "Il semble que cette page n’existe pas ou a été déplacée.",
    goHome: "cd ~",
    copyCode: "Copier le code",
    search: "Rechercher",
    searchPlaceholder: "titre, tag, technologie…",
    noResults: "Aucun résultat.",
    codeCopied: "Copié",
  },
} satisfies Record<Locale, Record<string, string>>;
