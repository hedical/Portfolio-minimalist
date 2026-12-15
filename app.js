{
// Projects, in the order of the article. y = timeline column (null = undated).
// cat: before | model | giants | usage | bench
const P = [
  { id: 'glitch', name: 'Glitch', y: 2019, when: { fr: '2019', en: '2019' }, cat: 'before', st: 'paused',
    tags: ['Bubble', 'No-code', { fr: 'Communauté', en: 'Community' }],
    fr: { p: "Des tournois d'e-sport inter-entreprises pour fédérer PME, ETI et grands groupes dans une association, et créer du lien autrement que par le sport.", l: "Base de données, low-code avec Bubble, vente auprès des RH, animation de communauté, création d'entreprise.", w: "Mon départ à l'étranger. Pas un échec du concept, un échec de calendrier.", n: "Le seul projet de la liste que j'ai envie de relancer tel quel." },
    en: { p: 'Inter-company e-sports tournaments, bringing SMEs, mid-caps and large groups together in an association to build ties other than through sport.', l: 'Databases, low-code with Bubble, selling to HR, community management, starting a company.', w: 'I moved abroad. Not a failure of the concept, a failure of timing.', n: "The only project on this list I'd relaunch as is." } },
  { id: 'familean', name: 'Familean', url: 'https://familean.vercel.app/', y: 2025, when: { fr: 'mi-2025', en: 'mid-2025' }, cat: 'model',
    tags: ['LLM', { fr: 'Recherche web', en: 'Web search' }, 'Perplexity Sonar', 'Vercel'],
    fr: { p: 'Une newsletter personnalisée pour chaque famille : sorties, démarches, rappels, adaptés à la situation de chacun, pour alléger la charge mentale.', l: "Les limites réelles des LLM en recherche web : API SERP, Perplexity Sonar, recherche intégrée de Google et d'OpenAI, testées et comparées.", w: 'La valeur est réelle mais difficile à vendre à une famille, et se rémunérer auprès de partenaires suppose une audience massive dès le départ.', n: 'Le revendre à un acteur qui a déjà cette audience et un modèle fondé sur les partenaires.' },
    en: { p: 'A personalised newsletter for every family: outings, paperwork, reminders, tailored to each household to lighten the mental load.', l: "The real limits of LLMs for web search: SERP APIs, Perplexity Sonar, Google's and OpenAI's built-in search, tested side by side.", w: 'The value is real but hard to sell to a family, and earning from partners needs a huge audience from day one.', n: 'Sell it to a player that already has the audience and a partner-based model.' } },
  { id: 'spotysafe', name: 'SpotySafe', y: 2025, when: { fr: 'fin 2025', en: 'late 2025' }, cat: 'model',
    tags: ['Vision', { fr: 'Vidéo temps réel', en: 'Real-time video' }, { fr: 'Rapports structurés', en: 'Structured reports' }],
    fr: { p: 'Filmer un établissement recevant du public et obtenir, à partir de la vidéo, un rapport de conformité simple et rapide à exploiter.', l: "Traitement vidéo et charge serveur, injection d'informations par un modèle de vision dans une vidéo en cours d'enregistrement, tâches en temps réel, rapports structurés.", w: "Chaque type d'établissement a ses contraintes, ses interlocuteurs et sa logique d'achat. Aucun modèle économique unique ne tenait.", n: "Le réintégrer dans mon entreprise, dont le contrôle de conformité est le cœur de métier." },
    en: { p: 'Film a public venue and get a simple, quick-to-use compliance report from the video.', l: 'Video processing and server load, a vision model writing information into a video while it is being recorded, real-time jobs, structured reports.', w: 'Every type of venue has its own constraints, contacts and buying logic. No single business model held up.', n: 'Bring it back into my company, where compliance inspection is the core business.' } },
  { id: 'simulateur', name: { fr: 'Simulateur politique', en: 'Policy simulator' }, url: 'https://hedical.github.io/livepages/la%20fabrique/fbq.html', y: 2026, when: { fr: 'début 2026', en: 'early 2026' }, cat: 'model',
    tags: [{ fr: 'Chaînes LLM', en: 'LLM chains' }, 'Personas', 'MCP', 'data.gouv'],
    fr: { p: 'Avec La Fabrique de nos réconciliations : un workflow qui analyse une idée politique sous tous ses angles, notée par quinze « ministères » simulés et comparée à ce que font les autres pays.', l: 'Chaînes de LLM, contextes très larges, recherche approfondie, personas IA et MCP connectés aux données publiques de data.gouv.', w: "Chaque analyse consomme énormément de tokens, et l'outil n'a d'impact qu'ouvert au plus grand nombre. Plus il réussit, plus il coûte.", n: 'Un usage restreint, pour aider à concevoir des politiques publiques.' },
    en: { p: 'With La Fabrique de nos réconciliations: a workflow that examines a policy idea from every angle, scored by fifteen simulated “ministries” and compared with what other countries do.', l: 'LLM chains, very large contexts, deep research, AI personas and MCP servers wired to French open data (data.gouv).', w: 'Each analysis burns a huge number of tokens, and the tool only matters if it is open to everyone. The more it succeeds, the more it costs.', n: 'Restricted use, to help design public policy.' } },
  { id: 'rocket', name: 'Rocket League Helper', y: 2026, when: { fr: 'sept. 2026', en: 'Sept. 2026' }, cat: 'model',
    tags: [{ fr: 'Parsing binaire', en: 'Binary parsing' }, '3D'],
    fr: { p: 'Charger le replay de son match et retrouver automatiquement les moments clés (défenses ratées, attaques avortées) pour progresser.', l: "Parsing d'un format binaire propriétaire et visualisation 3D d'un match à partir des données brutes.", w: "Le service n'est utile qu'avec une large base de replays dès le premier jour. L'œuf et la poule.", n: 'Un partenariat avec une plateforme qui possède déjà ces données, comme ballchasing.com.' },
    en: { p: 'Upload a match replay and automatically find the key moments (missed saves, failed attacks) to improve.', l: 'Parsing a proprietary binary format and rendering a match in 3D from raw data.', w: "It's only useful with a large replay base from day one. Chicken and egg.", n: 'Partner with a platform that already holds the data, such as ballchasing.com.' } },
  { id: 'dreamforge', name: 'DreamForge', url: 'https://www.dreamforge.fr/', y: 2024, when: { fr: 'début 2024', en: 'early 2024' }, cat: 'giants', cash: true,
    tags: [{ fr: "Génération d'images", en: 'Image generation' }, { fr: 'Musique', en: 'Music' }, 'Stripe'],
    fr: { p: 'La forge des rêves pour enfants : des histoires illustrées et mises en musique, générées sur mesure.', l: "Génération d'images, chaînes LLM pour produire un document complet, R&D en génération musicale. Et un vrai parcours client : paiement Stripe, support… et <span class=cash>70 € de ventes</span>, le seul chiffre d'affaires de la liste.", w: 'Le sujet est devenu grand public en quelques mois, avec des solutions gratuites chez Suno ou Google, et la dépendance à des services tiers rendait le système instable.', n: 'Le fondre dans une offre plus large et éducative : histoire, musique, narration vocale, animation.' },
    en: { p: 'A dream forge for children: illustrated stories set to music, generated to order.', l: 'Image generation, LLM chains that produce a complete document, music-generation R&D. And a real customer journey: Stripe payments, support… and <span class=cash>€70 in sales</span>, the only revenue on the list.', w: 'The topic went mainstream within months, with free options from Suno or Google, and relying on ever-changing third-party services made the system unstable.', n: 'Fold it into a broader educational offer: story, music, voice narration, animation.' } },
  { id: 'templ8', name: 'Templ8', url: 'https://templ8-ten.vercel.app/', y: 2025, when: { fr: 'début 2025', en: 'early 2025' }, cat: 'giants',
    tags: ['Mistral OCR', 'VLM', 'Bounding boxes'],
    fr: { p: 'Un réplicateur de documents : à partir d\'un PDF, identifier la trame, les images et la mise en page pour reproduire fidèlement de nouveaux documents.', l: "OCR de Mistral et annotation d'images, modèles vision-langage et bounding boxes, pipeline de stockage d'images, un format proche d'un design system pour décrire un document.", w: 'Des générations difficiles à stabiliser, des documents peu éditables, et une fonctionnalité désormais native dans ChatGPT et Claude.', n: "Rien d'identifié. Parfois, il faut savoir laisser partir." },
    en: { p: 'A document replicator: from a PDF, identify the structure, images and layout to faithfully produce new documents.', l: 'Mistral OCR and image annotation, vision-language models and bounding boxes, an image storage pipeline, a design-system-like format to describe a document.', w: 'Outputs were hard to stabilise, documents hard to edit, and the feature is now built into ChatGPT and Claude.', n: 'Nothing planned. Sometimes you have to let go.' } },
  { id: 'capteurs', name: { fr: 'Capteurs de machine à laver', en: 'Washing-machine sensors' }, y: 2026, when: { fr: '2026', en: '2026' }, cat: 'giants',
    tags: ['Arduino', { fr: 'Capteurs', en: 'Sensors' }, { fr: 'Soudure', en: 'Soldering' }],
    fr: { p: 'Des capteurs de vibration sur les machines et un affichage LED dans la pièce de vie pour savoir quand le cycle est terminé.', l: 'Arduino, capteurs, branchements et soudure. Mon premier vrai projet matériel.', w: 'Trop de solutions existantes, et moins chères.', n: 'Une version avec une prise connectée, plus simple et plus fiable, affichée sur un écran de bureau.' },
    en: { p: 'Vibration sensors on the machines and an LED display in the living room to know when the cycle is done.', l: 'Arduino, sensors, wiring and soldering. My first real hardware project.', w: 'Too many existing solutions, and cheaper ones.', n: 'A smart-plug version, simpler and more reliable, shown on a desk screen.' } },
  { id: 'airglasses', name: 'AirGlasses Report', y: 2026, when: { fr: '2026', en: '2026' }, cat: 'usage',
    tags: [{ fr: 'Lunettes Blackship', en: 'Blackship glasses' }, 'HeyCyan', 'Hermes Agent', 'FolderSync', 'Firmware'],
    fr: { p: "Prendre photos et notes vocales avec des lunettes connectées Blackship, couplées à l'application HeyCyan, pendant une visite de chantier : un agent Hermes Agent hébergé sur un serveur les traite et renvoie le rapport à la sortie.", l: "Synchronisation sécurisée d'un dossier entre le téléphone et un serveur avec FolderSync (en SFTP), déploiement et sécurisation d'un agent Hermes Agent sur un serveur, piloté depuis Telegram, modification du firmware d'un appareil.", w: "L'interaction reste peu intuitive (il faut cliquer sur les lunettes) et le gain face au téléphone est trop faible. La technologie fonctionne, l'expérience pas encore.", n: "Retravailler l'UX, puis le réintégrer dans mon entreprise, où les visites de chantier sont quotidiennes." },
    en: { p: 'Take photos and voice notes with Blackship smart glasses, paired with the HeyCyan app, during a site visit: a Hermes Agent hosted on a server processes them and sends the report back on the way out.', l: "Secure folder sync between the phone and a server with FolderSync (over SFTP), deploying and hardening a Hermes Agent on a server, driven from Telegram, modifying a device's firmware.", w: "The interaction is still clumsy (you have to tap the glasses) and the gain over a phone is too small. The tech works; the experience doesn't yet.", n: 'Rework the UX, then bring it into my company, where site visits happen every day.' } },
  { id: 'evieden', name: 'Evieden', url: 'https://evieden.com/', y: 2026, when: { fr: 'en cours', en: 'ongoing' }, cat: 'bench', st: 'live',
    tags: [{ fr: 'Agendas', en: 'Calendars' }, 'Reporting', { fr: 'Impression', en: 'Printing' }],
    fr: { p: "L'organisation des lieux de vie médico-sociaux et la réduction de la charge mentale des équipes.", l: "Alimenter par l'IA des vues très classiques comme les agendas, exploiter les données pour simplifier le quotidien et le reporting, gérer l'impression de documents, bien moins triviale qu'il n'y paraît.", w: 'Une population peu digitalisée, un écosystème complexe et une réglementation lourde.' },
    en: { p: 'Organising residential care facilities and easing the mental load on their teams.', l: 'Using AI to feed very classic views like calendars, using data to simplify daily work and reporting, and handling document printing, far less trivial than it looks.', w: 'A user base with little digital habit, a complex ecosystem and heavy regulation.' } },
  { id: 'airboard', name: 'Airboard', y: 2026, when: { fr: 'sept. 2026', en: 'Sept. 2026' }, cat: 'bench', st: 'live',
    tags: [{ fr: 'Voix', en: 'Voice' }, { fr: 'Modèle dans le navigateur', en: 'In-browser model' }, 'SVG'],
    fr: { p: 'Un tableau blanc interactif qui structure les idées en temps réel pendant un brainstorm, à la voix.', l: "Traitement vocal en temps réel par paquets avec un modèle chargé localement dans le navigateur, génération d'images et de SVG par API.", w: 'La consommation de tokens.', n: "Probablement l'open source." },
    en: { p: 'An interactive whiteboard that structures ideas in real time during a brainstorm, by voice.', l: 'Real-time chunked speech processing with a model running locally in the browser, image and SVG generation via API.', w: 'Token consumption.', n: 'Probably open source.' } },
  { id: 'anonymi', name: 'Anonymi', y: 2026, when: { fr: 'en cours', en: 'ongoing' }, cat: 'bench', st: 'live',
    tags: ['BERT', 'NER', { fr: 'Local ou API', en: 'Local or API' }],
    fr: { p: 'Un anonymiseur de documents à utiliser avant tout passage dans un LLM, pour éviter les fuites de données, en local ou par API.', l: "Les modèles de type BERT et la conception d'algorithmes de détection d'informations sensibles.", w: "Pour l'instant, pas grand-chose.", n: 'L\'intégrer dans les processus RH et finance des entreprises.' },
    en: { p: 'A document anonymiser to run before anything goes into an LLM, to prevent data leaks, locally or via API.', l: 'BERT-type models and designing algorithms that detect sensitive information.', w: 'So far, not much.', n: "Build it into companies' HR and finance processes." } },
  { id: 'hedoria', name: 'Maison Hedoria', y: 2026, when: { fr: '2026', en: '2026' }, cat: 'bench', st: 'live',
    tags: ['Hermes Agent', { fr: 'Agents', en: 'Agents' }, 'Bot', 'CRM'],
    fr: { p: 'Un orchestrateur et back-office IA pour conseillers en gestion de patrimoine : demandes clients, préparation des documents, CRM, évaluation des produits financiers et immobiliers.', l: "Piloter un agent Hermes Agent (open source, Nous Research) depuis un chat d'équipe, via un bot hébergé sur un serveur, et lui déléguer une identité numérique complète : messagerie, agenda, drive, base de données, Slack, Discord, plateformes métier." },
    en: { p: 'An AI orchestrator and back office for wealth-management advisers: client requests, document preparation, CRM, assessment of financial and real-estate products.', l: 'Driving a Hermes Agent (open source, by Nous Research) from a team chat through a server-hosted bot, and delegating it a full digital identity: email, calendar, drive, database, Slack, Discord, business platforms.' } },
  { id: 'screen', name: 'Multi-Agent Screen', y: 2026, when: { fr: '2026', en: '2026' }, cat: 'bench', st: 'live', works: true,
    tags: ['Corsair Xeneon Edge', { fr: 'Widgets iCUE', en: 'iCUE widgets' }, 'Claude Code', 'Codex'],
    fr: { p: "Un écran de bureau Corsair Xeneon Edge qui affiche en permanence l'état de tous mes agents de code (Codex, Claude Code), pour être notifié au bon moment au lieu d'oublier une tâche ou d'attendre devant.", l: "Le fonctionnement des fichiers de session locaux de ces outils et la création de widgets iCUE pour l'écran.", w: 'Ça marche, à quelques désynchronisations près.', n: "Le publier sur le store de Corsair, et équiper les équipes de mon entreprise." },
    en: { p: 'A Corsair Xeneon Edge desk screen that always shows the status of all my coding agents (Codex, Claude Code), so I get notified at the right time instead of forgetting a task or waiting in front of it.', l: "How these tools' local session files work, and building iCUE widgets for the screen.", w: 'It works, give or take a few sync glitches.', n: "Publish it on Corsair's store and equip my company's teams." } },
  { id: 'liveslides', name: 'LiveSlides', y: 2026, when: { fr: 'oct. 2026', en: 'Oct. 2026' }, cat: 'bench', st: 'live',
    tags: ['Whisper', { fr: 'LLM réalisateur', en: 'LLM director' }, { fr: "Génération d'images", en: 'Image generation' }, { fr: 'Coût en direct', en: 'Live cost' }],
    fr: { p: "L'orateur parle, l'écran suit : à partir d'un simple ordre du jour, les slides et leurs images se génèrent en temps réel pendant la présentation.", l: "La transcription locale par morceaux avec Whisper, un LLM « réalisateur » qui décide de garder, d'affiner ou de changer la slide, la génération d'images à la volée, et un compteur de coût en direct avec budget plafond.", w: "La latence et le coût des images en direct : il a fallu des garde-fous pour que l'écran reste stable et que la dépense ne dérape pas." },
    en: { p: 'The speaker talks, the screen follows: starting from a plain agenda, slides and their images are generated in real time during the talk.', l: 'Chunked local transcription with Whisper, an LLM “director” that decides whether to keep, refine or replace the slide, on-the-fly image generation, and a live cost meter with a budget cap.', w: 'The latency and cost of live images: it took guardrails to keep the screen stable and spending under control.' } },
  { id: 'studio', name: { fr: 'Studio virtuel multicaméra', en: 'Virtual multicam studio' }, y: 2026, when: { fr: 'oct. 2026', en: 'Oct. 2026' }, cat: 'bench', st: 'live',
    tags: [{ fr: 'Génération vidéo', en: 'Video generation' }, 'ffmpeg', { fr: 'Transcription mot à mot', en: 'Word-level transcription' }, { fr: 'Montage automatique', en: 'Auto-editing' }],
    fr: { p: "À partir d'une seule prise filmée face caméra, générer par IA des angles supplémentaires (de dos, en plongée, en orbite) et monter automatiquement une vidéo multicaméra, sous-titres et habillage compris.", l: "La génération vidéo par API, la transcription mot à mot recalée sur les vraies pauses, le montage automatique (inserts sur les mots clés et les reprises de parole), les sous-titres karaoké et l'habillage graphique.", w: "Rester crédible et honnête : les angles générés ne montrent jamais le visage, qui reste toujours celui de la vraie prise." },
    en: { p: 'From a single take filmed facing the camera, generate extra camera angles with AI (from behind, from above, orbiting) and automatically edit a multicam video, subtitles and graphics included.', l: 'Video generation through an API, word-level transcription realigned on the real pauses, automatic editing (cutaways on keywords and when speech resumes), karaoke subtitles and graphics.', w: 'Staying credible and honest: the generated angles never show the face, which always comes from the real take.' } },
  { id: 'handgrab', name: 'Hand Grab', y: 2026, when: { fr: 'déc. 2026', en: 'Dec. 2026' }, cat: 'bench', st: 'live',
    tags: ['MediaPipe', { fr: 'Suivi de la main', en: 'Hand tracking' }, 'Win32', 'GoPro', { fr: 'Mesure de latence', en: 'Latency measurement' }],
    fr: { p: "Attraper une fenêtre d'un pincement des doigts et la faire glisser d'un écran à l'autre, sans toucher la souris, filmé par une webcam ou une GoPro. À terme, la tête et le regard désigneront la fenêtre visée sur mes trois écrans.", l: "Le suivi de la main en local, le pilotage des fenêtres par l'API Windows, le lissage d'un signal qui tremble, la lecture directe du flux vidéo d'une GoPro branchée en USB. Et surtout mesurer la latence au lieu de la deviner : en corrélant le mouvement filmé par deux caméras, j'ai trouvé le réglage du décodeur qui la fait passer de 625 à 125 ms.", w: "Le regard : avec une seule webcam, la précision suffit pour viser une fenêtre, pas un bouton. Et la caméra doit voir les mains sans qu'un écran les cache.", n: "Choisir l'écran par l'orientation de la tête, puis la zone par le regard, calé sur les dimensions exactes de mon bureau." },
    en: { p: 'Grab a window with a finger pinch and slide it from one screen to another without touching the mouse, filmed by a webcam or a GoPro. Eventually, head and gaze will pick the target window across my three screens.', l: "Local hand tracking, driving windows through the Windows API, smoothing a jittery signal, reading a USB-connected GoPro's video stream directly. Above all, measuring latency instead of guessing it: by correlating the motion filmed by two cameras, I found the decoder setting that cuts it from 625 to 125 ms.", w: 'Gaze: with a single webcam, accuracy is enough to pick a window, not a button. And the camera has to see the hands without a screen in the way.', n: 'Pick the screen from head orientation, then the area from gaze, calibrated on the exact dimensions of my desk.' } }
];

const CATS = [
  { k: 'bench', fr: "Toujours sur l'établi", en: 'Still on the workbench', dfr: '', den: '' },
  { k: 'model', fr: 'Le mur du modèle économique', en: 'The business-model wall', dfr: "La cause la plus fréquente et la plus instructive : le service fonctionne, les utilisateurs l'apprécient, mais personne ne sait qui paie, ni combien.", den: 'The most common cause, and the most instructive: the service works, users like it, but nobody knows who pays, or how much.' },
  { k: 'giants', fr: "Rattrapé par les géants, ou par l'existant", en: 'Overtaken by the giants, or by what already exists', dfr: "Le problème était bien identifié, mais d'autres l'ont résolu plus vite, gratuitement ou nativement.", den: 'The problem was real, but others solved it faster, for free or natively.' },
  { k: 'usage', fr: "Quand l'usage ne suit pas", en: "When usage doesn't follow", dfr: '', den: '' },
  { k: 'before', fr: "Avant 2023 : quand une idée coûtait cher", en: 'Before 2023: when an idea was expensive', dfr: "Des mois de construction, du no-code pour compenser l'absence de développeurs, un vrai pari personnel. Tout ce qui suit a été construit à une autre vitesse.", den: 'Months of building, no-code to make up for having no developers, a real personal bet. Everything after was built at another speed.' }
];

// Nine data formats from the article, each mapped to the projects that tamed it
const FMT = [
  { fr: 'Pages web', en: 'Web pages', ids: ['familean', 'simulateur'] },
  { fr: 'Images', en: 'Images', ids: ['dreamforge', 'templ8', 'airboard', 'liveslides'] },
  { fr: 'PDF', en: 'PDF', ids: ['templ8'] },
  { fr: 'Vidéo', en: 'Video', ids: ['spotysafe', 'airglasses', 'studio', 'handgrab'] },
  { fr: 'Voix', en: 'Voice', ids: ['airboard', 'liveslides', 'studio'] },
  { fr: 'Fichiers binaires', en: 'Binary files', ids: ['rocket'] },
  { fr: 'Signaux de capteurs', en: 'Sensor signals', ids: ['capteurs'] },
  { fr: 'Documents sensibles', en: 'Sensitive documents', ids: ['anonymi'] },
  { fr: 'Bases métier', en: 'Business databases', ids: ['glitch', 'evieden', 'hedoria'] }
];

// Work projects, anonymised: no client, internal tool name or company figure
const ROLE = {
  lead: { fr: 'Je porte', en: 'I lead' },
  co: { fr: 'Je co-porte', en: 'I co-lead' },
  spec: { fr: 'Je spécifie et teste', en: 'I specify and test' },
  build: { fr: 'Je construis', en: 'I build' },
  help: { fr: 'Je contribue', en: 'I contribute' }
};
const PRO = [
  { r: 'lead', fr: { t: 'Un produit IA de conformité réglementaire', p: "Confronter cahiers des charges, plans et études thermiques aux référentiels techniques, avec un chat expert et une API. Il équipe les applications internes et des clients externes : je fixe la feuille de route avec les développeurs, mesure la fiabilité et prépare la commercialisation." },
    en: { t: 'A regulatory-compliance AI product', p: 'Checking specifications, drawings and thermal studies against technical standards, with an expert chat and an API. It powers internal apps and external clients: I set the roadmap with the developers, measure reliability and prepare the commercial launch.' },
    tags: [{ fr: 'Produit', en: 'Product' }, { fr: 'Chat expert', en: 'Expert chat' }, 'API', { fr: 'Tarification', en: 'Pricing' }] },
  { r: 'lead', fr: { t: "L'ingénieur augmenté, de bout en bout", p: "Tester l'IA sur la totalité des tâches d'un responsable de mission, sur une affaire réelle, et mesurer le gain net, temps de relecture et de correction compris." },
    en: { t: 'The augmented engineer, end to end', p: "Testing AI on every task of a project engineer, on a real job, and measuring the net gain once review and correction time is counted." },
    tags: ['Agents', { fr: 'Mémoire des affaires', en: 'Project memory' }, { fr: 'Mesure du gain', en: 'Gain measurement' }] },
  { r: 'lead', fr: { t: 'Un corpus réglementaire exploitable par l\'IA', p: 'Rendre normes et guides techniques interrogeables par les assistants : par des partenariats quand c\'est possible, par des guides internes sinon, dans le respect des droits des éditeurs.' },
    en: { t: 'A regulatory corpus AI can use', p: "Making standards and technical guides queryable by assistants: through partnerships where possible, internal guides otherwise, respecting publishers' rights." },
    tags: ['RAG', { fr: 'Droits d\'usage', en: 'Usage rights' }, { fr: 'Partenariats', en: 'Partnerships' }] },
  { r: 'lead', fr: { t: 'La gouvernance des assistants et des skills', p: 'Administrer les assistants IA du groupe (accès, licences, organisations) et rendre la bibliothèque de skills portable d\'un fournisseur de modèles à l\'autre.' },
    en: { t: 'Governing assistants and skills', p: "Administering the group's AI assistants (access, licences, organisations) and keeping the skills library portable from one model provider to another." },
    tags: [{ fr: 'Gouvernance', en: 'Governance' }, { fr: 'Portabilité', en: 'Portability' }, { fr: 'Sécurité', en: 'Security' }] },
  { r: 'lead', fr: { t: 'Repérer les chantiers à venir', p: 'Une application qui détecte des opportunités de chantier pour des entreprises de construction et leur envoie un récapitulatif périodique.' },
    en: { t: 'Spotting upcoming construction jobs', p: 'An app that detects construction opportunities for building companies and sends them a periodic digest.' },
    tags: [{ fr: 'Veille', en: 'Monitoring' }, 'Digest', { fr: 'Clients externes', en: 'External clients' }] },
  { r: 'co', fr: { t: 'Pilotage et adoption de l\'IA', p: 'Un comité mensuel de pilotage avec indicateurs d\'usage et économiques, et des ateliers IA par métier pour les managers au moment du déploiement des licences.' },
    en: { t: 'Steering and adoption', p: 'A monthly steering committee with usage and economic metrics, and AI workshops by trade for managers when licences were rolled out.' },
    tags: ['KPIs', { fr: 'Ateliers', en: 'Workshops' }, { fr: 'Conduite du changement', en: 'Change management' }] },
  { r: 'spec', fr: { t: 'Des assistants dans les logiciels métier', p: 'Analyse de cahiers des charges, d\'études thermiques, de plans de coordination sécurité : des modules IA intégrés aux outils des contrôleurs et des coordonnateurs, spécifiés à partir des retours du terrain.' },
    en: { t: 'Assistants inside business software', p: "Analysing specifications, thermal studies and safety-coordination plans: AI features built into inspectors' and coordinators' tools, specified from field feedback." },
    tags: [{ fr: 'Spécifications', en: 'Specs' }, { fr: 'Tests terrain', en: 'Field testing' }, 'UX'] },
  { r: 'build', fr: { t: 'Brancher les assistants sur le système d\'information', p: 'Des connecteurs MCP vers les logiciels métier, la GED de chantier, le CRM, les outils RH et le support, avec un aperçu sans effet et une validation explicite avant toute écriture.' },
    en: { t: 'Wiring assistants into the information system', p: 'MCP connectors to business software, the site document system, the CRM, HR tools and support, with a no-effect preview and explicit approval before anything is written.' },
    tags: ['MCP', 'API', { fr: 'Validation humaine', en: 'Human approval' }] },
  { r: 'help', fr: { t: 'Automatiser les fonctions support', p: 'Qualification automatique des appels d\'offres pour toutes les sociétés du groupe, agent de questions RH et fiabilisation des extractions de paie.' },
    en: { t: 'Automating support functions', p: 'Automatic qualification of tenders for every company in the group, an HR questions agent, and reliable payroll data extraction.' },
    tags: [{ fr: 'Extraction', en: 'Extraction' }, 'Agents', 'RH / HR'] }
];
const PROSKILLS = [
  { fr: { t: 'Produit IA', p: 'Cadrer, prioriser avec les développeurs, mesurer la fiabilité, fixer un prix.' }, en: { t: 'AI product', p: 'Scoping, prioritising with developers, measuring reliability, setting a price.' } },
  { fr: { t: 'Vision par ordinateur', p: 'Détection de pièces et d\'objets sur plans, classification, bounding boxes, jeux de données annotés, bancs d\'essai entre modèles.' }, en: { t: 'Computer vision', p: 'Detecting rooms and objects on drawings, classification, bounding boxes, annotated datasets, model benchmarks.' } },
  { fr: { t: 'Architecture agentique', p: 'Skills, mémoire, outils génériques pilotés par des règles, connecteurs MCP, validation humaine, portabilité entre fournisseurs.' }, en: { t: 'Agent architecture', p: 'Skills, memory, generic tools driven by rules, MCP connectors, human approval, portability across providers.' } },
  { fr: { t: 'Documents et règles techniques', p: 'Lire, extraire et confronter cahiers des charges, normes et rapports ; les rendre interrogeables par RAG ; transformer des textes normatifs en règles vérifiables.' }, en: { t: 'Technical documents and rules', p: 'Reading, extracting and cross-checking specifications, standards and reports; making them searchable through RAG; turning standards into checkable rules.' } },
  { fr: { t: 'Adoption et gouvernance', p: 'Ateliers par métier, ambassadeurs, formation, indicateurs d\'usage ; accès, licences et données sensibles.' }, en: { t: 'Adoption and governance', p: 'Workshops by trade, ambassadors, training, usage metrics; access, licences and sensitive data.' } },
  { fr: { t: 'Mesure de la valeur', p: 'Gain net, coût en tokens, indicateurs économiques, documentation des travaux de R&D.' }, en: { t: 'Measuring value', p: 'Net gain, token cost, economic metrics, documenting R&D work.' } }
];

// Minute Bizz videos live on their own page: minute-bizz.html

// Articles hosted on the site (articles/*.html, built by tools/build_articles.py), grouped by theme
const N = 'articles/';
const ARTICLES = [
  { fr: 'Construction et données', en: 'Construction and data', items: [
    ['Real time data capture on site', 'real-time-data-capture.html'],
    ["Livraison de données à pied d'œuvre", 'livraison-de-donnees.html'] ] },
  { fr: 'Organisation et collaboration', en: 'Organisation and collaboration', items: [
    ["J'ai coulé l'entreprise dans laquelle je travaille en laissant un document traîner sur mon bureau", 'papier-sur-le-bureau.html'],
    ['Faut-il utiliser du papier quand on développe des sujets digitaux ?', 'papier-et-digital.html'],
    ['La collaboration par la pensée', 'collaboration-par-la-pensee.html'],
    ["Les batailles d'opinions en entreprise", 'batailles-d-opinions.html'] ] },
  { fr: 'Transformation et innovation', en: 'Transformation and innovation', items: [
    ['Comment mon projet de transformation digitale est mort ?', 'transformation-digitale-morte.html'],
    ['Méthode de calcul des montants de déploiement (Search & Deploy)', 'search-and-deploy.html'] ] }
];

// 2020 bootcamp projects, descriptions from the previous portfolio
const SHELF = [
  { n: 'Weather Dashboard', img: 'weather2', u: 'https://hedical.github.io/WeatherApp/index.html', g: 'https://github.com/hedical/WeatherApp', tags: 'jQuery · Bootstrap · API', fr: "Un tableau de bord météo minimaliste, alimenté par les API OpenWeather et Unsplash selon la ville saisie.", en: 'A minimalist weather dashboard fed by the OpenWeather and Unsplash APIs for the city you type.' },
  { n: "Lulu's Recipes", img: 'lulu', u: 'https://hedical.github.io/Recipe-App/index.html', g: 'https://github.com/hedical/Recipe-App', tags: 'jQuery · Bootstrap · API', fr: 'Chercher, créer et stocker ses recettes au même endroit. Projet mené à quatre en mai 2020.', en: 'Search, create and store recipes in one place. A four-person project from May 2020.' },
  { n: 'Stock Tracker', img: 'stocktracker', g: 'https://github.com/hedical/StockTracker', tags: 'Node · Express · MySQL', fr: "Suivre ses actions favorites d'une session à l'autre, avec comptes utilisateurs. Projet en équipe de quatre.", en: 'Track your favourite stocks from one session to the next, with user accounts. Team of four.' },
  { n: 'Employee Management CLI', img: 'employeeManagement', g: 'https://github.com/hedical/Employee-Management-System', tags: 'Node · Sequelize · MySQL', fr: 'Un outil en ligne de commande pour gérer rôles, services et collaborateurs.', en: 'A command-line tool to manage roles, departments and employees.' },
  { n: 'README Generator', img: 'ReadmeGen', g: 'https://github.com/hedical/README-Generator', tags: 'Node · Inquirer · Axios', fr: 'Générer un README en répondant à quelques questions, avec la liste de ses dépôts GitHub.', en: 'Generate a README by answering a few questions, with your GitHub repositories listed.' },
  { n: 'Note Taker', img: 'noteTaker', g: 'https://github.com/hedical/Note-Taker', tags: 'Node · Express', fr: 'Prendre, modifier et supprimer des notes, stockées en JSON côté serveur.', en: 'Create, edit and delete notes, stored as JSON on the server.' },
  { n: { fr: 'De la conception à la réalité virtuelle', en: 'From design to virtual reality' }, img: 'aptFenelon', tags: 'SketchUp · Twinmotion · Twilight Render · VR', fr: "Transformer un ancien salon de coiffure en appartement de 60 m² au Havre. Après plusieurs rendus, la maquette 3D texturée se visitait en réalité virtuelle avec un casque Acer Mixed Reality.", en: 'Turning a former hair salon into a 60 m² flat in Le Havre. After several renders, the textured 3D model could be walked through in virtual reality with an Acer Mixed Reality headset.' }
];

const t = o => typeof o === 'string' ? o : `<span class="fr">${o.fr}</span><span class="en">${o.en}</span>`;
const byId = Object.fromEntries(P.map(p => [p.id, p]));
const pin = p => `<a class="pin ${p.st || ''}" href="#p-${p.id}">${t(p.name)}</a>`;

// timeline
const YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
const notes = {
  2021: { c: 'note', fr: "Avant 2023, une idée coûtait des mois, un budget, parfois une équipe.", en: 'Before 2023, an idea cost months, a budget, sometimes a team.' },
  2023: { c: 'note hot', fr: 'Depuis 2023 : une idée le vendredi, un prototype le dimanche.', en: 'Since 2023: an idea on Friday, a prototype by Sunday.' }
};
document.getElementById('frise').innerHTML = YEARS.map(y => {
  const items = P.filter(p => p.y === y);
  const note = notes[y];
  const cls = ['yr', y >= 2023 ? 'after' : '', !items.length && !note ? 'empty' : ''].join(' ');
  return `<div class="${cls}">${note ? `<p class="${note.c}">${t(note)}</p>` : ''}${items.reverse().map(pin).join('')}<span class="y">${y}</span></div>`;
}).join('');

// ledger
const label = (p, k) => {
  if (k === 'l') return p.cat === 'bench' && !p.works ? t({ fr: "Ce que j'apprends", en: "What I'm learning" }) : t({ fr: "Ce que j'ai appris", en: 'What I learned' });
  if (k === 'w') {
    if (p.works) return t({ fr: "Pourquoi ce n'est pas un échec", en: "Why it isn't a failure" });
    if (p.cat === 'bench') return t({ fr: 'Ce qui est difficile', en: "What's hard" });
    if (p.cat === 'before') return t({ fr: "Pourquoi ça s'est arrêté", en: 'Why it stopped' });
    return t({ fr: 'Pourquoi ça a raté', en: 'Why it failed' });
  }
  return t({ fr: 'Et après', en: "What's next" });
};
const state = p => p.st === 'live' ? `<span class="state live">${t({ fr: 'En cours', en: 'Live' })}</span>`
  : p.st === 'paused' ? `<span class="state">${t({ fr: 'En pause', en: 'Paused' })}</span>`
  : `<span class="state">${t({ fr: 'Raté', en: 'Failed' })}</span>`;
const cell = (p, k) => p.fr[k] ? `<div class="cell ${k === 'w' ? 'why' : ''}"><em>${label(p, k)}</em>${t({ fr: p.fr[k], en: p.en[k] })}</div>` : '<div class="cell"></div>';
const entry = p => `<article class="entry" id="p-${p.id}">
  <div class="when">${p.y && p.when.fr !== 'en cours' ? `${p.y}<small>${t(p.when)}</small>` : t(p.when)}${state(p)}</div>
  <div><h4>${p.url ? `<a href="${p.url}">${t(p.name)}</a>` : t(p.name)}</h4><p>${t({ fr: p.fr.p, en: p.en.p })}</p>
  <div class="tags">${p.tags.map(x => `<span>${t(x)}</span>`).join('')}</div></div>
  ${cell(p, 'l')}${cell(p, 'w')}${cell(p, 'n')}</article>`;

let filter = 'all';
const renderLedger = () => {
  document.getElementById('ledger').innerHTML = CATS.filter(c => filter === 'all' || filter === c.k).map(c => {
    const items = P.filter(p => p.cat === c.k);
    return `<div class="group"><h3>${t(c)}</h3>${c.dfr ? `<p>${t({ fr: c.dfr, en: c.den })}</p>` : ''}${items.map(entry).join('')}</div>`;
  }).join('');
  document.querySelectorAll('#filters button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === filter)));
};
const fb = document.getElementById('filters');
fb.innerHTML = [{ k: 'all', fr: 'Tous', en: 'All' }, ...CATS].map(c =>
  `<button type="button" data-k="${c.k}">${t(c)}<b>${c.k === 'all' ? P.length : P.filter(p => p.cat === c.k).length}</b></button>`).join('');
fb.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { filter = b.dataset.k; renderLedger(); } });
renderLedger();

