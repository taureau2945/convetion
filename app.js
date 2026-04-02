const DATA_SOURCE_URL = "https://raw.githubusercontent.com/SocialGouv/kali-data/master/data/index.json";

const officialSources = [
  {
    title: "Légifrance — Accords de branche et conventions collectives",
    description:
      "Légifrance donne accès aux conventions collectives nationales ayant fait l'objet d'un arrêté d'extension publié au Journal officiel.",
    url: "https://www.legifrance.gouv.fr/liste/idcc?init=true",
  },
  {
    title: "Code du travail numérique — Nomenclatures des conventions collectives",
    description:
      "Le ministère du Travail regroupe la liste des conventions collectives en vigueur et rappelle que cette nomenclature sert de référence pour l'IDCC et la DSN.",
    url: "https://code.travail.gouv.fr/fiche-ministere-travail/conventions-collectives-nomenclatures",
  },
  {
    title: "Service-Public — fiche convention collective et IDCC",
    description:
      "Service-Public précise qu'on peut retrouver la convention collective par entreprise, SIRET, nom ou numéro IDCC et qu'elle figure en principe sur le bulletin de paie ou le contrat.",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/R60805",
  },
  {
    title: "SocialGouv kali-data",
    description:
      "Jeu de données public utilisé ici pour charger un maximum de conventions. Le dépôt indique que les données proviennent d'extractions de l'API DILA / Légifrance.",
    url: "https://github.com/SocialGouv/kali-data",
  },
];

const verifiedChecklist = [
  {
    title: "Vérifier que c'est bien la bonne convention",
    description:
      "Contrôle le nom et le numéro IDCC, puis compare avec ton bulletin de paie, ton contrat de travail ou la recherche par entreprise.",
    source: officialSources[2],
  },
  {
    title: "Comparer les salaires minima conventionnels",
    description:
      "La convention peut fixer des minima différents du simple minimum légal. Vérifie ton niveau, ta classification et le minimum correspondant dans le texte officiel.",
    source: officialSources[1],
  },
  {
    title: "Regarder les primes et compléments",
    description:
      "Les conventions collectives peuvent préciser des primes, majorations ou avantages particuliers selon la branche.",
    source: officialSources[1],
  },
  {
    title: "Contrôler congés, préavis et prévoyance",
    description:
      "Congés, préavis et régime de prévoyance font partie des sujets fréquemment adaptés par la convention collective.",
    source: officialSources[1],
  },
  {
    title: "Lire directement la source officielle",
    description:
      "Ne te fie pas à un résumé isolé si un point compte vraiment. Ouvre la convention sur Légifrance et vérifie la version en vigueur.",
    source: officialSources[0],
  },
];

const searchPresets = [
  { label: "Syntec", query: "syntec" },
  { label: "Métallurgie", query: "métallurgie" },
  { label: "HCR", query: "hcr" },
  { label: "Boulangerie", query: "boulangerie" },
  { label: "Pharmacie", query: "pharmacie" },
  { label: "BTP", query: "btp" },
];

const searchAliases = [
  ["syntec", ["syntec", "1486", "bureau d etudes", "bureaux d etudes", "bet"]],
  ["hcr", ["hcr", "1979", "hotel", "hotels cafes restaurants", "cafes restaurants"]],
  ["metallurgie", ["metallurgie", "3248", "industrie metallurgique"]],
  ["bad", ["bad", "2941", "aide a domicile", "services a domicile"]],
  ["ccn66", ["ccn66", "convention 66", "0413", "handicap", "snapei"]],
  ["btp", ["btp", "batiment", "travaux publics", "travaux public"]],
  ["grande distribution", ["grande distribution", "2216", "predominance alimentaire", "alimentaire"]],
  ["securite privee", ["securite privee", "1351", "prevention et securite"]],
];

