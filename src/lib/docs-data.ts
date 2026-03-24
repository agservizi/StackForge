export type DocSection = {
  heading: string;
  body: string;
  list?: string[];
};

export type DocPage = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  sections: DocSection[];
  prev?: { title: string; href: string };
  next?: { title: string; href: string };
};

export const docsPages: DocPage[] = [
  // ── Per Iniziare ──────────────────────────────────────────────
  {
    slug: "intro",
    title: "Introduzione a StackForge",
    subtitle: "Scopri cos'è StackForge e come può aiutarti a diventare uno sviluppatore Full Stack.",
    category: "Per Iniziare",
    sections: [
      {
        heading: "Cos'è StackForge?",
        body: "StackForge è una piattaforma di apprendimento pensata per chi vuole diventare uno sviluppatore web Full Stack. Combina corsi video, esercizi pratici, quiz, progetti reali e una roadmap strutturata per guidarti dal primo giorno fino a un livello professionale.",
      },
      {
        heading: "Perché StackForge?",
        body: "Esistono decine di risorse online per imparare a programmare, ma poche offrono un percorso organico dall'inizio alla fine. StackForge nasce per colmare questo gap: non solo teoria, ma pratica immediata, feedback automatico e un sistema di progressione chiaro.",
        list: [
          "Percorso strutturato dal livello base all'avanzato",
          "Esercizi con correzione automatica e feedback",
          "Progetti reali da inserire nel portfolio",
          "Certificati verificabili per ogni tecnologia",
          "Community attiva su Discord e GitHub",
        ],
      },
      {
        heading: "Le tecnologie che trovi su StackForge",
        body: "La piattaforma copre le tecnologie più richieste nel mercato del lavoro moderno:",
        list: [
          "Frontend: HTML, CSS, JavaScript, TypeScript, React, Next.js",
          "Styling: Tailwind CSS, CSS Modules",
          "Backend: Node.js, Express, API REST, GraphQL",
          "Database: PostgreSQL, MongoDB, Prisma, Supabase",
          "DevOps: Git, GitHub, Docker, Vercel, CI/CD",
        ],
      },
      {
        heading: "Come iniziare",
        body: "Se sei nuovo su StackForge, ti consigliamo di seguire questo percorso:",
        list: [
          "1. Crea il tuo account gratuito",
          "2. Esplora la Roadmap per capire il percorso consigliato",
          "3. Inizia con il tuo primo corso",
          "4. Unisciti alla Community su Discord",
        ],
      },
    ],
    next: { title: "Creare il tuo account", href: "/docs/account" },
  },
  {
    slug: "account",
    title: "Creare il tuo account",
    subtitle: "Come registrarsi su StackForge e configurare il profilo.",
    category: "Per Iniziare",
    sections: [
      {
        heading: "Registrazione con email",
        body: "Puoi creare un account StackForge gratuitamente in meno di un minuto. Vai su /register, inserisci il tuo nome, un indirizzo email valido e una password sicura. Riceverai un'email di conferma: clicca il link per attivare l'account.",
      },
      {
        heading: "Accesso con OAuth",
        body: "In alternativa, puoi registrarti con un clic usando il tuo account GitHub o Google. Questa modalità è consigliata perché non richiede di ricordare un'altra password e sfrutta la sicurezza del tuo provider OAuth.",
        list: [
          "Clicca su 'Accedi con GitHub' o 'Accedi con Google'",
          "Autorizza StackForge ad accedere alle informazioni di base del tuo profilo",
          "Il tuo account viene creato automaticamente",
        ],
      },
      {
        heading: "Completare il profilo",
        body: "Dopo la registrazione, ti consigliamo di completare il tuo profilo:",
        list: [
          "Aggiungi una foto profilo",
          "Inserisci una breve bio e il tuo ruolo attuale",
          "Collega i tuoi profili GitHub e LinkedIn",
          "Scegli il tuo livello di partenza (Principiante, Intermedio, Avanzato)",
        ],
      },
      {
        heading: "Problemi con la registrazione?",
        body: "Se non ricevi l'email di conferma, controlla la cartella spam. Se il problema persiste, usa la funzione 'Reinvia email' nella pagina di login oppure contatta il supporto a support@stackforge.dev.",
      },
    ],
    prev: { title: "Introduzione a StackForge", href: "/docs/intro" },
    next: { title: "Il tuo primo corso", href: "/docs/first-course" },
  },
  {
    slug: "first-course",
    title: "Il tuo primo corso",
    subtitle: "Una guida passo passo per iniziare il tuo primo corso su StackForge.",
    category: "Per Iniziare",
    sections: [
      {
        heading: "Scegliere il corso giusto",
        body: "Se non sai da dove iniziare, vai nella sezione Roadmap: ti mostra il percorso consigliato in base al tuo livello. I corsi sono etichettati con difficoltà (Principiante, Intermedio, Avanzato) e prerequisiti chiari.",
      },
      {
        heading: "Iscriversi a un corso",
        body: "Dalla pagina del corso, clicca il pulsante 'Inizia corso'. Per i corsi gratuiti l'accesso è immediato. I corsi premium richiedono un abbonamento attivo. Una volta iscritto, il corso appare nella tua Dashboard.",
      },
      {
        heading: "Come funziona una lezione",
        body: "Ogni lezione è composta da:",
        list: [
          "Video spiegazione (durata media: 10-20 minuti)",
          "Testo con note e approfondimenti",
          "Esempi di codice copiabili",
          "Mini-quiz di verifica al termine",
        ],
      },
      {
        heading: "Salvare i progressi",
        body: "I progressi vengono salvati automaticamente al completamento di ogni lezione. Puoi chiudere il browser e riprendere da dove hai lasciato. Il tuo avanzamento è visibile nella Dashboard e nella pagina del corso.",
      },
      {
        heading: "Completare il corso",
        body: "Al termine di tutte le lezioni, dovrai superare il quiz finale con almeno il 70% di risposte corrette per ottenere il certificato del corso. Puoi ripetere il quiz quante volte vuoi.",
      },
    ],
    prev: { title: "Creare il tuo account", href: "/docs/account" },
    next: { title: "Panoramica della piattaforma", href: "/docs/overview" },
  },
  {
    slug: "overview",
    title: "Panoramica della piattaforma",
    subtitle: "Una mappa completa di tutte le sezioni e funzionalità di StackForge.",
    category: "Per Iniziare",
    sections: [
      {
        heading: "Dashboard",
        body: "La Dashboard è il tuo punto di partenza dopo il login. Mostra i tuoi progressi recenti, i corsi in corso, le attività recenti, il punteggio nella classifica e i badge ottenuti.",
      },
      {
        heading: "Corsi",
        body: "La sezione Corsi raccoglie tutti i contenuti formativi della piattaforma. Puoi filtrare per categoria, livello e tecnologia. I corsi completati vengono segnati con un segno di spunta verde.",
      },
      {
        heading: "Roadmap",
        body: "La Roadmap è un percorso visuale strutturato che ti guida attraverso le tecnologie nell'ordine ottimale di apprendimento. Ogni nodo della roadmap è collegato ai corsi corrispondenti.",
      },
      {
        heading: "Tecnologie",
        body: "La sezione Tecnologie ti permette di esplorare le singole tecnologie (React, TypeScript, Node.js…) e vedere tutti i corsi, esercizi e progetti correlati.",
      },
      {
        heading: "Esercizi",
        body: "Gli Esercizi sono sfide pratiche di coding con editor integrato, test automatici e feedback immediato. Sono categorizzati per difficoltà e argomento.",
      },
      {
        heading: "Progetti",
        body: "I Progetti sono applicazioni reali da costruire seguendo le specifiche fornite. Ogni progetto ha obiettivi chiari, risorse collegate e criteri di valutazione. I progetti completati possono essere aggiunti al tuo portfolio.",
      },
      {
        heading: "Quiz",
        body: "I Quiz ti permettono di verificare le tue conoscenze su argomenti specifici. Alcuni quiz sono collegati ai corsi, altri sono standalone per auto-valutazione.",
      },
      {
        heading: "Certificati",
        body: "Nella sezione Certificati trovi tutti i certificati ottenuti completando i corsi. Ogni certificato ha un ID univoco verificabile e può essere condiviso su LinkedIn.",
      },
      {
        heading: "Profilo e Impostazioni",
        body: "Nel Profilo puoi gestire le tue informazioni personali, vedere le statistiche di apprendimento e i badge. Nelle Impostazioni puoi configurare notifiche, tema, sicurezza e preferenze.",
      },
    ],
    prev: { title: "Il tuo primo corso", href: "/docs/first-course" },
    next: { title: "Come funzionano i corsi", href: "/docs/courses" },
  },

  // ── Corsi e Apprendimento ────────────────────────────────────
  {
    slug: "courses",
    title: "Come funzionano i corsi",
    subtitle: "Struttura, navigazione e tutto quello che c'è da sapere sui corsi StackForge.",
    category: "Corsi e Apprendimento",
    sections: [
      {
        heading: "Struttura di un corso",
        body: "Ogni corso è organizzato in moduli e lezioni. Un corso tipico ha 5-10 moduli, ognuno con 3-8 lezioni. La struttura è visibile nella sidebar durante la fruizione e nella pagina del corso.",
      },
      {
        heading: "Tipi di contenuto",
        body: "Le lezioni possono contenere diversi tipi di contenuto:",
        list: [
          "Video: spiegazioni teoriche e demo pratiche",
          "Testo: approfondimenti, note e trascrizioni",
          "Codice: snippet interattivi con syntax highlighting",
          "Quiz: domande a risposta multipla di verifica",
          "Esercizi: sfide di coding integrate",
        ],
      },
      {
        heading: "Navigazione",
        body: "Puoi navigare tra le lezioni usando i pulsanti Precedente/Successivo, la sidebar laterale o la tastiera (← →). Il progresso viene aggiornato in tempo reale.",
      },
      {
        heading: "Livelli di difficoltà",
        body: "I corsi sono classificati in tre livelli:",
        list: [
          "Principiante: nessun prerequisito, parte dalle basi assolute",
          "Intermedio: richiede conoscenze di base della programmazione web",
          "Avanzato: richiede esperienza pratica con le tecnologie del corso",
        ],
      },
      {
        heading: "Aggiornamenti dei corsi",
        body: "I corsi vengono aggiornati periodicamente per stare al passo con le versioni più recenti delle tecnologie. Quando un corso viene aggiornato, riceverai una notifica e potrai scegliere se ripercorrere le lezioni modificate.",
      },
    ],
    prev: { title: "Panoramica della piattaforma", href: "/docs/overview" },
    next: { title: "Roadmap di apprendimento", href: "/docs/roadmap" },
  },
  {
    slug: "roadmap",
    title: "Roadmap di apprendimento",
    subtitle: "Come usare la Roadmap per seguire un percorso strutturato verso il Full Stack.",
    category: "Corsi e Apprendimento",
    sections: [
      {
        heading: "Cos'è la Roadmap",
        body: "La Roadmap è una mappa visuale interattiva che mostra l'ordine ottimale per imparare le tecnologie del web development. Ogni nodo rappresenta una tecnologia e le frecce indicano le dipendenze (cosa imparare prima di cosa).",
      },
      {
        heading: "Come leggere la Roadmap",
        body: "Ogni nodo della Roadmap ha uno stato visivo:",
        list: [
          "Grigio: non ancora iniziato",
          "Giallo/arancio: in corso",
          "Verde: completato",
          "Blu: consigliato come prossimo passo",
        ],
      },
      {
        heading: "Percorsi disponibili",
        body: "StackForge offre diverse roadmap specializzate:",
        list: [
          "Frontend Developer: HTML → CSS → JavaScript → TypeScript → React → Next.js",
          "Backend Developer: JavaScript → Node.js → Express → Database → API Design",
          "Full Stack Developer: combinazione dei percorsi frontend e backend",
          "DevOps: Git → Docker → CI/CD → Cloud deployment",
        ],
      },
      {
        heading: "Personalizzare il percorso",
        body: "Se hai già esperienza con alcune tecnologie, puoi marcare i nodi come completati manualmente. La Roadmap si adatterà evidenziando i passi successivi più rilevanti per te.",
      },
    ],
    prev: { title: "Come funzionano i corsi", href: "/docs/courses" },
    next: { title: "Certificati e badge", href: "/docs/certificates" },
  },
  {
    slug: "certificates",
    title: "Certificati e badge",
    subtitle: "Come ottenere, verificare e condividere i tuoi certificati StackForge.",
    category: "Corsi e Apprendimento",
    sections: [
      {
        heading: "Come si ottiene un certificato",
        body: "Per ottenere il certificato di un corso devi:",
        list: [
          "Completare tutte le lezioni del corso (100% progress)",
          "Superare il quiz finale con almeno il 70% di risposte corrette",
          "Il certificato viene generato automaticamente e appare nella sezione Certificati",
        ],
      },
      {
        heading: "Verifica dei certificati",
        body: "Ogni certificato ha un ID univoco nel formato SF-XXXX-XXXX. Chiunque può verificare l'autenticità di un certificato visitando /verify e inserendo l'ID. Questo garantisce che i certificati siano verificabili da recruiter e aziende.",
      },
      {
        heading: "Condividere su LinkedIn",
        body: "Dalla pagina del certificato puoi aggiungerlo direttamente al tuo profilo LinkedIn con un clic. I dati del certificato (nome corso, data, ID) vengono pre-compilati automaticamente.",
      },
      {
        heading: "Badge",
        body: "I badge sono riconoscimenti per traguardi specifici, diversi dai certificati di corso:",
        list: [
          "Badge di completamento: primo corso completato, 5 corsi completati, ecc.",
          "Badge di serie: 7 giorni consecutivi di studio",
          "Badge di eccellenza: quiz completati con punteggio perfetto",
          "Badge community: contributi alla community Discord o GitHub",
        ],
      },
    ],
    prev: { title: "Roadmap di apprendimento", href: "/docs/roadmap" },
    next: { title: "Tener traccia dei progressi", href: "/docs/progress" },
  },
  {
    slug: "progress",
    title: "Tener traccia dei progressi",
    subtitle: "Come funziona il sistema di tracking dei progressi su StackForge.",
    category: "Corsi e Apprendimento",
    sections: [
      {
        heading: "Salvataggio automatico",
        body: "Il tuo progresso viene salvato automaticamente ogni volta che completi una lezione, un esercizio o un quiz. Non devi fare nulla di manuale: puoi chiudere il browser in qualsiasi momento e riprendere esattamente da dove ti eri fermato.",
      },
      {
        heading: "Dashboard dei progressi",
        body: "Nella tua Dashboard trovi una panoramica completa:",
        list: [
          "Percentuale di completamento per ogni corso attivo",
          "Numero di esercizi e quiz completati",
          "Ore totali di studio stimate",
          "Grafico di attività settimanale",
          "Posizione nella classifica",
        ],
      },
      {
        heading: "Statistiche per corso",
        body: "Nella pagina di ogni corso puoi vedere nel dettaglio quale lezione hai completato, il risultato degli ultimi quiz e il tempo trascorso su quel corso.",
      },
      {
        heading: "Streak e motivazione",
        body: "StackForge tiene traccia delle tue sessioni quotidiane di studio. Studiare almeno una lezione al giorno mantiene la tua streak attiva. Le streak più lunghe sbloccano badge speciali.",
      },
    ],
    prev: { title: "Certificati e badge", href: "/docs/certificates" },
    next: { title: "Come funzionano gli esercizi", href: "/docs/exercises" },
  },

  // ── Esercizi e Progetti ──────────────────────────────────────
  {
    slug: "exercises",
    title: "Come funzionano gli esercizi",
    subtitle: "Guida completa agli esercizi di coding con feedback automatico.",
    category: "Esercizi e Progetti",
    sections: [
      {
        heading: "Tipologie di esercizi",
        body: "Su StackForge trovi diversi tipi di esercizi:",
        list: [
          "Code completion: completa il codice mancante",
          "Bug fixing: trova e correggi il bug nel codice fornito",
          "From scratch: scrivi la soluzione partendo da zero",
          "Refactoring: migliora il codice esistente rispettando i vincoli",
          "Challenge: problemi algoritmici con test cases",
        ],
      },
      {
        heading: "L'editor integrato",
        body: "Ogni esercizio ha un editor di codice integrato con syntax highlighting, autocompletamento base e accesso ai file di progetto. Puoi eseguire il codice direttamente nel browser senza installare nulla.",
      },
      {
        heading: "Test automatici",
        body: "La soluzione viene verificata da una suite di test automatici. Dopo ogni esecuzione vedi quali test passano (✓) e quali falliscono (✗), con un messaggio di errore che ti aiuta a capire cosa correggere.",
      },
      {
        heading: "Punteggi e difficoltà",
        body: "Gli esercizi sono classificati per difficoltà (Facile, Medio, Difficile) e assegnano punti XP proporzionali. I punti contribuiscono alla tua posizione nella classifica.",
      },
      {
        heading: "Soluzioni e hint",
        body: "Se sei bloccato puoi richiedere un hint (suggerimento) che non rivela la soluzione ma ti indirizza nella direzione giusta. La soluzione completa è disponibile solo dopo aver completato l'esercizio o aver esaurito i tentativi.",
      },
    ],
    prev: { title: "Tener traccia dei progressi", href: "/docs/progress" },
    next: { title: "Ambienti di codice", href: "/docs/code-env" },
  },
  {
    slug: "code-env",
    title: "Ambienti di codice",
    subtitle: "Come è strutturato l'ambiente di esecuzione del codice su StackForge.",
    category: "Esercizi e Progetti",
    sections: [
      {
        heading: "Esecuzione nel browser",
        body: "Il codice viene eseguito direttamente nel browser tramite un ambiente sandbox sicuro. Non è necessario installare Node.js, npm o qualsiasi altro tool sul tuo computer.",
      },
      {
        heading: "Tecnologie supportate",
        body: "L'ambiente supporta le principali tecnologie web:",
        list: [
          "JavaScript (ES2024+)",
          "TypeScript (con compilazione on-the-fly)",
          "HTML e CSS",
          "React (con JSX)",
          "Node.js simulato per esercizi backend",
        ],
      },
      {
        heading: "Struttura dei file",
        body: "Ogni esercizio ha una struttura di file predefinita. Puoi navigare tra i file usando l'explorer a sinistra dell'editor. Alcuni file sono readonly (test, configurazioni), altri sono editabili.",
      },
      {
        heading: "Limitazioni dell'ambiente",
        body: "L'ambiente sandbox ha alcune limitazioni rispetto a un ambiente locale:",
        list: [
          "Nessun accesso al filesystem reale del computer",
          "Connessioni di rete limitate (solo API mock per gli esercizi)",
          "Tempo di esecuzione massimo: 10 secondi per test run",
          "Memoria massima: 256MB",
        ],
      },
      {
        heading: "Lavorare in locale",
        body: "Per i progetti avanzati è consigliabile lavorare in locale con il tuo editor preferito. Ogni progetto ha istruzioni dettagliate per il setup locale con git clone, npm install e le variabili d'ambiente necessarie.",
      },
    ],
    prev: { title: "Come funzionano gli esercizi", href: "/docs/exercises" },
    next: { title: "Progetti pratici", href: "/docs/projects" },
  },
  {
    slug: "projects",
    title: "Progetti pratici",
    subtitle: "Come funzionano i progetti reali e come aggiungerli al tuo portfolio.",
    category: "Esercizi e Progetti",
    sections: [
      {
        heading: "Cosa sono i progetti",
        body: "I progetti sono applicazioni complete da costruire seguendo specifiche reali, simili a quelle che riceveresti in un ambiente di lavoro. Ogni progetto produce qualcosa di concreto che puoi mostrare nel portfolio.",
      },
      {
        heading: "Struttura di un progetto",
        body: "Ogni progetto include:",
        list: [
          "Brief: descrizione dell'applicazione e obiettivi",
          "Requisiti funzionali: cosa deve fare l'app",
          "Requisiti tecnici: tecnologie e vincoli da rispettare",
          "Design mockup (per i progetti frontend)",
          "Risorse collegate: corsi ed esercizi preparatori",
          "Criteri di valutazione: come viene giudicata la soluzione",
        ],
      },
      {
        heading: "Livelli di difficoltà",
        body: "I progetti sono classificati in tre livelli:",
        list: [
          "Starter: app semplici con 1-2 tecnologie (es. landing page, to-do list)",
          "Intermedio: app con state management, API calls e routing (es. dashboard, e-commerce)",
          "Avanzato: full stack con auth, database e deploy (es. SaaS, CMS)",
        ],
      },
      {
        heading: "Consegnare un progetto",
        body: "Al termine del progetto puoi inviare il link al repository GitHub o all'app deployata. La piattaforma verifica automaticamente i requisiti tecnici di base. Puoi anche richiedere una code review da parte dei mentor della community.",
      },
    ],
    prev: { title: "Ambienti di codice", href: "/docs/code-env" },
    next: { title: "Inviare soluzioni", href: "/docs/submit" },
  },
  {
    slug: "submit",
    title: "Inviare soluzioni",
    subtitle: "Come consegnare esercizi e progetti e cosa aspettarsi dopo l'invio.",
    category: "Esercizi e Progetti",
    sections: [
      {
        heading: "Inviare un esercizio",
        body: "Negli esercizi con editor integrato, clicca 'Esegui test' per verificare la tua soluzione. Quando tutti i test passano, il pulsante 'Consegna' si abilita. La soluzione viene registrata con timestamp e punteggio.",
      },
      {
        heading: "Inviare un progetto",
        body: "Per i progetti, il processo di consegna è:",
        list: [
          "1. Pubblica il codice su un repository GitHub pubblico",
          "2. (Opzionale) Fai il deploy dell'app su Vercel, Netlify o altro hosting",
          "3. Dalla pagina del progetto, inserisci l'URL del repository e/o dell'app live",
          "4. Clicca 'Consegna progetto'",
        ],
      },
      {
        heading: "Verifica automatica",
        body: "Dopo la consegna, un sistema automatico verifica:",
        list: [
          "Presenza dei file richiesti (package.json, README, ecc.)",
          "Che le tecnologie obbligatorie siano usate (analisi del codice)",
          "Build senza errori (se il deploy è fornito)",
          "Test di accessibilità base (per i progetti frontend)",
        ],
      },
      {
        heading: "Feedback e revisioni",
        body: "Oltre alla verifica automatica, puoi richiedere una revisione manuale dalla community. I mentor e gli utenti più esperti possono lasciare commenti e suggerimenti sul tuo codice. Puoi inviare aggiornamenti fino a che il progetto non viene marcato come completato.",
      },
    ],
    prev: { title: "Progetti pratici", href: "/docs/projects" },
    next: { title: "Gestire il profilo", href: "/docs/profile" },
  },

  // ── Account e Impostazioni ──────────────────────────────────
  {
    slug: "profile",
    title: "Gestire il profilo",
    subtitle: "Come aggiornare le informazioni del tuo profilo pubblico su StackForge.",
    category: "Account e Impostazioni",
    sections: [
      {
        heading: "Accedere al profilo",
        body: "Puoi accedere al tuo profilo cliccando sull'avatar in alto a destra e selezionando 'Profilo', oppure visitando direttamente /profile.",
      },
      {
        heading: "Informazioni modificabili",
        body: "Dal profilo puoi modificare:",
        list: [
          "Nome e cognome",
          "Foto profilo (carica un'immagine o usa un avatar generato)",
          "Bio (max 280 caratteri)",
          "Ruolo attuale (es. Frontend Developer, Student, ecc.)",
          "Link a GitHub, LinkedIn, portfolio personale",
          "Paese e fuso orario",
        ],
      },
      {
        heading: "Statistiche pubbliche",
        body: "La pagina pubblica del profilo mostra le statistiche di apprendimento visibili agli altri utenti:",
        list: [
          "Numero di corsi completati",
          "Certificati ottenuti",
          "Badge e traguardi",
          "Posizione in classifica",
          "Streak attuale",
        ],
      },
      {
        heading: "Privacy del profilo",
        body: "Dalle impostazioni puoi scegliere quali informazioni rendere pubbliche. Per default il profilo è pubblico, ma puoi renderlo privato o nascondere specifiche sezioni (statistiche, badge, ecc.).",
      },
    ],
    prev: { title: "Inviare soluzioni", href: "/docs/submit" },
    next: { title: "Notifiche e preferenze", href: "/docs/preferences" },
  },
  {
    slug: "preferences",
    title: "Notifiche e preferenze",
    subtitle: "Configura notifiche, tema e altre preferenze della piattaforma.",
    category: "Account e Impostazioni",
    sections: [
      {
        heading: "Preferenze di tema",
        body: "StackForge supporta tema chiaro, scuro e sistema (segue le preferenze del sistema operativo). Puoi cambiare il tema in qualsiasi momento usando il pulsante nella navbar o dalle Impostazioni.",
      },
      {
        heading: "Notifiche email",
        body: "Puoi scegliere quali notifiche email ricevere:",
        list: [
          "Nuovi corsi e aggiornamenti ai corsi seguiti",
          "Risposte alle tue discussioni nella community",
          "Promemoria settimanale sui progressi",
          "Newsletter con consigli e risorse",
          "Comunicazioni importanti sull'account (non disabilitabili)",
        ],
      },
      {
        heading: "Notifiche in-app",
        body: "Le notifiche in-app appaiono nell'icona a campanella nella navbar. Puoi configurare quali eventi generano notifiche in-app dalle impostazioni notifiche.",
      },
      {
        heading: "Lingua",
        body: "La piattaforma è disponibile in italiano e inglese. La lingua si seleziona dalle Impostazioni > Preferenze. I contenuti dei corsi mantengono la lingua originale in cui sono stati creati.",
      },
      {
        heading: "Accessibilità",
        body: "Puoi abilitare modalità ad alto contrasto e aumentare la dimensione del testo base dalle preferenze di accessibilità.",
      },
    ],
    prev: { title: "Gestire il profilo", href: "/docs/profile" },
    next: { title: "Sicurezza dell'account", href: "/docs/security" },
  },
  {
    slug: "security",
    title: "Sicurezza dell'account",
    subtitle: "Come proteggere il tuo account StackForge.",
    category: "Account e Impostazioni",
    sections: [
      {
        heading: "Cambiare la password",
        body: "Per cambiare la password vai in Impostazioni > Sicurezza > Cambia password. Dovrai inserire la password attuale e poi la nuova password due volte. La password deve avere almeno 8 caratteri, una maiuscola e un numero.",
      },
      {
        heading: "Autenticazione a due fattori (2FA)",
        body: "Puoi abilitare il 2FA per aggiungere un livello di sicurezza extra. StackForge supporta app autenticator (Google Authenticator, Authy) e codici di backup. Con il 2FA attivo, ogni accesso richiede il codice dell'app oltre alla password.",
      },
      {
        heading: "Sessioni attive",
        body: "In Impostazioni > Sicurezza > Sessioni attive puoi vedere tutti i dispositivi con una sessione aperta. Se riconosci un accesso sospetto, puoi terminare tutte le sessioni tranne quella corrente con un solo clic.",
      },
      {
        heading: "Account OAuth",
        body: "Se hai usato GitHub o Google per registrarti, la tua password è gestita dal provider OAuth. Per cambiare la password devi farlo sul sito del provider. Puoi collegare più metodi di accesso dallo stesso account.",
      },
      {
        heading: "Account compromesso?",
        body: "Se sospetti che il tuo account sia stato compromesso, contatta immediatamente support@stackforge.dev. Il team di sicurezza può bloccare l'account e guidarti nel ripristino.",
      },
    ],
    prev: { title: "Notifiche e preferenze", href: "/docs/preferences" },
    next: { title: "Eliminare l'account", href: "/docs/delete-account" },
  },
  {
    slug: "delete-account",
    title: "Eliminare l'account",
    subtitle: "Come eliminare definitivamente il tuo account e i dati associati.",
    category: "Account e Impostazioni",
    sections: [
      {
        heading: "Prima di eliminare l'account",
        body: "L'eliminazione dell'account è un'operazione irreversibile. Prima di procedere, ti consigliamo di:",
        list: [
          "Scaricare i tuoi certificati dalla sezione Certificati",
          "Esportare i tuoi dati (Impostazioni > Privacy > Esporta dati)",
          "Considerare di mettere l'account in pausa invece di eliminarlo",
        ],
      },
      {
        heading: "Come eliminare l'account",
        body: "Per eliminare l'account vai in Impostazioni > Account > Elimina account. Ti verrà chiesto di:",
        list: [
          "Inserire la tua password (o confermare via email se usi OAuth)",
          "Selezionare il motivo dell'eliminazione (opzionale, ci aiuta a migliorare)",
          "Confermare cliccando 'Elimina definitivamente'",
        ],
      },
      {
        heading: "Cosa viene eliminato",
        body: "Con l'eliminazione dell'account vengono rimossi:",
        list: [
          "Dati personali (nome, email, foto profilo)",
          "Progressi nei corsi, esercizi e quiz",
          "Badge e certificati (i certificati già condivisi su LinkedIn rimangono visibili lì)",
          "Contenuti nelle discussioni community (anonimizzati, non eliminati)",
        ],
      },
      {
        heading: "Periodo di grazia",
        body: "Dopo la richiesta di eliminazione hai 7 giorni per annullare l'operazione accedendo nuovamente. Trascorso questo periodo, i dati vengono eliminati definitivamente entro 30 giorni come previsto dalla nostra Privacy Policy.",
      },
    ],
    prev: { title: "Sicurezza dell'account", href: "/docs/security" },
  },
];