// a timeline or format pin may point at a project hidden by the filter
document.addEventListener('click', e => {
  const a = e.target.closest('a.pin');
  if (a && filter !== 'all') { filter = 'all'; renderLedger(); }
});

// formats
document.getElementById('fmt').innerHTML = FMT.map(f =>
  `<div class="row"><strong>${t(f)}</strong><div>${f.ids.map(id => pin(byId[id])).join('')}</div></div>`).join('');

// work projects and skills
document.getElementById('pro').innerHTML = PRO.map(p => `<article class="${p.r}">
  <span class="role">${t(ROLE[p.r])}</span><h4>${t({ fr: p.fr.t, en: p.en.t })}</h4><p>${t({ fr: p.fr.p, en: p.en.p })}</p>
  <div class="tags">${p.tags.map(x => `<span>${t(x)}</span>`).join('')}</div></article>`).join('');
document.getElementById('proskills').innerHTML = PROSKILLS.map(s =>
  `<div><h3>${t({ fr: s.fr.t, en: s.en.t })}</h3><p>${t({ fr: s.fr.p, en: s.en.p })}</p></div>`).join('');

// early work
document.getElementById('articles').innerHTML = ARTICLES.map(g =>
  `<div><h4>${t(g)}</h4>${g.items.map(([title, slug]) => `<a href="${N + slug}">${title}</a>`).join('')}</div>`).join('');