const curatedProfiles = {
  "0016": {
    scope: "Transports routiers et activités auxiliaires du transport",
    activities: ["transport routier", "logistique", "messagerie", "auxiliaires du transport"],
    aliases: ["transport routier", "idcc 0016", "logistique"],
  },
  "0044": {
    scope: "Industries chimiques et connexes",
    activities: ["industrie chimique", "activités connexes", "production chimique"],
    aliases: ["chimie", "industries chimiques", "idcc 0044"],
  },
  "0086": {
    scope: "Entreprises de la publicité et assimilées",
    activities: ["publicité", "agences", "activités assimilées"],
    aliases: ["publicité", "agence pub", "idcc 0086"],
  },
  "0292": {
    scope: "Plasturgie",
    activities: ["transformation des matières plastiques", "plasturgie"],
    aliases: ["plasturgie", "plastiques", "idcc 0292"],
  },
  "0413": {
    scope: "Établissements et services pour personnes inadaptées et handicapées",
    activities: ["établissements spécialisés", "services pour personnes handicapées", "secteur médico-social"],
    aliases: ["ccn66", "convention 66", "snapei", "idcc 0413"],
  },
  "0573": {
    scope: "Commerces de gros",
    activities: ["commerce de gros", "négoce interentreprises", "distribution B2B"],
    aliases: ["commerce de gros", "grossiste", "idcc 0573"],
  },
  "0787": {
    scope: "Cabinets d'experts-comptables et de commissaires aux comptes",
    activities: ["expertise comptable", "commissariat aux comptes", "cabinet comptable"],
    aliases: ["expert comptable", "commissaire aux comptes", "idcc 0787"],
  },
  "0843": {
    scope: "Boulangerie-pâtisserie artisanale",
    activities: ["boulangerie artisanale", "pâtisserie artisanale"],
    aliases: ["boulangerie", "patisserie artisanale", "idcc 0843"],
  },
  "1090": {
    scope: "Services de l'automobile",
    activities: ["commerce automobile", "réparation automobile", "cycle", "motocycle", "contrôle technique", "auto-écoles"],
    aliases: ["automobile", "garage", "controle technique", "idcc 1090"],
  },
  "1147": {
    scope: "Personnel des cabinets médicaux",
    activities: ["cabinet médical", "secrétariat médical", "personnel de cabinet"],
    aliases: ["cabinet medical", "medecin", "idcc 1147"],
  },
  "1266": {
    scope: "Restauration de collectivités",
    activities: ["restauration collective", "cantines", "restauration en collectivité"],
    aliases: ["restauration collective", "cantine", "idcc 1266"],
  },
  "1351": {
    scope: "Entreprises de prévention et de sécurité",
    activities: ["sécurité privée", "surveillance", "prévention", "gardiennage"],
    aliases: ["securite privee", "gardiennage", "idcc 1351"],
  },
  "1480": {
    scope: "Journalistes",
    activities: ["presse", "rédaction", "journalisme"],
    aliases: ["journalistes", "presse", "idcc 1480"],
  },
  "1486": {
    scope: "Bureaux d'études techniques, cabinets d'ingénieurs-conseils et sociétés de conseils",
    activities: ["bureaux d'études", "ingénierie", "conseil", "prestations intellectuelles"],
    aliases: ["syntec", "bet", "ingenierie", "idcc 1486"],
  },
  "1501": {
    scope: "Restauration rapide",
    activities: ["restauration rapide", "vente à emporter", "restauration livrée"],
    aliases: ["restauration rapide", "fast food", "idcc 1501"],
  },
  "1516": {
    scope: "Organismes de formation",
    activities: ["formation professionnelle", "organisme de formation"],
    aliases: ["formation", "centre de formation", "idcc 1516"],
  },
  "1517": {
    scope: "Commerces de détail non alimentaires",
    activities: ["antiquités", "brocante", "galeries d'art", "arts de la table", "coutellerie", "droguerie", "équipement du foyer", "bazars", "jeux et jouets", "puériculture"],
    aliases: ["commerce detail non alimentaire", "bazar", "idcc 1517"],
  },
  "1518": {
    scope: "Éducation, culture, loisirs et animation au service des territoires",
    activities: ["animation", "éducation populaire", "culture", "loisirs"],
    aliases: ["eclat", "animation", "idcc 1518"],
  },
  "1527": {
    scope: "Immobilier : administrateurs de biens, sociétés immobilières, agents immobiliers",
    activities: ["administration de biens", "agence immobilière", "société immobilière"],
    aliases: ["immobilier", "agent immobilier", "idcc 1527"],
  },
  "1596": {
    scope: "Bâtiment ouvriers, entreprises occupant jusqu'à 10 salariés",
    activities: ["bâtiment", "petites entreprises du bâtiment", "ouvriers"],
    aliases: ["batiment ouvriers", "btp", "idcc 1596"],
  },
  "1606": {
    scope: "Bricolage, vente au détail en libre-service",
    activities: ["magasin de bricolage", "vente au détail en libre-service"],
    aliases: ["bricolage", "magasin bricolage", "idcc 1606"],
  },
  "1672": {
    scope: "Sociétés d'assurances",
    activities: ["assurance", "compagnie d'assurance", "société d'assurance"],
    aliases: ["assurance", "societes d assurances", "idcc 1672"],
  },
  "1979": {
    scope: "Hôtels, cafés, restaurants",
    activities: ["hôtel", "café", "restaurant", "hcr"],
    aliases: ["hcr", "hotel", "restaurant", "idcc 1979"],
  },
  "1996": {
    scope: "Pharmacie d'officine",
    activities: ["officine", "pharmacie de ville", "personnel d'officine"],
    aliases: ["pharmacie officine", "officine", "idcc 1996"],
  },
  "2098": {
    scope: "Prestataires de services dans le domaine du secteur tertiaire",
    activities: ["prestations de services", "secteur tertiaire", "externalisation"],
    aliases: ["prestataires tertiaire", "secteur tertiaire", "idcc 2098"],
  },
  "2120": {
    scope: "Banque",
    activities: ["banque", "établissement bancaire", "activité bancaire"],
    aliases: ["banque", "etablissement bancaire", "idcc 2120"],
  },
  "2148": {
    scope: "Télécommunications",
    activities: ["télécommunications", "opérateurs télécom", "services télécom"],
    aliases: ["telecom", "telecommunications", "idcc 2148"],
  },
  "2216": {
    scope: "Commerce de détail et de gros à prédominance alimentaire",
    activities: ["distribution alimentaire", "grande distribution alimentaire", "commerce alimentaire"],
    aliases: ["grande distribution", "alimentaire", "idcc 2216"],
  },
  "2264": {
    scope: "Hospitalisation privée",
    activities: ["cliniques", "hospitalisation privée", "établissements privés de santé"],
    aliases: ["hospitalisation privee", "clinique", "idcc 2264"],
  },
  "2420": {
    scope: "Bâtiment cadres",
    activities: ["cadres du bâtiment", "entreprises du bâtiment"],
    aliases: ["batiment cadres", "btp cadres", "idcc 2420"],
  },
  "2596": {
    scope: "Coiffure et professions connexes",
    activities: ["salon de coiffure", "coiffure", "professions connexes"],
    aliases: ["coiffure", "salon de coiffure", "idcc 2596"],
  },
  "2609": {
    scope: "Bâtiment ETAM",
    activities: ["employés du bâtiment", "techniciens du bâtiment", "agents de maîtrise du bâtiment"],
    aliases: ["batiment etam", "btp etam", "idcc 2609"],
  },
  "2941": {
    scope: "Aide, accompagnement, soins et services à domicile",
    activities: ["aide à domicile", "accompagnement", "soins à domicile", "services à domicile"],
    aliases: ["bad", "aide a domicile", "idcc 2941"],
  },
  "3239": {
    scope: "Particuliers employeurs et emploi à domicile",
    activities: ["emploi à domicile", "particulier employeur", "salariés du domicile"],
    aliases: ["emploi domicile", "particulier employeur", "idcc 3239"],
  },
  "3248": {
    scope: "Métallurgie",
    activities: ["industrie métallurgique", "métallurgie", "branche métallurgie"],
    aliases: ["metallurgie", "industrie metallurgique", "idcc 3248"],
  },
};

