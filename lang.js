// English / French switch.
// The English text lives in index.html. FR maps each English text to its French version:
// if you edit a sentence in index.html, edit the matching line here too.
// Open the site with ?lang=fr or ?lang=en to link to one language directly.
(() => {
  const CV = { en: "assets/Skander_Rekik_CV_2026.pdf", fr: "assets/Skander_Rekik_CV_2026_FR.pdf" };

  const META = {
    en: { title: document.title, desc: document.querySelector('meta[name="description"]').content },
    fr: {
      title: "Skander Rekik — Ingénieur Full Stack & IA",
      desc: "Skander Rekik, ingénieur Full Stack & IA à Tunis. Je crée des logiciels qui lisent les documents : carnets de soins, ordonnances manuscrites, CV.",
    },
  };

  const FR = {
    // Menu
    "Work": "Projets",
    "Experience": "Expérience",
    "About": "À propos",

    // Hero
    "Skander Rekik — Full Stack &amp; AI Engineer": "Skander Rekik — Ingénieur Full Stack &amp; IA",
    "I build software": "Je crée des logiciels",
    "that reads the": "qui lisent la",
    '<mark class="hl">paperwork</mark> nobody': '<mark class="hl">paperasse</mark> que personne',
    "wants to <em>type.</em>": "ne veut <em>saisir.</em>",
    "Software engineer from Tunis, graduated 2026 with highest distinction. I work across the whole stack: Angular and Spring Boot on one side, OCR, computer vision and NLP models on the other. Lately: insurance booklets, handwritten prescriptions and CVs.":
      "Ingénieur en génie logiciel à Tunis, diplômé en 2026 avec la mention Très Bien. Je travaille sur toute la chaîne : Angular et Spring Boot d'un côté, OCR, vision par ordinateur et modèles NLP de l'autre. Dernièrement : carnets de soins, ordonnances manuscrites et CV.",
    "See the work": "Voir les projets",
    "fig. 1 — what my extractor does, minus the 100 DPI noise. Sample data.": "fig. 1 — ce que fait mon extracteur, sans le bruit des scans 100 DPI. Données fictives.",

    // Key numbers
    "lab requests in the dataset behind my prescription reader": "demandes d'analyses dans le jeu de données de mon lecteur d'ordonnances",
    "job–candidate pairs used to fine-tune TalentMatcher's NLP model": "paires emploi-candidat pour le fine-tuning du modèle NLP de TalentMatcher",
    "years of part-time work alongside my degree": "ans de travail à temps partiel pendant mes études",
    "highest distinction, Software Engineering, Université Sesame 2026": "mention au diplôme d'ingénieur en génie logiciel, Université Sesame 2026",

    // Work
    "Selected work": "Projets choisis",
    "Three projects I'd happily walk you through in an interview. Real data, measured results.": "Trois projets que je vous présenterai volontiers en entretien. Données réelles, résultats mesurés.",

    "Health-insurance booklet reader": "Lecteur de carnets CNAM",
    "Medical labs in Tunisia retype every patient's CNAM booklet by hand. The only input is a <strong>100 DPI scan</strong>: faint ink, stamps over the text, pages turned sideways, two different printings of the form. I built the pipeline that turns that scan into clean, checked fields.":
      "En Tunisie, les laboratoires d'analyses ressaisissent à la main le carnet CNAM de chaque patient. La seule source est un <strong>scan à 100 DPI</strong> : encre pâle, tampons sur le texte, pages de travers, deux versions imprimées du carnet. J'ai construit le pipeline qui transforme ce scan en champs propres et vérifiés.",
    "<b>Align</b> the scan to a reference with feature matching, retrying rotated versions when the fit is weak": "<b>Aligner</b> le scan sur une référence par appariement de points clés, en essayant d'autres rotations si le résultat est faible",
    "<b>Detect the layout</b> and cut each field from the raw image, so text off the card frame isn't lost": "<b>Détecter la mise en page</b> et découper chaque champ dans l'image brute, pour ne pas perdre le texte hors cadre",
    "<b>Erase the printed form</b> with a blank template and keep only typed ink": "<b>Effacer le formulaire imprimé</b> grâce à un modèle vierge et ne garder que le texte tapé",
    "<b>Read each word four ways</b> and vote, then fix dates, IDs and names with a dictionary. Every correction is flagged.": "<b>Lire chaque mot de quatre façons</b> et voter, puis corriger dates, identifiants et noms avec un dictionnaire. Chaque correction est signalée.",
    "<b>Fine-tune the OCR model</b> on real crops plus synthetic text that mimics the scan damage": "<b>Affiner le modèle OCR</b> sur des extraits réels et du texte synthétique qui imite les défauts des scans",
    "<b>Serve it</b> as a FastAPI endpoint, plus a small labelling tool to review results": "<b>L'exposer</b> via une API FastAPI, avec un petit outil d'annotation pour vérifier les résultats",
    "Fields read exactly right, on a held-out test set": "Champs lus sans aucune erreur, sur un jeu de test séparé",
    "Clear scans": "Scans lisibles",
    "Damaged scans": "Scans dégradés",
    "61% → <b>80%</b>": "61 % → <b>80 %</b>",
    "23% → <b>54%</b>": "23 % → <b>54 %</b>",
    "OCR model accuracy on its validation words went from 40% to 88.5% after fine-tuning. About 5 seconds per card, on CPU.": "Sur les mots de validation, la précision du modèle OCR est passée de 40 % à 88,5 % après fine-tuning. Environ 5 secondes par carnet, sur CPU.",

    "Handwritten prescription reader": "Lecteur d'ordonnances manuscrites",
    "PyTorch · EfficientNet · CTC handwriting model · RapidOCR": "PyTorch · EfficientNet · modèle d'écriture CTC · RapidOCR",
    "illustration · sample prescription, real codes": "illustration · ordonnance fictive, codes réels",
    "Doctors' handwriting, three labs, and a 4 GB laptop GPU. The goal: look at a prescription and pre-fill the analyses the lab will register, plus who the doctor and patient are. Everything runs <strong>offline</strong>, because it's health data.":
      "Des écritures de médecins, trois laboratoires et un GPU de portable de 4 Go. Le but : regarder une ordonnance et pré-remplir les analyses que le laboratoire va enregistrer, ainsi que le médecin et le patient. Tout fonctionne <strong>hors ligne</strong>, car ce sont des données de santé.",
    "Collected <b>25,788</b> requests from the labs' servers through a strictly <b>read-only</b> client: certificate pinning, and downloads moved to the night so the labs are never slowed down":
      "Collecte de <b>25 788</b> demandes depuis les serveurs des laboratoires avec un client strictement en <b>lecture seule</b> : certificat épinglé et téléchargements déplacés la nuit pour ne pas ralentir les laboratoires",
    "An off-the-shelf vision-language model found under 25% of the analyses, so I trained my own: an EfficientNet <b>region model</b> that also shows <i>where</i> on the page it saw each analysis":
      "Un modèle vision-langage prêt à l'emploi trouvait moins de 25 % des analyses. J'ai donc entraîné le mien : un <b>modèle par régions</b> EfficientNet qui montre aussi <i>où</i> il a vu chaque analyse sur la page",
    "An orientation model turns sideways scans upright: <b>198/199</b> correct": "Un modèle d'orientation redresse les scans tournés : <b>198/199</b> corrects",
    "OCR plus rules identifies the doctor, <b>including doctors it has never seen</b>, and my own CTC line reader reads patient names": "L'OCR et des règles identifient le médecin, <b>même s'il n'a jamais été vu</b>, et mon propre lecteur de lignes CTC lit les noms des patients",
    "A review web page to confirm or correct each suggestion": "Une page web de vérification pour confirmer ou corriger chaque suggestion",
    "F1 score on 2,000 held-out requests (first three-lab model: 0.78)": "score F1 sur 2 000 demandes de test (premier modèle à trois laboratoires : 0,78)",
    "doctors correctly identified, best lab": "des médecins bien identifiés, meilleur laboratoire",
    "precision of suggested analyses": "de précision sur les analyses suggérées",

    "Graduation project at ARABSOFT, 2026": "Projet de fin d'études chez ARABSOFT, 2026",
    "A recruitment platform that ranks candidates for a job offer by meaning, not by keyword. It compares each profile with the offer and gives the pair a match score.":
      "Une plateforme de recrutement qui classe les candidats selon le sens, et non les mots-clés. Elle compare chaque profil à l'offre et attribue un score de correspondance.",
    "Job offer": "Offre d'emploi",
    "Backend engineer, Spring Boot, microservices, Oracle": "Ingénieur backend, Spring Boot, microservices, Oracle",
    "Candidate": "Candidat",
    "3 yrs Java, REST APIs, Docker, PL/SQL": "3 ans de Java, API REST, Docker, PL/SQL",
    "illustration · sample pair": "illustration · exemple fictif",
    "Three-tier architecture: Angular front end, Spring Boot and Oracle for the business side, a FastAPI and MongoDB service for the AI": "Architecture 3-tiers : frontend Angular, Spring Boot et Oracle pour le métier, service FastAPI et MongoDB pour l'IA",
    "Fine-tuned <b>MiniLM-L6-v2</b> on 93,759 job–candidate pairs (Pearson 0.767)": "Fine-tuning de <b>MiniLM-L6-v2</b> sur 93 759 paires emploi-candidat (Pearson 0,767)",
    "Wrote the LinkedIn scraper that collected the data (Selenium, BeautifulSoup)": "Développement du scraper LinkedIn qui a collecté les données (Selenium, BeautifulSoup)",
    "HR dashboard in English, French and Arabic": "Tableau de bord RH en anglais, français et arabe",

    "Also built": "Autres réalisations",
    "Meal-ordering platform at TALAN": "Plateforme de commande de repas chez TALAN",
    "ESP32 sensors for agricultural monitoring": "Capteurs ESP32 pour le suivi agricole",
    "ESP32 · IoT · web dashboard": "ESP32 · IoT · interface web",
    "Study": "Études",
    "AI Business Model Canvas generator": "Générateur de Business Model Canvas par IA",
    "E-commerce website, agile team": "Site e-commerce, équipe agile",
    "Award": "Prix",
    "1st Prize, Entrepreneurship Project Challenge": "1er Prix, Challenge Projets d'Entreprendre",
    "sustainable agriculture · pitch": "agriculture durable · pitch",

    // Experience
    "Now working on applied AI, after several internships and a part-time job alongside my studies.": "Aujourd'hui dans l'IA appliquée, après plusieurs stages et un emploi à temps partiel pendant mes études.",
    "Jul 2026 – Present": "Juil. 2026 – Présent",
    'AI Engineer <span class="at">Leaders Solutions</span>': 'Ingénieur IA <span class="at">Leaders Solutions</span>',
    "Building the two document readers shown above: CNAM insurance booklets and handwritten prescriptions, from the OCR and vision models to the API and review screens.":
      "Développement des deux lecteurs de documents présentés plus haut, carnets CNAM et ordonnances manuscrites : des modèles d'OCR et de vision à l'API et aux écrans de vérification.",
    "Feb – Jul 2026": "Fév. – Juil. 2026",
    'Full Stack &amp; AI Engineer <span class="at">ARABSOFT</span>': 'Ingénieur Full Stack &amp; IA <span class="at">ARABSOFT</span>',
    "Graduation project: designed and built TalentMatcher end to end, from the scraper and the NLP model to the Angular dashboard.": "Projet de fin d'études : conception et développement de TalentMatcher de bout en bout, du scraper et du modèle NLP au tableau de bord Angular.",
    'IT Consultant, part-time <span class="at">Leaders Solutions</span>': 'Consultant IT, temps partiel <span class="at">Leaders Solutions</span>',
    "Development and support of the Dynamic Labs software, network installation and cabling, and day-to-day help for users.": "Développement et support du logiciel Dynamic Labs, installation et câblage réseau, assistance quotidienne aux utilisateurs.",
    "Jul – Sep 2025": "Juil. – Sept. 2025",
    'Full Stack Developer <span class="at">TALAN Tunisia Consulting</span>': 'Développeur Full Stack <span class="at">TALAN Tunisie Consulting</span>',
    "Employee meal-ordering platform with Angular, PrimeNG, Spring Boot and PostgreSQL, plus a Chart.js dashboard for the admin side.": "Plateforme de commande de repas pour les employés avec Angular, PrimeNG, Spring Boot et PostgreSQL, et un tableau de bord Chart.js côté administration.",
    "Jun – Jul 2025": "Juin – Juil. 2025",
    'IoT Engineer <span class="at">Université Sesame</span>': 'Ingénieur IoT <span class="at">Université Sesame</span>',
    "ESP32 proof of concept collecting environmental data in real time, with a web page to follow it.": "Preuve de concept ESP32 qui collecte des données environnementales en temps réel, avec une page web pour les suivre.",
    "Jul – Aug 2024": "Juil. – Août 2024",
    'Full Stack Developer <span class="at">ARABSOFT</span>': 'Développeur Full Stack <span class="at">ARABSOFT</span>',
    "Angular front end and J2EE services. Specs, testing and bug fixing with the team.": "Frontend Angular et services J2EE. Spécifications, tests et correction de bugs avec l'équipe.",

    // About
    "that's me ↑": "c'est moi ↑",
    "I like problems where the data is messy and the result has to be right. A wrong digit on an insurance ID or a missed blood test isn't a small bug for the person at the counter.":
      "J'aime les problèmes où les données sont désordonnées et où le résultat doit être juste. Un chiffre faux sur un identifiant d'assuré ou une analyse oubliée, ce n'est pas un petit bug pour la personne au guichet.",
    "So I measure everything. I keep a test set that the models never see, and I only keep a change if it improves the score. When a model isn't sure, it says so and a person checks. I'm just as comfortable building the boring, solid parts: Spring Boot services, Oracle schemas, Angular screens, Docker.":
      "Alors je mesure tout. Je garde un jeu de test que les modèles ne voient jamais, et je ne conserve un changement que s'il améliore le score. Quand un modèle n'est pas sûr, il le dit et une personne vérifie. Je suis tout aussi à l'aise avec les parties moins spectaculaires mais solides : services Spring Boot, schémas Oracle, écrans Angular, Docker.",
    "Languages": "Langages",
    "Front end": "Frontend",
    "Back end": "Backend",
    "AI &amp; data": "IA &amp; data",
    "PyTorch, OCR, computer vision, NLP, Sentence Transformers, fine-tuning, scraping": "PyTorch, OCR, vision par ordinateur, NLP, Sentence Transformers, fine-tuning, scraping",
    "Databases": "Bases de données",
    "Spoken": "Langues",
    "French, English (fluent)": "Français, anglais (courant)",

    // Contact
    "Hiring for full stack<br>or <em>applied AI?</em>": "Vous recrutez en full stack<br>ou en <em>IA appliquée ?</em>",
    "Tell me about the role or the project. The quickest way to reach me is email.": "Parlez-moi du poste ou du projet. Le plus rapide pour me joindre est l'e-mail.",
    "click to copy": "cliquer pour copier",
    "copied ✓": "copié ✓",
    "Download my CV": "Télécharger mon CV",
    "Tunis, Tunisia": "Tunis, Tunisie",
    "Back to top ↑": "Haut de page ↑",
  };

  // French spacing: keep ":", "?", "%" and thousands attached to what precedes them
  const nbsp = (s) => s.replace(/ (?=[:;?!%])/g, "\u00a0").replace(/(\d) (?=\d{3}\b)/g, "$1\u00a0");
  const norm = (s) => s.replace(/\s+/g, " ").trim();

  // Collect the translatable elements once, outermost first
  const items = [];
  document.querySelectorAll("header *, main *, footer *").forEach((el) => {
    if (items.some((i) => i.el.contains(el))) return;
    const key = norm(el.innerHTML);
    if (Object.hasOwn(FR, key)) items.push({ el, en: el.innerHTML, fr: nbsp(FR[key]) });
  });

  let lang = "en";
  const buttons = document.querySelectorAll("[data-lang]");

  const apply = (next) => {
    lang = next;
    document.documentElement.lang = lang;
    document.title = META[lang].title;
    document.querySelector('meta[name="description"]').content = META[lang].desc;
    items.forEach((i) => { i.el.innerHTML = i[lang]; });
    document.querySelectorAll("[data-cv]").forEach((a) => { a.href = CV[lang]; });
    buttons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    document.dispatchEvent(new Event("langchange"));
  };

  buttons.forEach((b) => b.addEventListener("click", () => {
    try { localStorage.setItem("lang", b.dataset.lang); } catch {}
    // a ?lang= in the address would win over this choice on reload
    const u = new URL(location.href);
    if (u.searchParams.has("lang")) { u.searchParams.set("lang", b.dataset.lang); history.replaceState(null, "", u); }
    apply(b.dataset.lang);
  }));

  // Used by main.js
  window.i18n = { get lang() { return lang; }, t: (s) => (lang === "fr" && FR[s]) || s };

  // First visit: ?lang= in the address, then the saved choice, then the browser language
  const ok = (l) => (l === "fr" || l === "en" ? l : null);
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch {}
  apply(ok(new URLSearchParams(location.search).get("lang")) || ok(saved) || ((navigator.language || "").toLowerCase().startsWith("fr") ? "fr" : "en"));
})();