document.getElementById('n-art').textContent = ARTICLES.reduce((s, g) => s + g.items.length, 0);
document.getElementById('shelf').innerHTML = SHELF.map(s => `<article class="card">
  <img src="assets/img/${s.img}.jpg" alt="${typeof s.n === 'string' ? s.n : s.n.fr}" loading="lazy">
  <h4>${s.u ? `<a href="${s.u}">${t(s.n)}</a>` : t(s.n)}</h4><p>${t(s)}</p>
  <p class="meta">${s.tags}${s.g ? ` · <a href="${s.g}">GitHub</a>` : ''}</p></article>`).join('');

// derived figures
document.getElementById('n-proj').textContent = P.length;
document.querySelectorAll('.nproj').forEach(e => { e.textContent = P.length; });
document.getElementById('n-fmt').textContent = FMT.length;

// language
const root = document.documentElement;
const setLang = l => { root.dataset.l = l; root.lang = l; try { localStorage.setItem('hc-lang', l); } catch (e) {} };
let saved = null;
try { saved = localStorage.getItem('hc-lang'); } catch (e) {}
setLang(saved || ((navigator.language || 'fr').startsWith('fr') ? 'fr' : 'en'));
document.getElementById('lang').addEventListener('click', () => setLang(root.dataset.l === 'fr' ? 'en' : 'fr'));
}