const fallbackConventions = [
  {
    id: "KALICONT000005635173",
    num: "1486",
    shortTitle: "Bureaux d'études techniques, cabinets d'ingénieurs-conseils et sociétés de conseils",
    title: "Convention collective nationale applicable au personnel des bureaux d'études techniques, des cabinets d'ingénieurs-conseils et des sociétés de conseils",
    url: "https://www.legifrance.gouv.fr/affichIDCC.do?idConvention=KALICONT000005635173",
    date_publi: "1988-01-01",
    texte_de_base: "KALITEXT000005679895",
    effectif: 857061,
  },
  {
    id: "KALICONT000046993250",
    num: "3248",
    shortTitle: "Métallurgie",
    title: "Convention collective nationale de la métallurgie",
    url: "https://www.legifrance.gouv.fr/affichIDCC.do?idConvention=KALICONT000046993250",
    date_publi: "2024-01-01",
    texte_de_base: "KALITEXT000046314281",
    effectif: 722667,
  },
  {
    id: "KALICONT000005635624",
    num: "0016",
    shortTitle: "Transports routiers et activités auxiliaires du transport",
    title: "Convention collective nationale des transports routiers et activités auxiliaires du transport",
    url: "https://www.legifrance.gouv.fr/affichIDCC.do?idConvention=KALICONT000005635624",
    date_publi: "1950-12-21",
    texte_de_base: "KALITEXT000005678893",
    effectif: 679524,
  },
  {
    id: "KALICONT000005635085",
    num: "2216",
    shortTitle: "Commerce de détail et de gros à prédominance alimentaire",
    title: "Convention collective nationale du commerce de détail et de gros à prédominance alimentaire",
    url: "https://www.legifrance.gouv.fr/affichIDCC.do?idConvention=KALICONT000005635085",
    date_publi: "2001-07-12",
    texte_de_base: "KALITEXT000005640939",
    effectif: 689830,
  },
  {
    id: "KALICONT000005635534",
    num: "1979",
    shortTitle: "Hôtels, cafés, restaurants",
    title: "Convention collective nationale des hôtels, cafés, restaurants (HCR)",
    url: "https://www.legifrance.gouv.fr/affichIDCC.do?idConvention=KALICONT000005635534",
    date_publi: "1997-12-07",
    texte_de_base: "KALITEXT000005670044",
    effectif: 580085,
  },
  {
    id: "KALICONT000005635191",
    num: "1090",
    shortTitle: "Services de l'automobile",
    title: "Convention collective nationale des services de l'automobile",
    url: "https://www.legifrance.gouv.fr/affichIDCC.do?idConvention=KALICONT000005635191",
    date_publi: "1981-04-01",
    texte_de_base: "KALITEXT000005685156",
    effectif: 422715,
  },
  {
    id: "KALICONT000005635407",
    num: "0413",
    shortTitle: "Handicapés : établissements et services pour les personnes inadaptées et handicapées",
    title: "Convention collective nationale de travail des établissements et services pour personnes inadaptées et handicapées",
    url: "https://www.legifrance.gouv.fr/affichIDCC.do?idConvention=KALICONT000005635407",
    date_publi: "1976-09-15",
    texte_de_base: "KALITEXT000022192697",
    effectif: 430195,
  },
  {
    id: "KALICONT000005635405",
    num: "1351",
    shortTitle: "Entreprises de prévention et de sécurité",
    title: "Convention collective nationale des entreprises de prévention et de sécurité",
    url: "https://www.legifrance.gouv.fr/affichIDCC.do?idConvention=KALICONT000005635405",
    date_publi: "1985-08-01",
    texte_de_base: "KALITEXT000005680914",
    effectif: 160768,
  },
  {
    id: "KALICONT000005635813",
    num: "2264",
    shortTitle: "Hospitalisation privée",
    title: "Convention collective nationale de l'hospitalisation privée",
    url: "https://www.legifrance.gouv.fr/affichIDCC.do?idConvention=KALICONT000005635813",
    date_publi: "2002-04-18",
    texte_de_base: "KALITEXT000005658770",
    effectif: 272286,
  },
  {
    id: "KALICONT000025805800",
    num: "2941",
    shortTitle: "Aide, accompagnement, soins et services à domicile (BAD)",
    title: "Convention collective nationale de la branche de l'aide, de l'accompagnement, des soins et des services à domicile",
    url: "https://www.legifrance.gouv.fr/affichIDCC.do?idConvention=KALICONT000025805800",
    date_publi: "2010-05-21",
    texte_de_base: "KALITEXT000025805457",
    effectif: 203690,
  },
  {
    id: "KALICONT000005635596",
    num: "1501",
    shortTitle: "Restauration rapide",
    title: "Convention collective nationale de la restauration rapide",
    url: "https://www.legifrance.gouv.fr/affichIDCC.do?idConvention=KALICONT000005635596",
    date_publi: "1988-05-18",
    texte_de_base: "KALITEXT000005672325",
    effectif: 171010,
  },
  {
    id: "KALICONT000005635528",
    num: "1996",
    shortTitle: "Pharmacie d'officine",
    title: "Convention collective nationale de la pharmacie d'officine",
    url: "https://www.legifrance.gouv.fr/affichIDCC.do?idConvention=KALICONT000005635528",
    date_publi: "1998-09-08",
    texte_de_base: "KALITEXT000005671152",
    effectif: 119196,
  },
];