export function getDocPage(slug: string): DocPage | undefined {
  return docsPages.find((p) => p.slug === slug);
}

export function getAllDocSlugs(): string[] {
  return docsPages.map((p) => p.slug);
}

export const docsNav = [
  {
    category: "Per Iniziare",
    items: [
      { title: "Introduzione a StackForge", href: "/docs/intro" },
      { title: "Creare il tuo account", href: "/docs/account" },
      { title: "Il tuo primo corso", href: "/docs/first-course" },
      { title: "Panoramica della piattaforma", href: "/docs/overview" },
    ],
  },
  {
    category: "Corsi e Apprendimento",
    items: [
      { title: "Come funzionano i corsi", href: "/docs/courses" },
      { title: "Roadmap di apprendimento", href: "/docs/roadmap" },
      { title: "Certificati e badge", href: "/docs/certificates" },
      { title: "Tener traccia dei progressi", href: "/docs/progress" },
    ],
  },
  {
    category: "Esercizi e Progetti",
    items: [
      { title: "Come funzionano gli esercizi", href: "/docs/exercises" },
      { title: "Ambienti di codice", href: "/docs/code-env" },
      { title: "Progetti pratici", href: "/docs/projects" },
      { title: "Inviare soluzioni", href: "/docs/submit" },
    ],
  },
  {
    category: "Account e Impostazioni",
    items: [
      { title: "Gestire il profilo", href: "/docs/profile" },
      { title: "Notifiche e preferenze", href: "/docs/preferences" },
      { title: "Sicurezza dell'account", href: "/docs/security" },
      { title: "Eliminare l'account", href: "/docs/delete-account" },
    ],
  },
];