const state = {
  conventions: [],
  filtered: [],
  selectedId: null,
  activeFilter: "all",
  sortMode: "relevance",
  currentQuery: "",
};

const notesStorageKey = "convention-radar-notes";

const elements = {
  conventionCount: document.querySelector("#convention-count"),
  statusBadge: document.querySelector("#status-badge"),
  searchInput: document.querySelector("#search-input"),
  sortSelect: document.querySelector("#sort-select"),
  clearSearch: document.querySelector("#clear-search"),
  searchPresets: document.querySelector("#search-presets"),
  searchSuggestions: document.querySelector("#search-suggestions"),
  resultsCount: document.querySelector("#results-count"),
  resultsHint: document.querySelector("#results-hint"),
  list: document.querySelector("#convention-list"),
  quickFilters: document.querySelector("#quick-filters"),
  emptyState: document.querySelector("#empty-state"),
  detailView: document.querySelector("#detail-view"),
  detailIdcc: document.querySelector("#detail-idcc"),
  detailTitle: document.querySelector("#detail-title"),
  detailShortTitle: document.querySelector("#detail-short-title"),
  detailLink: document.querySelector("#detail-link"),
  detailNum: document.querySelector("#detail-num"),
  detailDate: document.querySelector("#detail-date"),
  detailEffectif: document.querySelector("#detail-effectif"),
  detailTexteBase: document.querySelector("#detail-texte-base"),
  profileSummary: document.querySelector("#profile-summary"),
  profileActivities: document.querySelector("#profile-activities"),
  profileAliases: document.querySelector("#profile-aliases"),
  profileSourceNote: document.querySelector("#profile-source-note"),
  checklist: document.querySelector("#checklist"),
  noteForm: document.querySelector("#note-form"),
  noteType: document.querySelector("#note-type"),
  noteText: document.querySelector("#note-text"),
  notesList: document.querySelector("#notes-list"),
  sourcesList: document.querySelector("#sources-list"),
  copySummary: document.querySelector("#copy-summary"),
};

const formatter = new Intl.NumberFormat("fr-FR");

init();

async function init() {
  renderSources();
  renderSearchPresets();
  renderQuickFilters();
  bindEvents();
  await loadConventions();
}

function bindEvents() {
  elements.searchInput.addEventListener("input", handleSearchInput);
  elements.searchInput.addEventListener("keydown", handleSearchKeyboard);
  elements.sortSelect.addEventListener("change", () => {
    state.sortMode = elements.sortSelect.value;
    applyFilters();
  });
  elements.clearSearch.addEventListener("click", clearSearch);

  elements.noteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const selectedConvention = getSelectedConvention();
    const text = elements.noteText.value.trim();

    if (!selectedConvention || !text) {
      return;
    }

    const notes = getSavedNotes();
    const currentNotes = notes[selectedConvention.id] ?? [];
    const nextNote = {
      id: generateId(),
      type: elements.noteType.value,
      text,
      createdAt: new Date().toISOString(),
    };

    notes[selectedConvention.id] = [nextNote, ...currentNotes];
    saveNotes(notes);
    elements.noteText.value = "";
    renderNotes(selectedConvention.id);
  });

  elements.notesList.addEventListener("click", (event) => {
    const deleteButton = event.target.closest("[data-delete-id]");
    if (!deleteButton) {
      return;
    }

    const selectedConvention = getSelectedConvention();
    if (!selectedConvention) {
      return;
    }

    const notes = getSavedNotes();
    notes[selectedConvention.id] = (notes[selectedConvention.id] ?? []).filter(
      (note) => note.id !== deleteButton.dataset.deleteId,
    );
    saveNotes(notes);
    renderNotes(selectedConvention.id);
  });

  elements.copySummary.addEventListener("click", async () => {
    const selectedConvention = getSelectedConvention();
    if (!selectedConvention) {
      return;
    }

    const lines = [
      `${selectedConvention.shortTitle || selectedConvention.title}`,
      `IDCC : ${selectedConvention.num}`,
      `Lien officiel : ${selectedConvention.url}`,
      "",
      "Checklist de vigilance :",
      ...verifiedChecklist.map((item) => `- ${item.title} : ${item.description}`),
    ];

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      elements.copySummary.textContent = "Résumé copié";
      window.setTimeout(() => {
        elements.copySummary.textContent = "Copier le résumé";
      }, 1800);
    } catch {
      elements.copySummary.textContent = "Copie impossible";
      window.setTimeout(() => {
        elements.copySummary.textContent = "Copier le résumé";
      }, 1800);
    }
  });
}

async function loadConventions() {
  setStatus("Chargement des conventions...");

  try {
    const response = await fetch(DATA_SOURCE_URL, { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const payload = await response.json();
    state.conventions = normalizeConventions(payload);
    setStatus("Données chargées");
  } catch {
    state.conventions = normalizeConventions(fallbackConventions);
    setStatus("Mode secours");
  }

  elements.conventionCount.textContent = formatter.format(state.conventions.length);
  state.selectedId = state.conventions[0]?.id ?? null;
  applyFilters();
}

function normalizeConventions(items) {
  return items
    .filter((item) => item && item.id && item.url && item.num)
    .map((item) => {
      const normalizedNum = String(item.num).padStart(4, "0");
      const title = cleanText(item.title);
      const shortTitle = cleanText(item.shortTitle || item.title);
      const category = inferCategory(`${title} ${shortTitle}`);
      const extraTerms = getExtraTerms({ ...item, title, shortTitle, num: normalizedNum });

      return {
        ...item,
        title,
        shortTitle,
        num: normalizedNum,
        category,
        profile: curatedProfiles[normalizedNum] ?? null,
        extraTerms,
        searchIndex: normalizeValue(`${title} ${shortTitle} ${normalizedNum} ${extraTerms.join(" ")}`),
      };
    })
    .sort((left, right) => {
      const leftEffectif = left.effectif ?? 0;
      const rightEffectif = right.effectif ?? 0;
      return rightEffectif - leftEffectif || left.shortTitle.localeCompare(right.shortTitle, "fr");
    });
}

function applyFilters() {
  const rawQuery = elements.searchInput.value;
  const query = normalizeValue(rawQuery);
  const queryTokens = tokenize(query);
  const expandedTerms = getExpandedTerms(query, queryTokens);

  state.currentQuery = rawQuery.trim();

  const scored = state.conventions
    .filter((item) => matchesQuickFilter(item, state.activeFilter))
    .map((item) => ({
      item,
      score: getSearchScore(item, query, queryTokens, expandedTerms),
    }))
    .filter(({ item, score }) => !query || score > 0 || item.searchIndex.includes(query));

  state.filtered = sortMatches(scored, state.sortMode, query).map(({ item }) => item);

  if (!state.filtered.some((item) => item.id === state.selectedId)) {
    state.selectedId = state.filtered[0]?.id ?? null;
  }

  renderSearchSuggestions(query, state.filtered);
  renderList();
  renderDetails();
}

function sortMatches(scored, sortMode, query) {
  return [...scored].sort((left, right) => {
    if (sortMode === "alpha") {
      return left.item.shortTitle.localeCompare(right.item.shortTitle, "fr");
    }

    if (sortMode === "date") {
      return getDateValue(right.item.date_publi) - getDateValue(left.item.date_publi) || compareByEffectif(left.item, right.item);
    }

    if (sortMode === "effectif") {
      return compareByEffectif(left.item, right.item) || left.item.shortTitle.localeCompare(right.item.shortTitle, "fr");
    }

    if (!query) {
      return compareByEffectif(left.item, right.item) || left.item.shortTitle.localeCompare(right.item.shortTitle, "fr");
    }

    return right.score - left.score || compareByEffectif(left.item, right.item) || left.item.shortTitle.localeCompare(right.item.shortTitle, "fr");
  });
}

function renderList() {
  const visibleItems = state.filtered.slice(0, 80);

  if (visibleItems.length === 0) {
    elements.list.innerHTML = `
      <div class="empty-results">
        <strong>Aucune convention trouvée</strong>
        <p>Essaie un numéro IDCC, un sigle connu comme HCR ou Syntec, ou un secteur comme pharmacie, métallurgie, transport.</p>
      </div>
    `;
  } else {
    elements.list.innerHTML = visibleItems
      .map(
        (item) => `
          <button class="convention-item ${item.id === state.selectedId ? "active" : ""}" type="button" data-id="${item.id}">
            <div class="convention-card-top">
              <h3>${escapeHtml(item.shortTitle)}</h3>
              <span class="category-pill">${escapeHtml(item.category)}</span>
            </div>
            <p>${escapeHtml(item.title)}</p>
            <div class="convention-meta">
              <span class="pill">IDCC ${escapeHtml(item.num)}</span>
              <span class="pill">${formatEffectif(item.effectif)}</span>
              <span class="pill">${escapeHtml(formatDate(item.date_publi))}</span>
            </div>
          </button>
        `,
      )
      .join("");
  }

  elements.resultsCount.textContent = `${formatter.format(state.filtered.length)} résultat${state.filtered.length > 1 ? "s" : ""}`;
  elements.resultsHint.textContent = getResultsHint();

  elements.list.querySelectorAll("[data-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedId = button.dataset.id;
      renderList();
      renderDetails();
    });
  });

  elements.list.querySelector(".convention-item.active")?.scrollIntoView({ block: "nearest" });
}

function renderDetails() {
  const selectedConvention = getSelectedConvention();

  if (!selectedConvention) {
    elements.emptyState.classList.remove("hidden");
    elements.detailView.classList.add("hidden");
    return;
  }

  elements.emptyState.classList.add("hidden");
  elements.detailView.classList.remove("hidden");

  elements.detailIdcc.textContent = `IDCC ${selectedConvention.num}`;
  elements.detailTitle.textContent = selectedConvention.title;
  elements.detailShortTitle.textContent = `${selectedConvention.shortTitle} · ${selectedConvention.category}`;
  elements.detailLink.href = selectedConvention.url;
  elements.detailNum.textContent = selectedConvention.num;
  elements.detailDate.textContent = formatDate(selectedConvention.date_publi);
  elements.detailEffectif.textContent = formatEffectif(selectedConvention.effectif);
  elements.detailTexteBase.textContent = selectedConvention.texte_de_base || "Non précisé";

  const profile = buildConventionProfile(selectedConvention);
  elements.profileSummary.innerHTML = `
    <div class="profile-card">
      <span class="profile-card-label">Champ officiel</span>
      <strong>${escapeHtml(profile.scope)}</strong>
    </div>
    <div class="profile-card">
      <span class="profile-card-label">Libellé complet</span>
      <strong>${escapeHtml(selectedConvention.title)}</strong>
    </div>
    <div class="profile-card">
      <span class="profile-card-label">Famille</span>
      <strong>${escapeHtml(selectedConvention.category)}</strong>
    </div>
  `;
  elements.profileActivities.innerHTML = profile.activities.map(renderProfileTag).join("");
  elements.profileAliases.innerHTML = profile.aliases.map(renderProfileTag).join("");
  elements.profileSourceNote.textContent =
    "Informations concrètes affichées à partir du libellé officiel DILA / Légifrance, de l'IDCC et des termes de recherche ajoutés dans le site.";

  elements.checklist.innerHTML = verifiedChecklist
    .map(
      (item) => `
        <article class="check-item">
          <div class="check-item-header">
            <h4>${escapeHtml(item.title)}</h4>
            <a class="source-inline" href="${item.source.url}" target="_blank" rel="noreferrer">${escapeHtml(item.source.title)}</a>
          </div>
          <p>${escapeHtml(item.description)}</p>
        </article>
      `,
    )
    .join("");

  renderNotes(selectedConvention.id);
}

function renderNotes(conventionId) {
  const notes = getSavedNotes()[conventionId] ?? [];

  elements.notesList.innerHTML = notes
    .map(
      (note) => `
        <article class="note-item">
          <div class="note-actions">
            <div class="note-meta">
              <span class="type-pill" data-type="${escapeHtml(note.type)}">${escapeHtml(note.type)}</span>
              <time datetime="${note.createdAt}">${escapeHtml(formatDateTime(note.createdAt))}</time>
            </div>
            <button class="delete-note" type="button" data-delete-id="${note.id}">Supprimer</button>
          </div>
          <p>${escapeHtml(note.text)}</p>
        </article>
      `,
    )
    .join("");
}

function renderSources() {
  elements.sourcesList.innerHTML = officialSources
    .map(
      (source) => `
        <article class="source-card">
          <h3>${escapeHtml(source.title)}</h3>
          <p>${escapeHtml(source.description)}</p>
          <a href="${source.url}" target="_blank" rel="noreferrer">Ouvrir la source</a>
        </article>
      `,
    )
    .join("");
}

function renderQuickFilters() {
  const filters = [
    { id: "all", label: "Toutes" },
    { id: "top", label: "Très répandues" },
    { id: "services", label: "Services" },
    { id: "commerce", label: "Commerce" },
    { id: "industrie", label: "Industrie" },
    { id: "social", label: "Santé / social" },
    { id: "mobilite", label: "BTP / transport" },
  ];

  elements.quickFilters.innerHTML = filters
    .map(
      (filter) => `
        <button class="filter-chip ${filter.id === state.activeFilter ? "active" : ""}" type="button" data-filter="${filter.id}">
          ${filter.label}
        </button>
      `,
    )
    .join("");

  elements.quickFilters.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeFilter = button.dataset.filter;
      renderQuickFilters();
      applyFilters();
    });
  });
}

function renderSearchPresets() {
  elements.searchPresets.innerHTML = searchPresets
    .map(
      (preset) => `
        <button class="preset-chip" type="button" data-query="${escapeHtml(preset.query)}">
          ${escapeHtml(preset.label)}
        </button>
      `,
    )
    .join("");

  elements.searchPresets.querySelectorAll("[data-query]").forEach((button) => {
    button.addEventListener("click", () => {
      elements.searchInput.value = button.dataset.query;
      applyFilters();
      elements.searchInput.focus();
    });
  });
}

function renderSearchSuggestions(query, matches) {
  if (!query) {
    elements.searchSuggestions.classList.add("hidden");
    elements.searchSuggestions.innerHTML = "";
    return;
  }

  const suggestions = [];
  const seen = new Set();

  searchPresets.forEach((preset) => {
    const normalizedPreset = normalizeValue(preset.query);
    if ((normalizedPreset.includes(query) || query.includes(normalizedPreset)) && !seen.has(preset.query)) {
      seen.add(preset.query);
      suggestions.push(preset.query);
    }
  });

  matches.slice(0, 5).forEach((item) => {
    if (!seen.has(item.num)) {
      seen.add(item.num);
      suggestions.push(item.num);
    }

    const words = [item.shortTitle, item.category];
    words.forEach((word) => {
      const candidate = cleanText(word);
      if (candidate && !seen.has(candidate) && normalizeValue(candidate) !== query) {
        seen.add(candidate);
        suggestions.push(candidate);
      }
    });
  });

  const limitedSuggestions = suggestions.slice(0, 6);

  if (limitedSuggestions.length === 0) {
    elements.searchSuggestions.classList.add("hidden");
    elements.searchSuggestions.innerHTML = "";
    return;
  }

  elements.searchSuggestions.classList.remove("hidden");
  elements.searchSuggestions.innerHTML = `
    <span class="search-suggestions-label">Suggestions</span>
    ${limitedSuggestions
      .map(
        (suggestion) => `
          <button class="suggestion-chip" type="button" data-suggestion="${escapeHtml(suggestion)}">
            ${escapeHtml(suggestion)}
          </button>
        `,
      )
      .join("")}
  `;

  elements.searchSuggestions.querySelectorAll("[data-suggestion]").forEach((button) => {
    button.addEventListener("click", () => {
      elements.searchInput.value = button.dataset.suggestion;
      applyFilters();
      elements.searchInput.focus();
    });
  });
}

function handleSearchInput() {
  applyFilters();
}

function handleSearchKeyboard(event) {
  if (state.filtered.length === 0) {
    return;
  }

  const currentIndex = state.filtered.findIndex((item) => item.id === state.selectedId);

  if (event.key === "ArrowDown") {
    event.preventDefault();
    const nextIndex = Math.min(currentIndex + 1, state.filtered.length - 1);
    state.selectedId = state.filtered[nextIndex].id;
    renderList();
    renderDetails();
  }

  if (event.key === "ArrowUp") {
    event.preventDefault();
    const nextIndex = Math.max(currentIndex - 1, 0);
    state.selectedId = state.filtered[nextIndex].id;
    renderList();
    renderDetails();
  }

  if (event.key === "Enter" && currentIndex === -1) {
    event.preventDefault();
    state.selectedId = state.filtered[0].id;
    renderList();
    renderDetails();
  }
}

function clearSearch() {
  elements.searchInput.value = "";
  state.sortMode = "relevance";
  elements.sortSelect.value = "relevance";
  applyFilters();
  elements.searchInput.focus();
}

function setStatus(label) {
  elements.statusBadge.textContent = label;
}

function getSelectedConvention() {
  return state.conventions.find((item) => item.id === state.selectedId) ?? null;
}

function getSearchScore(item, query, queryTokens, expandedTerms) {
  if (!query) {
    return item.effectif ?? 0;
  }

  const normalizedTitle = normalizeValue(item.title);
  const normalizedShortTitle = normalizeValue(item.shortTitle);
  const normalizedNum = normalizeValue(item.num);
  let score = 0;

  if (normalizedNum === query) {
    score += 4000;
  } else if (normalizedNum.includes(query)) {
    score += 1800;
  }

  if (normalizedShortTitle === query) {
    score += 3200;
  } else if (normalizedShortTitle.startsWith(query)) {
    score += 2200;
  } else if (normalizedShortTitle.includes(query)) {
    score += 1400;
  }

  if (normalizedTitle === query) {
    score += 2400;
  } else if (normalizedTitle.startsWith(query)) {
    score += 1500;
  } else if (normalizedTitle.includes(query)) {
    score += 900;
  }

  queryTokens.forEach((token) => {
    if (normalizedShortTitle.includes(token)) {
      score += 320;
    }

    if (normalizedTitle.includes(token)) {
      score += 180;
    }

    if (item.searchIndex.includes(token)) {
      score += 120;
    }
  });

  expandedTerms.forEach((term) => {
    if (term && term !== query && item.searchIndex.includes(term)) {
      score += 70;
    }
  });

  score += Math.min((item.effectif ?? 0) / 10000, 90);

  return score;
}

function getExpandedTerms(query, queryTokens) {
  if (!query) {
    return [...queryTokens];
  }

  const terms = new Set(queryTokens);

  searchAliases.forEach(([, values]) => {
    const normalizedValues = values.map((value) => normalizeValue(value));
    const aliasMatches = normalizedValues.some(
      (value) => value === query || query.includes(value) || value.includes(query) || queryTokens.includes(value),
    );

    if (aliasMatches) {
      normalizedValues.forEach((value) => terms.add(value));
    }
  });

  return [...terms];
}

function matchesQuickFilter(item, filter) {
  const haystack = item.searchIndex;

  if (filter === "top") {
    return (item.effectif ?? 0) >= 150000;
  }

  if (filter === "services") {
    return /service|sante|hospital|formation|bureau|conseil|securite|banque|immobilier|domicile|animation/.test(haystack);
  }

  if (filter === "commerce") {
    return /commerce|vente|detail|gros|alimentaire|habillement|officine|bricolage|restauration/.test(haystack);
  }

  if (filter === "industrie") {
    return /industrie|metallurgie|chimique|plasturgie|automobile|agroalimentaire|pharmaceutique/.test(haystack);
  }

  if (filter === "social") {
    return /sante|soins|social|handicap|hospital|domicile|cabinets medicaux|hospitalisation/.test(haystack);
  }

  if (filter === "mobilite") {
    return /transport|travaux publics|batiment|automobile|aerien/.test(haystack);
  }

  return true;
}

function inferCategory(text) {
  const value = normalizeValue(text);

  if (/sante|soins|social|hospital|pharmacie|cabinets medicaux|domicile|handicap/.test(value)) {
    return "Santé / social";
  }

  if (/commerce|vente|detail|gros|alimentaire|habillement|bricolage|restauration/.test(value)) {
    return "Commerce / distribution";
  }

  if (/metallurgie|chimique|plasturgie|industrie|pharmaceutique/.test(value)) {
    return "Industrie";
  }

  if (/transport|automobile|travaux publics|batiment|aerien/.test(value)) {
    return "Mobilité / BTP";
  }

  return "Services";
}

function getExtraTerms(item) {
  const terms = new Set([item.category, item.num]);
  const normalizedText = normalizeValue(`${item.title} ${item.shortTitle} ${item.num}`);

  searchAliases.forEach(([, values]) => {
    const normalizedValues = values.map((value) => normalizeValue(value));
    if (normalizedValues.some((value) => normalizedText.includes(value) || value === normalizeValue(item.num))) {
      normalizedValues.forEach((value) => terms.add(value));
    }
  });

  return [...terms];
}

function buildConventionProfile(convention) {
  const profile = convention.profile;
  const fallbackActivities = extractActivitiesFromLabel(convention.shortTitle || convention.title);
  const fallbackAliases = [...new Set([convention.num, convention.shortTitle, convention.category].filter(Boolean))];

  return {
    scope: profile?.scope || convention.shortTitle || convention.title,
    activities: [...new Set((profile?.activities?.length ? profile.activities : fallbackActivities).filter(Boolean))].slice(0, 10),
    aliases: [...new Set((profile?.aliases?.length ? profile.aliases : fallbackAliases).filter(Boolean))].slice(0, 10),
  };
}

function extractActivitiesFromLabel(label) {
  return cleanText(label)
    .replace(/[()]/g, ",")
    .replace(/[:/]/g, ",")
    .split(",")
    .map((part) => cleanText(part))
    .filter((part) => part.length >= 3)
    .slice(0, 10);
}

function renderProfileTag(value) {
  return `<span class="profile-tag">${escapeHtml(value)}</span>`;
}

function getResultsHint() {
  if (!state.currentQuery) {
    return "Astuce : tape un sigle, un secteur ou un numéro IDCC. Tu peux naviguer avec les flèches du clavier.";
  }

  if (state.filtered.length > 80) {
    return "Affichage limité aux 80 premiers résultats. Ajoute un mot clé ou un IDCC pour viser plus juste.";
  }

  if (state.filtered.length === 0) {
    return "Aucun résultat exact. Essaie un terme voisin, un sigle connu ou passe par les suggestions.";
  }

  return "La recherche privilégie le nom, le sigle, le secteur et le numéro IDCC.";
}

function compareByEffectif(left, right) {
  return (right.effectif ?? 0) - (left.effectif ?? 0);
}

function getSavedNotes() {
  try {
    return JSON.parse(localStorage.getItem(notesStorageKey) ?? "{}");
  } catch {
    return {};
  }
}

function saveNotes(notes) {
  localStorage.setItem(notesStorageKey, JSON.stringify(notes));
}

function generateId() {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }

  return `note-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function tokenize(value) {
  return normalizeValue(value)
    .split(/[\s,;/()-]+/)
    .map((token) => token.trim())
    .filter(Boolean);
}

function cleanText(value) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim();
}

function formatDate(value) {
  if (!value) {
    return "Non précisée";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatDateTime(value) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function formatEffectif(value) {
  if (!value) {
    return "Effectif non communiqué";
  }

  return `${formatter.format(value)} salariés`;
}

function getDateValue(value) {
  if (!value) {
    return 0;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? 0 : date.getTime();
}

function normalizeValue(value) {
  return cleanText(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
