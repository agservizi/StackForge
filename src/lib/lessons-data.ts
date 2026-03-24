// ─── Lessons Dynamic Content ───
// Contenuto lezioni dinamico basato su slug del corso e lessonId

export interface LessonContent {
  title: string;
  type: "Teoria" | "Pratica" | "Progetto" | "Quiz";
  duration: number;
  content: { kind: "text" | "heading" | "code" | "tip" | "list"; value: string }[];
}

// Mappa: lessonId → contenuto
// I moduli sono definiti in courses/[slug]/page.tsx con id l1-l13
// Generiamo contenuto diverso per ogni combinazione slug+lessonId

interface LessonMap {
  [lessonId: string]: LessonContent;
}

const TECH_LESSONS: Record<string, LessonMap> = {
  // ── HTML ──
  html: {
    l1: { title: "Cos'è HTML e perché è fondamentale", type: "Teoria", duration: 10, content: [
      { kind: "text", value: "HTML (HyperText Markup Language) è il linguaggio di markup standard per creare pagine web. Ogni sito web che visiti è costruito con HTML come fondamento." },
      { kind: "heading", value: "La struttura di una pagina HTML" },
      { kind: "text", value: "Un documento HTML è composto da elementi annidati che descrivono la struttura del contenuto. Il browser legge questi elementi e li renderizza visivamente." },
      { kind: "code", value: "<!DOCTYPE html>\n<html lang=\"it\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>La mia prima pagina</title>\n</head>\n<body>\n  <h1>Benvenuto nel web!</h1>\n  <p>Questa è la tua prima pagina HTML.</p>\n</body>\n</html>" },
      { kind: "tip", value: "Ogni pagina HTML deve iniziare con <!DOCTYPE html> per indicare al browser che si tratta di HTML5." },
      { kind: "heading", value: "Tag e attributi" },
      { kind: "text", value: "I tag HTML sono composti da un nome racchiuso tra parentesi angolari. La maggior parte dei tag ha un'apertura e una chiusura." },
      { kind: "list", value: "I tag comuni: <h1>-<h6> per i titoli|<p> per i paragrafi|<a> per i link|<img> per le immagini|<div> per i contenitori" },
    ]},
    l2: { title: "Setup dell'ambiente di sviluppo", type: "Pratica", duration: 15, content: [
      { kind: "text", value: "Per iniziare a scrivere HTML hai bisogno solo di un editor di testo e un browser. Consigliamo Visual Studio Code per la migliore esperienza di sviluppo." },
      { kind: "heading", value: "Installazione VS Code" },
      { kind: "text", value: "Scarica VS Code dal sito ufficiale e installa le estensioni essenziali per lo sviluppo web." },
      { kind: "list", value: "Estensioni consigliate: Live Server — anteprima in tempo reale|HTML CSS Support — autocompletamento|Prettier — formattazione automatica|Auto Rename Tag — rinomina tag in coppia" },
      { kind: "heading", value: "Il tuo primo file HTML" },
      { kind: "code", value: "<!-- index.html -->\n<!DOCTYPE html>\n<html lang=\"it\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Test Setup</title>\n</head>\n<body>\n  <h1>Funziona!</h1>\n  <p>Il tuo ambiente è pronto per lo sviluppo.</p>\n</body>\n</html>" },
      { kind: "tip", value: "In VS Code, digita '!' e premi Tab per generare automaticamente la struttura base HTML5 (Emmet abbreviation)." },
    ]},
    l3: { title: "Il tuo primo progetto HTML", type: "Progetto", duration: 20, content: [
      { kind: "text", value: "Mettiamo in pratica quello che hai imparato creando una pagina di presentazione personale con HTML semantico." },
      { kind: "heading", value: "Struttura del progetto" },
      { kind: "code", value: "<!DOCTYPE html>\n<html lang=\"it\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Chi sono - Portfolio</title>\n</head>\n<body>\n  <header>\n    <nav>\n      <a href=\"#about\">Chi sono</a>\n      <a href=\"#skills\">Competenze</a>\n      <a href=\"#contact\">Contatti</a>\n    </nav>\n  </header>\n  <main>\n    <section id=\"about\">\n      <h1>Ciao, sono [il tuo nome]</h1>\n      <p>Sviluppatore web in formazione su StackForge.</p>\n    </section>\n    <section id=\"skills\">\n      <h2>Le mie competenze</h2>\n      <ul>\n        <li>HTML5</li>\n        <li>CSS3</li>\n        <li>JavaScript</li>\n      </ul>\n    </section>\n  </main>\n  <footer>\n    <p>&copy; 2025 - Tutti i diritti riservati</p>\n  </footer>\n</body>\n</html>" },
      { kind: "tip", value: "Usa tag semantici come <header>, <main>, <section> e <footer> al posto di <div> generici. Migliorano accessibilità e SEO." },
    ]},
    l4: { title: "Tag e sintassi HTML di base", type: "Teoria", duration: 25, content: [
      { kind: "text", value: "HTML ha oltre 100 tag, ma nella pratica quotidiana ne userai circa 20-30. Vediamo i più importanti e come usarli correttamente." },
      { kind: "heading", value: "Tag di testo" },
      { kind: "code", value: "<h1>Titolo principale</h1>\n<h2>Sottotitolo</h2>\n<p>Un paragrafo di testo con <strong>grassetto</strong> e <em>corsivo</em>.</p>\n<blockquote>Una citazione importante</blockquote>\n<code>codice inline</code>" },
      { kind: "heading", value: "Tag strutturali" },
      { kind: "code", value: "<div>Contenitore generico (block)</div>\n<span>Contenitore generico (inline)</span>\n<hr> <!-- Linea orizzontale -->\n<br> <!-- A capo -->" },
      { kind: "heading", value: "Link e immagini" },
      { kind: "code", value: "<a href=\"https://stackforge.dev\" target=\"_blank\" rel=\"noopener\">\n  Visita StackForge\n</a>\n\n<img src=\"foto.jpg\" alt=\"Descrizione accessibile\" width=\"400\">" },
      { kind: "tip", value: "Aggiungi sempre l'attributo alt alle immagini. È fondamentale per l'accessibilità e il SEO." },
    ]},
    l5: { title: "Liste, tabelle e form", type: "Teoria", duration: 30, content: [
      { kind: "text", value: "Le strutture dati in HTML includono liste ordinate e non, tabelle per dati tabulari e form per l'input dell'utente." },
      { kind: "heading", value: "Liste" },
      { kind: "code", value: "<!-- Lista non ordinata -->\n<ul>\n  <li>Elemento 1</li>\n  <li>Elemento 2</li>\n</ul>\n\n<!-- Lista ordinata -->\n<ol>\n  <li>Primo passo</li>\n  <li>Secondo passo</li>\n</ol>\n\n<!-- Lista di definizioni -->\n<dl>\n  <dt>HTML</dt>\n  <dd>HyperText Markup Language</dd>\n</dl>" },
      { kind: "heading", value: "Form HTML5" },
      { kind: "code", value: "<form action=\"/submit\" method=\"POST\">\n  <label for=\"nome\">Nome:</label>\n  <input type=\"text\" id=\"nome\" name=\"nome\" required>\n  \n  <label for=\"email\">Email:</label>\n  <input type=\"email\" id=\"email\" name=\"email\" required>\n  \n  <button type=\"submit\">Invia</button>\n</form>" },
    ]},
    l6: { title: "HTML semantico e accessibilità", type: "Teoria", duration: 35, content: [
      { kind: "text", value: "L'HTML semantico usa tag che descrivono il significato del contenuto, non solo la sua apparenza. Questo migliora accessibilità, SEO e manutenibilità." },
      { kind: "heading", value: "Tag semantici principali" },
      { kind: "list", value: "<header> — intestazione pagina o sezione|<nav> — navigazione principale|<main> — contenuto principale|<article> — contenuto indipendente|<section> — sezione tematica|<aside> — contenuto laterale|<footer> — piè di pagina" },
      { kind: "heading", value: "Attributi ARIA" },
      { kind: "code", value: "<button aria-label=\"Chiudi menu\" aria-expanded=\"false\">\n  <span aria-hidden=\"true\">&times;</span>\n</button>\n\n<div role=\"alert\" aria-live=\"polite\">\n  Operazione completata con successo!\n</div>" },
      { kind: "tip", value: "Gli screen reader usano i tag semantici per navigare la pagina. Un <nav> dice 'navigazione', un <div> non dice nulla." },
    ]},
    l7: { title: "Meta tag e SEO base", type: "Teoria", duration: 20, content: [
      { kind: "text", value: "I meta tag nel <head> forniscono informazioni importanti ai browser e ai motori di ricerca sulla tua pagina." },
      { kind: "heading", value: "Meta tag essenziali" },
      { kind: "code", value: "<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <meta name=\"description\" content=\"Descrizione della pagina per Google\">\n  <meta name=\"author\" content=\"Il tuo nome\">\n  <title>Titolo della pagina | NomeSito</title>\n  \n  <!-- Open Graph per i social -->\n  <meta property=\"og:title\" content=\"Titolo\">\n  <meta property=\"og:description\" content=\"Descrizione\">\n  <meta property=\"og:image\" content=\"https://esempio.com/image.jpg\">\n</head>" },
      { kind: "tip", value: "La meta description dovrebbe essere tra 150-160 caratteri. È quello che appare nei risultati di Google." },
    ]},
    l8: { title: "Pattern HTML comuni", type: "Pratica", duration: 30, content: [
      { kind: "text", value: "Esistono pattern HTML che troverai in quasi ogni progetto web. Impararli ti renderà più produttivo fin da subito." },
      { kind: "heading", value: "Card component" },
      { kind: "code", value: "<article class=\"card\">\n  <img src=\"cover.jpg\" alt=\"Titolo articolo\">\n  <div class=\"card-body\">\n    <h3>Titolo dell'articolo</h3>\n    <p>Breve descrizione del contenuto...</p>\n    <a href=\"/articolo\">Leggi di più</a>\n  </div>\n</article>" },
      { kind: "heading", value: "Navbar responsive" },
      { kind: "code", value: "<nav class=\"navbar\">\n  <a href=\"/\" class=\"logo\">Logo</a>\n  <button class=\"menu-toggle\" aria-label=\"Menu\">\n    ☰\n  </button>\n  <ul class=\"nav-links\">\n    <li><a href=\"/\">Home</a></li>\n    <li><a href=\"/about\">Chi siamo</a></li>\n    <li><a href=\"/contact\">Contatti</a></li>\n  </ul>\n</nav>" },
    ]},
    l9: { title: "Gestione errori e validazione HTML", type: "Teoria", duration: 25, content: [
      { kind: "text", value: "Anche in HTML è possibile fare errori. Il W3C Validator ti aiuta a trovare e correggere problemi nel tuo markup." },
      { kind: "heading", value: "Errori comuni" },
      { kind: "list", value: "Tag non chiusi: <p>testo senza chiusura|Annidamento errato: <p><div>sbagliato</div></p>|Attributi duplicati: <div class=\"a\" class=\"b\">|img senza alt: <img src=\"foto.jpg\">|ID duplicati nella stessa pagina" },
      { kind: "heading", value: "Validazione HTML5 dei form" },
      { kind: "code", value: "<input type=\"email\" required pattern=\"[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$\">\n<input type=\"tel\" pattern=\"[0-9]{10}\">\n<input type=\"number\" min=\"1\" max=\"100\" step=\"1\">\n<input type=\"text\" minlength=\"3\" maxlength=\"50\">" },
    ]},
    l10: { title: "Best practices HTML", type: "Teoria", duration: 20, content: [
      { kind: "text", value: "Seguire le best practices HTML rende il codice più leggibile, accessibile e performante." },
      { kind: "list", value: "Usa sempre il DOCTYPE HTML5|Specifica la lingua con lang= su <html>|Usa tag semantici al posto di div generici|Mantieni l'indentazione consistente (2 o 4 spazi)|Minimizza l'annidamento eccessivo|Separa struttura (HTML), stile (CSS) e comportamento (JS)|Comprimi le immagini e usa formati moderni (WebP)" },
      { kind: "tip", value: "Il codice HTML ben strutturato è la base per CSS e JavaScript efficaci. Investi tempo nella struttura prima di passare allo stile." },
    ]},
    l11: { title: "Pianificazione del progetto finale", type: "Progetto", duration: 15, content: [
      { kind: "text", value: "Prima di scrivere codice, pianifichiamo il nostro progetto finale: un sito web multi-pagina con navigazione, contenuti e form di contatto." },
      { kind: "heading", value: "Struttura del sito" },
      { kind: "list", value: "index.html — Home page con hero section|about.html — Pagina chi siamo|services.html — Pagina servizi con card|contact.html — Form di contatto funzionale" },
      { kind: "tip", value: "Disegna prima uno wireframe su carta. Ti aiuterà a definire la struttura HTML prima di scrivere una riga di codice." },
    ]},
    l12: { title: "Implementazione del sito completo", type: "Progetto", duration: 45, content: [
      { kind: "text", value: "Costruiamo tutte le pagine del nostro sito. Partiamo dalla home page e procediamo pagina per pagina." },
      { kind: "heading", value: "Home page — Hero section" },
      { kind: "code", value: "<header>\n  <nav>\n    <a href=\"index.html\" class=\"logo\">MySite</a>\n    <ul>\n      <li><a href=\"index.html\">Home</a></li>\n      <li><a href=\"about.html\">Chi siamo</a></li>\n      <li><a href=\"services.html\">Servizi</a></li>\n      <li><a href=\"contact.html\">Contatti</a></li>\n    </ul>\n  </nav>\n</header>\n<main>\n  <section class=\"hero\">\n    <h1>Benvenuto sul nostro sito</h1>\n    <p>Soluzioni web per il tuo business</p>\n    <a href=\"contact.html\" class=\"cta\">Contattaci</a>\n  </section>\n</main>" },
    ]},
    l13: { title: "Testing e pubblicazione", type: "Pratica", duration: 30, content: [
      { kind: "text", value: "Il tuo sito è pronto! Ora dobbiamo testarlo, validarlo e pubblicarlo online gratuitamente." },
      { kind: "heading", value: "Checklist pre-pubblicazione" },
      { kind: "list", value: "✅ Validazione W3C superata|✅ Tutti i link funzionano|✅ Immagini con alt text|✅ Meta tag SEO presenti|✅ Responsive su mobile|✅ Form di contatto testato" },
      { kind: "heading", value: "Deploy gratuito su GitHub Pages" },
      { kind: "code", value: "# Inizializza il repository\ngit init\ngit add .\ngit commit -m \"Primo commit: sito HTML completo\"\n\n# Push su GitHub\ngit remote add origin https://github.com/tuonome/sito.git\ngit push -u origin main\n\n# Attiva GitHub Pages nelle impostazioni del repository" },
      { kind: "tip", value: "GitHub Pages è gratuito per progetti open source. Il tuo sito sarà visibile su tuonome.github.io/sito." },
    ]},
  },

  // ── CSS ──
  css: {
    l1: { title: "Cos'è CSS e come funziona", type: "Teoria", duration: 10, content: [
      { kind: "text", value: "CSS (Cascading Style Sheets) è il linguaggio che definisce l'aspetto visivo delle pagine web. Senza CSS, ogni sito sarebbe testo nero su sfondo bianco." },
      { kind: "heading", value: "I tre modi di aggiungere CSS" },
      { kind: "code", value: "<!-- 1. Inline (sconsigliato) -->\n<p style=\"color: blue; font-size: 18px;\">Testo blu</p>\n\n<!-- 2. Internal stylesheet -->\n<style>\n  p { color: blue; }\n</style>\n\n<!-- 3. External stylesheet (consigliato) -->\n<link rel=\"stylesheet\" href=\"styles.css\">" },
      { kind: "tip", value: "Usa sempre fogli di stile esterni. Separare HTML e CSS rende il codice più mantenibile e riutilizzabile." },
    ]},
    l2: { title: "Setup CSS e strumenti", type: "Pratica", duration: 15, content: [
      { kind: "text", value: "Configuriamo il nostro ambiente per sviluppare CSS in modo efficiente con DevTools e VS Code." },
      { kind: "heading", value: "Chrome DevTools per CSS" },
      { kind: "list", value: "F12 per aprire DevTools|Tab Elements → pannello Styles|Modifica CSS in tempo reale|Box model visualizzato|Computed styles per debug" },
      { kind: "code", value: "/* Reset CSS moderno */\n*, *::before, *::after {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}\n\nbody {\n  font-family: system-ui, -apple-system, sans-serif;\n  line-height: 1.6;\n  color: #333;\n}" },
    ]},
    l3: { title: "Il tuo primo design CSS", type: "Progetto", duration: 20, content: [
      { kind: "text", value: "Trasformiamo la pagina HTML creata nel modulo precedente in un sito visivamente accattivante usando CSS." },
      { kind: "code", value: ":root {\n  --primary: #6366f1;\n  --bg: #fafafa;\n  --text: #1a1a1a;\n}\n\nbody {\n  background: var(--bg);\n  color: var(--text);\n  font-family: 'Inter', sans-serif;\n}\n\n.hero {\n  text-align: center;\n  padding: 4rem 2rem;\n  background: linear-gradient(135deg, var(--primary), #8b5cf6);\n  color: white;\n  border-radius: 1rem;\n}\n\n.card {\n  background: white;\n  border-radius: 0.75rem;\n  box-shadow: 0 1px 3px rgba(0,0,0,0.1);\n  padding: 1.5rem;\n  transition: transform 0.2s;\n}\n\n.card:hover {\n  transform: translateY(-2px);\n}" },
    ]},
    l4: { title: "Selettori e specificità", type: "Teoria", duration: 25, content: [
      { kind: "text", value: "I selettori CSS determinano quali elementi vengono stilizzati. La specificità decide quale regola vince in caso di conflitto." },
      { kind: "heading", value: "Gerarchia di specificità" },
      { kind: "code", value: "/* Specificità: 0-0-1 (elemento) */\np { color: black; }\n\n/* Specificità: 0-1-0 (classe) */\n.highlight { color: blue; }\n\n/* Specificità: 1-0-0 (ID) */\n#title { color: red; }\n\n/* Specificità: 0-1-1 (classe + elemento) */\n.card p { color: gray; }\n\n/* !important sovrascrive tutto (evitare) */\np { color: green !important; }" },
      { kind: "tip", value: "Evita !important e selettori ID per gli stili. Usa classi con nomi descrittivi seguendo la convention BEM." },
    ]},
    l5: { title: "Box model, Flexbox e Grid", type: "Teoria", duration: 30, content: [
      { kind: "text", value: "Il layout CSS moderno si basa su Flexbox per layout monodimensionali e CSS Grid per layout bidimensionali." },
      { kind: "heading", value: "Flexbox" },
      { kind: "code", value: ".container {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 1rem;\n}\n\n.item {\n  flex: 1;\n}" },
      { kind: "heading", value: "CSS Grid" },
      { kind: "code", value: ".grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 1.5rem;\n}\n\n.grid-item {\n  grid-column: span 2; /* occupa 2 colonne */\n}" },
    ]},
    l6: { title: "Responsive design", type: "Teoria", duration: 35, content: [
      { kind: "text", value: "Il responsive design garantisce che il tuo sito funzioni su qualsiasi dispositivo, dal telefono al desktop ultra-wide." },
      { kind: "heading", value: "Media queries" },
      { kind: "code", value: "/* Mobile first */\n.container { padding: 1rem; }\n\n@media (min-width: 768px) {\n  .container {\n    padding: 2rem;\n    max-width: 720px;\n    margin: 0 auto;\n  }\n}\n\n@media (min-width: 1024px) {\n  .container {\n    max-width: 960px;\n  }\n}" },
      { kind: "heading", value: "Unità moderne" },
      { kind: "code", value: "h1 {\n  font-size: clamp(1.5rem, 4vw, 3rem);\n}\n\n.sidebar {\n  width: min(300px, 100%);\n}" },
    ]},
    l7: { title: "Variabili CSS e theming", type: "Teoria", duration: 20, content: [
      { kind: "text", value: "Le CSS Custom Properties (variabili) rendono il tuo CSS dinamico e facilmente personalizzabile." },
      { kind: "code", value: ":root {\n  --color-primary: #6366f1;\n  --color-bg: #ffffff;\n  --color-text: #1a1a1a;\n  --radius: 0.5rem;\n  --shadow: 0 1px 3px rgba(0,0,0,0.1);\n}\n\n[data-theme=\"dark\"] {\n  --color-bg: #0a0a0a;\n  --color-text: #fafafa;\n  --shadow: 0 1px 3px rgba(255,255,255,0.1);\n}\n\n.card {\n  background: var(--color-bg);\n  color: var(--color-text);\n  border-radius: var(--radius);\n  box-shadow: var(--shadow);\n}" },
    ]},
    l8: { title: "Animazioni e transizioni", type: "Pratica", duration: 30, content: [
      { kind: "text", value: "Le animazioni CSS aggiungono vita alle interfacce. Usale con parsimonia per migliorare l'UX senza distrarre." },
      { kind: "code", value: "/* Transizione semplice */\n.button {\n  background: #6366f1;\n  transition: all 0.2s ease;\n}\n.button:hover {\n  background: #4f46e5;\n  transform: scale(1.05);\n}\n\n/* Animazione keyframe */\n@keyframes fadeIn {\n  from { opacity: 0; transform: translateY(20px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n.card {\n  animation: fadeIn 0.3s ease forwards;\n}" },
    ]},
    l9: { title: "Debug CSS e errori comuni", type: "Teoria", duration: 25, content: [
      { kind: "text", value: "Il debug CSS può essere frustrante. Ecco le tecniche e gli errori più comuni da conoscere." },
      { kind: "heading", value: "Errori frequenti" },
      { kind: "list", value: "z-index senza position: relative/absolute|overflow: hidden che taglia shadow o tooltip|margin collapse tra elementi adiacenti|Flexbox item che non si restringe (min-width: 0 fix)|Grid item che sfora il container" },
      { kind: "tip", value: "Usa outline: 2px solid red su un elemento per vedere esattamente quanto spazio occupa, senza modificare il layout (a differenza di border)." },
    ]},
    l10: { title: "Best practices CSS", type: "Teoria", duration: 20, content: [
      { kind: "text", value: "Un CSS ben organizzato è fondamentale per la manutenibilità di qualsiasi progetto web." },
      { kind: "list", value: "Mobile-first: parti dal mobile e aggiungi media queries|Usa CSS Custom Properties per i colori e spacing|Convention BEM per i nomi delle classi|Evita !important e selettori troppo specifici|Usa un CSS reset moderno|Organizzia i file per componente|Comprimi il CSS in produzione" },
    ]},
    l11: { title: "Pianificazione del progetto CSS", type: "Progetto", duration: 15, content: [
      { kind: "text", value: "Pianifichiamo un sito web completo con design system: colori, tipografia, componenti e layout responsive." },
      { kind: "heading", value: "Design tokens" },
      { kind: "code", value: ":root {\n  /* Colori */\n  --primary-50: #eef2ff;\n  --primary-500: #6366f1;\n  --primary-900: #312e81;\n  \n  /* Spacing */\n  --space-xs: 0.25rem;\n  --space-sm: 0.5rem;\n  --space-md: 1rem;\n  --space-lg: 2rem;\n  --space-xl: 4rem;\n  \n  /* Typography */\n  --font-sans: 'Inter', system-ui, sans-serif;\n  --font-mono: 'JetBrains Mono', monospace;\n}" },
    ]},
    l12: { title: "Implementazione design completo", type: "Progetto", duration: 45, content: [
      { kind: "text", value: "Implementiamo un sito completo con header fissato, hero section, griglia di card e footer. Tutto responsive." },
      { kind: "code", value: "/* Layout principale */\nbody {\n  min-height: 100vh;\n  display: flex;\n  flex-direction: column;\n}\n\nmain { flex: 1; }\n\n.container {\n  width: min(1200px, 100% - 2rem);\n  margin-inline: auto;\n}\n\n/* Card grid responsive */\n.cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));\n  gap: var(--space-lg);\n}\n\n/* Header fissato */\n.header {\n  position: sticky;\n  top: 0;\n  backdrop-filter: blur(10px);\n  background: rgba(255,255,255,0.8);\n  z-index: 100;\n}" },
    ]},
    l13: { title: "Testing e ottimizzazione CSS", type: "Pratica", duration: 30, content: [
      { kind: "text", value: "Verifichiamo il nostro CSS su tutti i dispositivi e ottimizziamolo per la produzione." },
      { kind: "heading", value: "Checklist CSS" },
      { kind: "list", value: "✅ Responsive su mobile, tablet, desktop|✅ Dark mode funzionante|✅ Nessun overflow orizzontale|✅ Transizioni fluide (60fps)|✅ CSS minimizzato per produzione|✅ Variabili CSS per personalizzazione|✅ Browser compatibility verificata" },
    ]},
  },

  // ── JavaScript ──
  javascript: {
    l1: { title: "Cos'è JavaScript e il suo ruolo", type: "Teoria", duration: 10, content: [
      { kind: "text", value: "JavaScript è il linguaggio di programmazione del web. È l'unico linguaggio che gira nativamente nei browser e, con Node.js, anche lato server." },
      { kind: "heading", value: "JavaScript nel browser" },
      { kind: "code", value: "// La console è il tuo migliore amico\nconsole.log('Ciao, StackForge!');\n\n// Interagire con il DOM\nconst titolo = document.querySelector('h1');\ntitolo.textContent = 'Modificato con JS!';\ntitolo.style.color = '#6366f1';" },
      { kind: "tip", value: "Apri la console del browser con F12 → Console. Puoi eseguire JavaScript in tempo reale per sperimentare." },
    ]},
    l2: { title: "Setup Node.js e strumenti", type: "Pratica", duration: 15, content: [
      { kind: "text", value: "Node.js ti permette di eseguire JavaScript fuori dal browser. È essenziale per lo sviluppo web moderno." },
      { kind: "heading", value: "Installazione" },
      { kind: "code", value: "# Verifica l'installazione\nnode --version  # v20.x o superiore\nnpm --version   # v10.x o superiore\n\n# Il tuo primo script Node.js\n# salva come app.js\nconsole.log('Node.js funziona!');\n\n# Esegui\nnode app.js" },
    ]},
    l3: { title: "Primo script interattivo", type: "Progetto", duration: 20, content: [
      { kind: "text", value: "Creiamo una calcolatrice interattiva nel browser che risponde agli input dell'utente in tempo reale." },
      { kind: "code", value: "const display = document.getElementById('display');\nconst buttons = document.querySelectorAll('.btn');\nlet currentValue = '';\n\nbuttons.forEach(btn => {\n  btn.addEventListener('click', () => {\n    const value = btn.dataset.value;\n    if (value === '=') {\n      try {\n        currentValue = String(eval(currentValue));\n      } catch {\n        currentValue = 'Errore';\n      }\n    } else if (value === 'C') {\n      currentValue = '';\n    } else {\n      currentValue += value;\n    }\n    display.textContent = currentValue || '0';\n  });\n});" },
      { kind: "tip", value: "Non usare eval() in produzione — è un rischio di sicurezza. Qui lo usiamo solo per scopi didattici." },
    ]},
    l4: { title: "Variabili, tipi e operatori", type: "Teoria", duration: 25, content: [
      { kind: "text", value: "JavaScript ha tre modi per dichiarare variabili e 7 tipi primitivi. Capire le differenze è fondamentale." },
      { kind: "heading", value: "Dichiarazioni" },
      { kind: "code", value: "const PI = 3.14159;        // costante, non riassegnabile\nlet contatore = 0;         // variabile, riassegnabile\n// var è legacy, evita di usarlo\n\n// Tipi primitivi\nconst nome = 'StackForge';     // string\nconst eta = 25;                // number\nconst attivo = true;           // boolean\nconst nulla = null;            // null\nlet indefinito;                // undefined\nconst id = Symbol('id');       // symbol\nconst big = 9007199254740991n; // bigint" },
      { kind: "heading", value: "Template literals" },
      { kind: "code", value: "const user = 'Developer';\nconst greeting = `Ciao ${user}, benvenuto su StackForge!`;\n\n// Multi-linea\nconst html = `\n  <div class=\"card\">\n    <h2>${user}</h2>\n    <p>XP: ${100 * 2}</p>\n  </div>\n`;" },
    ]},
    l5: { title: "Array, oggetti e destructuring", type: "Teoria", duration: 30, content: [
      { kind: "text", value: "Array e oggetti sono le strutture dati più usate in JavaScript. Il destructuring rende il codice più pulito." },
      { kind: "heading", value: "Array methods essenziali" },
      { kind: "code", value: "const numeri = [1, 2, 3, 4, 5];\n\nconst doppi = numeri.map(n => n * 2);        // [2, 4, 6, 8, 10]\nconst pari = numeri.filter(n => n % 2 === 0); // [2, 4]\nconst somma = numeri.reduce((a, b) => a + b); // 15\nconst trovato = numeri.find(n => n > 3);      // 4" },
      { kind: "heading", value: "Destructuring" },
      { kind: "code", value: "// Array destructuring\nconst [primo, secondo, ...resto] = [1, 2, 3, 4, 5];\n\n// Object destructuring\nconst { name, age, ...other } = { name: 'Dev', age: 25, city: 'Milano' };\n\n// In funzioni\nfunction greet({ name, role = 'Student' }) {\n  return `${name} (${role})`;\n}" },
    ]},
    l6: { title: "Funzioni, scope e closure", type: "Teoria", duration: 35, content: [
      { kind: "text", value: "Le funzioni sono cittadini di prima classe in JavaScript. Le closure sono un pattern potente che ogni developer deve conoscere." },
      { kind: "heading", value: "Tipi di funzioni" },
      { kind: "code", value: "// Function declaration (hoisted)\nfunction saluta(nome) {\n  return `Ciao, ${nome}!`;\n}\n\n// Arrow function (non hoisted)\nconst saluta2 = (nome) => `Ciao, ${nome}!`;\n\n// Higher-order function\nfunction ripeti(fn, n) {\n  for (let i = 0; i < n; i++) fn(i);\n}" },
      { kind: "heading", value: "Closure" },
      { kind: "code", value: "function creaContatore() {\n  let count = 0; // variabile privata\n  return {\n    incrementa: () => ++count,\n    decrementa: () => --count,\n    valore: () => count,\n  };\n}\n\nconst counter = creaContatore();\ncounter.incrementa(); // 1\ncounter.incrementa(); // 2\ncounter.valore();     // 2" },
    ]},
    l7: { title: "ES6+ features moderne", type: "Teoria", duration: 20, content: [
      { kind: "text", value: "ES6 e versioni successive hanno aggiunto funzionalità potenti che rendono JavaScript moderno e espressivo." },
      { kind: "code", value: "// Spread operator\nconst arr1 = [1, 2, 3];\nconst arr2 = [...arr1, 4, 5]; // [1, 2, 3, 4, 5]\n\nconst obj1 = { a: 1, b: 2 };\nconst obj2 = { ...obj1, c: 3 }; // { a: 1, b: 2, c: 3 }\n\n// Optional chaining\nconst city = user?.address?.city ?? 'Sconosciuta';\n\n// Nullish coalescing\nconst name = user.name ?? 'Anonimo';\n\n// Map e Set\nconst mappa = new Map([['chiave', 'valore']]);\nconst set = new Set([1, 2, 2, 3]); // {1, 2, 3}" },
    ]},
    l8: { title: "Pattern JavaScript comuni", type: "Pratica", duration: 30, content: [
      { kind: "text", value: "Questi pattern li incontrerai in ogni codebase JavaScript professionale." },
      { kind: "heading", value: "Module pattern" },
      { kind: "code", value: "// ES Modules\nexport function fetchUsers() { /* ... */ }\nexport default class UserService { /* ... */ }\n\n// Import\nimport UserService, { fetchUsers } from './users.js';" },
      { kind: "heading", value: "Debounce e throttle" },
      { kind: "code", value: "function debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}\n\n// Uso: ricerca con debounce\nconst search = debounce((query) => {\n  console.log('Cerco:', query);\n}, 300);\n\ninput.addEventListener('input', (e) => search(e.target.value));" },
    ]},
    l9: { title: "Async/Await e gestione errori", type: "Teoria", duration: 25, content: [
      { kind: "text", value: "JavaScript asincrono è essenziale per le chiamate API, lettura file e operazioni I/O." },
      { kind: "code", value: "// Fetch API con async/await\nasync function getUsers() {\n  try {\n    const response = await fetch('https://api.example.com/users');\n    if (!response.ok) throw new Error(`HTTP ${response.status}`);\n    const users = await response.json();\n    return users;\n  } catch (error) {\n    console.error('Errore:', error.message);\n    return [];\n  }\n}\n\n// Promise.all per operazioni parallele\nconst [users, posts] = await Promise.all([\n  fetch('/api/users').then(r => r.json()),\n  fetch('/api/posts').then(r => r.json()),\n]);" },
    ]},
    l10: { title: "Best practices JavaScript", type: "Teoria", duration: 20, content: [
      { kind: "text", value: "Scrivere JavaScript pulito e manutenibile è un'arte. Ecco le regole fondamentali." },
      { kind: "list", value: "Usa const di default, let solo se necessario|Preferisci arrow functions per callback|Usa async/await invece di .then().catch()|Evita any in TypeScript e variabili globali|Gestisci sempre gli errori nelle Promise|Usa ESLint e Prettier per code quality|Scrivi funzioni pure quando possibile|Nomi descrittivi: getUserById, non getData" },
    ]},
    l11: { title: "Pianificazione app JavaScript", type: "Progetto", duration: 15, content: [
      { kind: "text", value: "Costruiremo una Todo App completa con localStorage, filtri e animazioni — senza alcun framework." },
      { kind: "heading", value: "Architettura MVC semplice" },
      { kind: "list", value: "Model: gestione dati (array + localStorage)|View: rendering DOM|Controller: event handlers|Utils: helper functions" },
    ]},
    l12: { title: "Implementazione Todo App", type: "Progetto", duration: 45, content: [
      { kind: "text", value: "Implementiamo la nostra Todo App step by step." },
      { kind: "code", value: "class TodoApp {\n  constructor() {\n    this.todos = JSON.parse(localStorage.getItem('todos')) || [];\n    this.filter = 'all';\n    this.init();\n  }\n\n  init() {\n    this.form = document.getElementById('todo-form');\n    this.input = document.getElementById('todo-input');\n    this.list = document.getElementById('todo-list');\n    this.form.addEventListener('submit', (e) => {\n      e.preventDefault();\n      this.addTodo(this.input.value.trim());\n      this.input.value = '';\n    });\n    this.render();\n  }\n\n  addTodo(text) {\n    if (!text) return;\n    this.todos.push({ id: Date.now(), text, done: false });\n    this.save();\n    this.render();\n  }\n\n  save() {\n    localStorage.setItem('todos', JSON.stringify(this.todos));\n  }\n\n  render() {\n    const filtered = this.todos.filter(t => {\n      if (this.filter === 'active') return !t.done;\n      if (this.filter === 'done') return t.done;\n      return true;\n    });\n    this.list.innerHTML = filtered.map(t => `\n      <li class=\"${t.done ? 'done' : ''}\">\n        <span>${t.text}</span>\n        <button onclick=\"app.toggle(${t.id})\">✓</button>\n      </li>\n    `).join('');\n  }\n}" },
    ]},
    l13: { title: "Testing e refactoring", type: "Pratica", duration: 30, content: [
      { kind: "text", value: "Testiamo la nostra app e applichiamo refactoring per migliorare la qualità del codice." },
      { kind: "heading", value: "Test manuali" },
      { kind: "list", value: "✅ Aggiunge todo correttamente|✅ Marca come completato|✅ Filtra per stato|✅ Persiste dopo refresh|✅ Gestisce input vuoto|✅ Performance con 100+ todos" },
      { kind: "tip", value: "In un progetto reale useresti Jest o Vitest per test automatizzati. Per ora i test manuali sono sufficienti per capire il processo." },
    ]},
  },

  // ── TypeScript ──
  typescript: {
    l1: { title: "Perché TypeScript cambia tutto", type: "Teoria", duration: 10, content: [
      { kind: "text", value: "TypeScript aggiunge tipi statici a JavaScript, catturando errori prima dell'esecuzione. È lo standard nell'industria moderna." },
      { kind: "code", value: "// JavaScript — errore a runtime\nfunction getUser(id) {\n  return users.find(u => u.id === id); // potrebbe essere undefined!\n}\ngetUser('abc').name; // 💥 Cannot read property of undefined\n\n// TypeScript — errore a compile time\nfunction getUser(id: number): User | undefined {\n  return users.find(u => u.id === id);\n}\nconst user = getUser(1);\nuser?.name; // ✅ TypeScript ti obbliga a gestire undefined" },
    ]},
    l2: { title: "Setup TypeScript", type: "Pratica", duration: 15, content: [
      { kind: "text", value: "Configuriamo TypeScript nel nostro progetto con il compilatore e le impostazioni ottimali." },
      { kind: "code", value: "# Installazione\nnpm install -D typescript @types/node\nnpx tsc --init\n\n# tsconfig.json essenziale\n{\n  \"compilerOptions\": {\n    \"target\": \"ES2022\",\n    \"module\": \"ESNext\",\n    \"strict\": true,\n    \"esModuleInterop\": true,\n    \"outDir\": \"./dist\",\n    \"rootDir\": \"./src\"\n  },\n  \"include\": [\"src\"]\n}" },
    ]},
    l3: { title: "Primo progetto tipizzato", type: "Progetto", duration: 20, content: [
      { kind: "text", value: "Convertiamo un progetto JavaScript in TypeScript, aggiungendo tipi e interfacce." },
      { kind: "code", value: "interface User {\n  id: number;\n  name: string;\n  email: string;\n  role: 'admin' | 'student';\n  createdAt: Date;\n}\n\nclass UserService {\n  private users: User[] = [];\n\n  add(user: Omit<User, 'id' | 'createdAt'>): User {\n    const newUser: User = {\n      ...user,\n      id: this.users.length + 1,\n      createdAt: new Date(),\n    };\n    this.users.push(newUser);\n    return newUser;\n  }\n\n  findById(id: number): User | undefined {\n    return this.users.find(u => u.id === id);\n  }\n}" },
    ]},
    l4: { title: "Tipi base e interfacce", type: "Teoria", duration: 25, content: [
      { kind: "text", value: "TypeScript offre un sistema di tipi ricco che va ben oltre i primitivi. Interfacce e type alias sono i mattoni fondamentali." },
      { kind: "code", value: "// Type alias\ntype ID = string | number;\ntype Status = 'active' | 'inactive' | 'suspended';\n\n// Interface\ninterface Course {\n  id: ID;\n  title: string;\n  modules: Module[];\n  rating?: number; // opzionale\n  readonly createdAt: Date; // immutabile\n}\n\n// Estensione\ninterface PremiumCourse extends Course {\n  price: number;\n  certificate: boolean;\n}" },
    ]},
    l5: { title: "Generics e utility types", type: "Teoria", duration: 30, content: [
      { kind: "text", value: "I generics rendono il codice riutilizzabile mantenendo la type safety." },
      { kind: "code", value: "// Generic function\nfunction primo<T>(array: T[]): T | undefined {\n  return array[0];\n}\n\nconst n = primo([1, 2, 3]);       // number\nconst s = primo(['a', 'b']);       // string\n\n// Utility types\ntype CoursePreview = Pick<Course, 'id' | 'title'>;\ntype CourseUpdate = Partial<Course>;\ntype RequiredCourse = Required<Course>;\ntype ReadonlyCourse = Readonly<Course>;\ntype CourseRecord = Record<string, Course>;" },
    ]},
    l6: { title: "Tipi avanzati", type: "Teoria", duration: 35, content: [
      { kind: "text", value: "Discriminated unions, conditional types e mapped types sono strumenti potenti per modellare domini complessi." },
      { kind: "code", value: "// Discriminated union\ntype Result<T> =\n  | { success: true; data: T }\n  | { success: false; error: string };\n\nfunction handleResult<T>(result: Result<T>) {\n  if (result.success) {\n    console.log(result.data); // TS sa che .data esiste\n  } else {\n    console.error(result.error); // TS sa che .error esiste\n  }\n}\n\n// Conditional type\ntype IsString<T> = T extends string ? true : false;\ntype A = IsString<'hello'>; // true\ntype B = IsString<42>;      // false" },
    ]},
    l7: { title: "TypeScript con React", type: "Teoria", duration: 20, content: [
      { kind: "text", value: "TypeScript e React sono una combinazione potentissima. Vediamo come tipizzare componenti, hook e eventi." },
      { kind: "code", value: "interface ButtonProps {\n  variant?: 'primary' | 'secondary';\n  size?: 'sm' | 'md' | 'lg';\n  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;\n  children: React.ReactNode;\n}\n\nfunction Button({ variant = 'primary', size = 'md', onClick, children }: ButtonProps) {\n  return <button className={`btn btn-${variant} btn-${size}`} onClick={onClick}>{children}</button>;\n}\n\n// Hook tipizzato\nfunction useLocalStorage<T>(key: string, initial: T) {\n  const [value, setValue] = useState<T>(() => {\n    const stored = localStorage.getItem(key);\n    return stored ? JSON.parse(stored) : initial;\n  });\n  return [value, setValue] as const;\n}" },
    ]},
    l8: { title: "Pattern TypeScript professionali", type: "Pratica", duration: 30, content: [
      { kind: "text", value: "Pattern che troverai in ogni codebase TypeScript enterprise." },
      { kind: "heading", value: "Builder pattern tipizzato" },
      { kind: "code", value: "class QueryBuilder<T> {\n  private conditions: string[] = [];\n  private _limit?: number;\n\n  where(condition: keyof T, value: T[keyof T]) {\n    this.conditions.push(`${String(condition)} = '${value}'`);\n    return this;\n  }\n\n  limit(n: number) {\n    this._limit = n;\n    return this;\n  }\n\n  build(): string {\n    let query = `SELECT * FROM table`;\n    if (this.conditions.length) {\n      query += ` WHERE ${this.conditions.join(' AND ')}`;\n    }\n    if (this._limit) query += ` LIMIT ${this._limit}`;\n    return query;\n  }\n}" },
    ]},
    l9: { title: "Error handling tipizzato", type: "Teoria", duration: 25, content: [
      { kind: "text", value: "Gestire gli errori in modo type-safe è cruciale per applicazioni robuste." },
      { kind: "code", value: "class AppError extends Error {\n  constructor(\n    message: string,\n    public code: string,\n    public statusCode: number = 500,\n  ) {\n    super(message);\n    this.name = 'AppError';\n  }\n}\n\nclass NotFoundError extends AppError {\n  constructor(resource: string) {\n    super(`${resource} non trovato`, 'NOT_FOUND', 404);\n  }\n}\n\nclass ValidationError extends AppError {\n  constructor(public fields: Record<string, string>) {\n    super('Validazione fallita', 'VALIDATION_ERROR', 422);\n  }\n}" },
    ]},
    l10: { title: "Best practices TypeScript", type: "Teoria", duration: 20, content: [
      { kind: "text", value: "Regole d'oro per scrivere TypeScript pulito e manutenibile." },
      { kind: "list", value: "Abilita strict mode nel tsconfig|Evita any — usa unknown per valori sconosciuti|Preferisci interface per gli oggetti, type per union/tuple|Usa const assertions per valori literali|Non esagerare con i generics — leggibilità prima|Usa Zod o io-ts per la validazione a runtime|Esporta i tipi insieme alle funzioni|Documenta i tipi complessi con JSDoc" },
    ]},
    l11: { title: "Pianificazione progetto TS", type: "Progetto", duration: 15, content: [
      { kind: "text", value: "Costruiremo una libreria TypeScript type-safe per gestire un sistema di API client con autocompletamento dei tipi." },
      { kind: "list", value: "API Client generico tipizzato|Type-safe query parameters|Response types automatici|Error handling con Result type" },
    ]},
    l12: { title: "Implementazione API Client", type: "Progetto", duration: 45, content: [
      { kind: "text", value: "Implementiamo il nostro API client type-safe." },
      { kind: "code", value: "type HTTPMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';\n\ninterface APIEndpoint<TResponse, TBody = never> {\n  method: HTTPMethod;\n  path: string;\n  response: TResponse;\n  body?: TBody;\n}\n\nclass APIClient {\n  constructor(private baseUrl: string) {}\n\n  async request<T, B = never>(\n    endpoint: APIEndpoint<T, B>,\n    body?: B\n  ): Promise<Result<T>> {\n    try {\n      const res = await fetch(`${this.baseUrl}${endpoint.path}`, {\n        method: endpoint.method,\n        headers: { 'Content-Type': 'application/json' },\n        body: body ? JSON.stringify(body) : undefined,\n      });\n      if (!res.ok) throw new AppError('Request failed', 'API_ERROR', res.status);\n      const data: T = await res.json();\n      return { success: true, data };\n    } catch (error) {\n      return { success: false, error: String(error) };\n    }\n  }\n}" },
    ]},
    l13: { title: "Testing tipi e pubblicazione", type: "Pratica", duration: 30, content: [
      { kind: "text", value: "Testiamo i nostri tipi e prepariamo la libreria per la pubblicazione su npm." },
      { kind: "code", value: "// Type testing con expectType (vitest)\nimport { expectTypeOf } from 'vitest';\n\ntest('API client returns correct types', () => {\n  const result = await client.request(getUserEndpoint);\n  if (result.success) {\n    expectTypeOf(result.data).toEqualTypeOf<User>();\n  } else {\n    expectTypeOf(result.error).toBeString();\n  }\n});" },
      { kind: "heading", value: "Package.json per pubblicazione" },
      { kind: "code", value: "{\n  \"name\": \"@stackforge/api-client\",\n  \"version\": \"1.0.0\",\n  \"main\": \"dist/index.js\",\n  \"types\": \"dist/index.d.ts\",\n  \"scripts\": {\n    \"build\": \"tsc\",\n    \"test\": \"vitest\"\n  }\n}" },
    ]},
  },

  // ── React ──
  react: {
    l1: { title: "Cos'è React e come ragiona", type: "Teoria", duration: 10, content: [
      { kind: "text", value: "React è una libreria per costruire interfacce utente con componenti riutilizzabili. Usa un Virtual DOM per aggiornare efficientemente la UI." },
      { kind: "code", value: "// Il componente più semplice\nfunction Welcome() {\n  return <h1>Ciao, StackForge!</h1>;\n}\n\n// Componente con props\nfunction Greeting({ name }: { name: string }) {\n  return <h1>Ciao, {name}!</h1>;\n}\n\n// Rendering\n<Greeting name=\"Developer\" />" },
    ]},
    l2: { title: "Create React App vs Vite", type: "Pratica", duration: 15, content: [
      { kind: "text", value: "Vite è lo strumento di build moderno che ha sostituito Create React App. È più veloce e più leggero." },
      { kind: "code", value: "# Crea un progetto React con Vite\nnpm create vite@latest my-app -- --template react-ts\ncd my-app\nnpm install\nnpm run dev\n\n# Struttura progetto\nsrc/\n  ├── App.tsx        # Componente root\n  ├── main.tsx       # Entry point\n  ├── components/    # Componenti riutilizzabili\n  └── hooks/         # Custom hooks" },
    ]},
    l3: { title: "Prima app React", type: "Progetto", duration: 20, content: [
      { kind: "text", value: "Costruiamo un contatore interattivo con stato e gestione eventi." },
      { kind: "code", value: "import { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div className=\"counter\">\n      <h2>Contatore: {count}</h2>\n      <div className=\"buttons\">\n        <button onClick={() => setCount(c => c - 1)}>-</button>\n        <button onClick={() => setCount(0)}>Reset</button>\n        <button onClick={() => setCount(c => c + 1)}>+</button>\n      </div>\n    </div>\n  );\n}\n\nexport default Counter;" },
    ]},
    l4: { title: "JSX, props e componenti", type: "Teoria", duration: 25, content: [
      { kind: "text", value: "JSX è un'estensione di JavaScript che ti permette di scrivere UI come se fosse HTML, ma con tutta la potenza di JS." },
      { kind: "code", value: "// Props tipizzate\ninterface CardProps {\n  title: string;\n  description: string;\n  image?: string;\n  onClick?: () => void;\n  children?: React.ReactNode;\n}\n\nfunction Card({ title, description, image, onClick, children }: CardProps) {\n  return (\n    <article className=\"card\" onClick={onClick}>\n      {image && <img src={image} alt={title} />}\n      <h3>{title}</h3>\n      <p>{description}</p>\n      {children}\n    </article>\n  );\n}" },
    ]},
    l5: { title: "useState e useEffect", type: "Teoria", duration: 30, content: [
      { kind: "text", value: "useState gestisce lo stato locale, useEffect gestisce gli effetti collaterali (API, DOM, timer)." },
      { kind: "code", value: "function UserProfile({ userId }: { userId: string }) {\n  const [user, setUser] = useState<User | null>(null);\n  const [loading, setLoading] = useState(true);\n\n  useEffect(() => {\n    setLoading(true);\n    fetch(`/api/users/${userId}`)\n      .then(res => res.json())\n      .then(data => {\n        setUser(data);\n        setLoading(false);\n      });\n  }, [userId]); // si ri-esegue quando userId cambia\n\n  if (loading) return <Skeleton />;\n  if (!user) return <p>Utente non trovato</p>;\n  return <div>{user.name}</div>;\n}" },
    ]},
    l6: { title: "Hooks avanzati", type: "Teoria", duration: 35, content: [
      { kind: "text", value: "useReducer, useContext, useMemo e useCallback sono hook avanzati per gestire logica complessa." },
      { kind: "code", value: "// useReducer per stato complesso\ntype Action =\n  | { type: 'ADD_TODO'; payload: string }\n  | { type: 'TOGGLE_TODO'; payload: number }\n  | { type: 'DELETE_TODO'; payload: number };\n\nfunction reducer(state: Todo[], action: Action): Todo[] {\n  switch (action.type) {\n    case 'ADD_TODO':\n      return [...state, { id: Date.now(), text: action.payload, done: false }];\n    case 'TOGGLE_TODO':\n      return state.map(t =>\n        t.id === action.payload ? { ...t, done: !t.done } : t\n      );\n    case 'DELETE_TODO':\n      return state.filter(t => t.id !== action.payload);\n  }\n}\n\nconst [todos, dispatch] = useReducer(reducer, []);\ndispatch({ type: 'ADD_TODO', payload: 'Studiare React' });" },
    ]},
    l7: { title: "React Router e navigazione", type: "Teoria", duration: 20, content: [
      { kind: "text", value: "React Router gestisce la navigazione client-side nella tua Single Page Application." },
      { kind: "code", value: "import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom';\n\nfunction App() {\n  return (\n    <BrowserRouter>\n      <nav>\n        <Link to=\"/\">Home</Link>\n        <Link to=\"/courses\">Corsi</Link>\n      </nav>\n      <Routes>\n        <Route path=\"/\" element={<Home />} />\n        <Route path=\"/courses\" element={<Courses />} />\n        <Route path=\"/courses/:slug\" element={<CourseDetail />} />\n      </Routes>\n    </BrowserRouter>\n  );\n}\n\nfunction CourseDetail() {\n  const { slug } = useParams<{ slug: string }>();\n  return <h1>Corso: {slug}</h1>;\n}" },
    ]},
    l8: { title: "Pattern React comuni", type: "Pratica", duration: 30, content: [
      { kind: "text", value: "Pattern collaudati per componenti React scalabili e manutenibili." },
      { kind: "heading", value: "Custom hook" },
      { kind: "code", value: "function useDebounce<T>(value: T, delay: number): T {\n  const [debouncedValue, setDebouncedValue] = useState(value);\n\n  useEffect(() => {\n    const timer = setTimeout(() => setDebouncedValue(value), delay);\n    return () => clearTimeout(timer);\n  }, [value, delay]);\n\n  return debouncedValue;\n}\n\n// Uso nel componente\nfunction Search() {\n  const [query, setQuery] = useState('');\n  const debouncedQuery = useDebounce(query, 300);\n\n  useEffect(() => {\n    if (debouncedQuery) searchAPI(debouncedQuery);\n  }, [debouncedQuery]);\n}" },
    ]},
    l9: { title: "Error boundaries e Suspense", type: "Teoria", duration: 25, content: [
      { kind: "text", value: "Error boundaries catturano errori nel rendering, Suspense gestisce il caricamento asincrono." },
      { kind: "code", value: "// Error Boundary (class component necessaria)\nclass ErrorBoundary extends React.Component<\n  { children: React.ReactNode; fallback: React.ReactNode },\n  { hasError: boolean }\n> {\n  state = { hasError: false };\n\n  static getDerivedStateFromError() {\n    return { hasError: true };\n  }\n\n  render() {\n    if (this.state.hasError) return this.props.fallback;\n    return this.props.children;\n  }\n}\n\n// Uso\n<ErrorBoundary fallback={<p>Qualcosa è andato storto</p>}>\n  <Suspense fallback={<Spinner />}>\n    <LazyComponent />\n  </Suspense>\n</ErrorBoundary>" },
    ]},
    l10: { title: "Best practices React", type: "Teoria", duration: 20, content: [
      { kind: "text", value: "Regole essenziali per scrivere React pulito e performante." },
      { kind: "list", value: "Componenti piccoli e focalizzati (max ~200 righe)|Stato il più vicino possibile a chi lo usa|Custom hooks per logica riutilizzabile|Evita prop drilling — usa Context o state manager|Memo solo quando serve (profila prima!)|Key stabili nelle liste (non index)|Gestisci i cleanup negli useEffect|Nomi componenti in PascalCase, hook con use prefix" },
    ]},
    l11: { title: "Pianificazione app React", type: "Progetto", duration: 15, content: [
      { kind: "text", value: "Costruiremo un'app di gestione task con React: CRUD, filtri, drag & drop e persistenza locale." },
      { kind: "list", value: "Componenti: TaskList, TaskCard, TaskForm, FilterBar|Stato: useReducer + Context|Persistenza: localStorage hook|UI: animazioni con Framer Motion" },
    ]},
    l12: { title: "Implementazione Task Manager", type: "Progetto", duration: 45, content: [
      { kind: "text", value: "Implementiamo il Task Manager completo con tutte le feature pianificate." },
      { kind: "code", value: "// TaskContext.tsx\nconst TaskContext = createContext<TaskContextType | null>(null);\n\nexport function TaskProvider({ children }: { children: React.ReactNode }) {\n  const [tasks, dispatch] = useReducer(taskReducer, [], () => {\n    const saved = localStorage.getItem('tasks');\n    return saved ? JSON.parse(saved) : [];\n  });\n\n  useEffect(() => {\n    localStorage.setItem('tasks', JSON.stringify(tasks));\n  }, [tasks]);\n\n  return (\n    <TaskContext.Provider value={{ tasks, dispatch }}>\n      {children}\n    </TaskContext.Provider>\n  );\n}\n\nexport const useTasks = () => {\n  const ctx = useContext(TaskContext);\n  if (!ctx) throw new Error('useTasks must be used within TaskProvider');\n  return ctx;\n};" },
    ]},
    l13: { title: "Testing e deploy", type: "Pratica", duration: 30, content: [
      { kind: "text", value: "Testiamo i componenti con React Testing Library e facciamo deploy su Vercel." },
      { kind: "code", value: "import { render, screen, fireEvent } from '@testing-library/react';\n\ntest('aggiunge un task', () => {\n  render(<TaskApp />);\n  const input = screen.getByPlaceholderText('Nuovo task...');\n  fireEvent.change(input, { target: { value: 'Studiare React' } });\n  fireEvent.submit(screen.getByRole('form'));\n  expect(screen.getByText('Studiare React')).toBeInTheDocument();\n});\n\ntest('completa un task', () => {\n  render(<TaskApp />);\n  fireEvent.click(screen.getByText('✓'));\n  expect(screen.getByText('Studiare React')).toHaveClass('done');\n});" },
    ]},
  },

  // ── Node.js ──
  nodejs: {
    l1: { title: "Cos'è Node.js e event loop", type: "Teoria", duration: 10, content: [
      { kind: "text", value: "Node.js permette di eseguire JavaScript lato server. Il suo event loop non-blocking lo rende ideale per applicazioni I/O-intensive." },
      { kind: "code", value: "// Il tuo primo server Node.js\nconst http = require('http');\n\nconst server = http.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'application/json' });\n  res.end(JSON.stringify({ message: 'Ciao da Node.js!' }));\n});\n\nserver.listen(3000, () => {\n  console.log('Server attivo su http://localhost:3000');\n});" },
    ]},
    l2: { title: "Setup progetto Node.js", type: "Pratica", duration: 15, content: [
      { kind: "text", value: "Configuriamo un progetto Node.js professionale con TypeScript, ESLint e struttura modulare." },
      { kind: "code", value: "# Inizializzazione\nmkdir api-server && cd api-server\nnpm init -y\nnpm install express cors dotenv\nnpm install -D typescript @types/express @types/node ts-node\n\n# Struttura\nsrc/\n  ├── index.ts      # Entry point\n  ├── routes/       # Route handlers\n  ├── middleware/    # Middleware custom\n  ├── services/     # Business logic\n  └── utils/        # Helpers" },
    ]},
    l3: { title: "Prima API REST", type: "Progetto", duration: 20, content: [
      { kind: "text", value: "Costruiamo una API REST per gestire una lista di corsi con Express e TypeScript." },
      { kind: "code", value: "import express from 'express';\nimport cors from 'cors';\n\nconst app = express();\napp.use(cors());\napp.use(express.json());\n\nlet courses = [\n  { id: 1, title: 'JavaScript', level: 'beginner' },\n  { id: 2, title: 'React', level: 'intermediate' },\n];\n\napp.get('/api/courses', (req, res) => {\n  res.json(courses);\n});\n\napp.post('/api/courses', (req, res) => {\n  const course = { id: courses.length + 1, ...req.body };\n  courses.push(course);\n  res.status(201).json(course);\n});\n\napp.listen(3000);" },
    ]},
    l4: { title: "Moduli e npm", type: "Teoria", duration: 25, content: [
      { kind: "text", value: "Node.js usa il sistema di moduli per organizzare il codice. npm è il package manager con oltre 2 milioni di pacchetti." },
      { kind: "code", value: "// ES Modules (consigliato)\nimport { readFile } from 'fs/promises';\nimport path from 'path';\n\n// Modulo custom\n// src/utils/logger.ts\nexport function log(message: string, level = 'info') {\n  const timestamp = new Date().toISOString();\n  console.log(`[${timestamp}] [${level.toUpperCase()}] ${message}`);\n}\n\n// Uso\nimport { log } from './utils/logger.js';\nlog('Server avviato');" },
    ]},
    l5: { title: "File system e streams", type: "Teoria", duration: 30, content: [
      { kind: "text", value: "Il modulo fs di Node.js gestisce file e directory. Gli streams sono perfetti per file di grandi dimensioni." },
      { kind: "code", value: "import { readFile, writeFile, readdir } from 'fs/promises';\nimport { createReadStream, createWriteStream } from 'fs';\nimport { pipeline } from 'stream/promises';\nimport { createGzip } from 'zlib';\n\n// Leggere un file\nconst data = await readFile('config.json', 'utf-8');\nconst config = JSON.parse(data);\n\n// Stream per file grandi\nawait pipeline(\n  createReadStream('access.log'),\n  createGzip(),\n  createWriteStream('access.log.gz')\n);\nconsole.log('File compresso!');" },
    ]},
    l6: { title: "Express middleware e routing", type: "Teoria", duration: 35, content: [
      { kind: "text", value: "I middleware Express sono funzioni che processano la request/response in sequenza. Sono il cuore dell'architettura Express." },
      { kind: "code", value: "// Middleware di logging\nfunction logger(req, res, next) {\n  console.log(`${req.method} ${req.url}`);\n  next();\n}\n\n// Middleware di autenticazione\nfunction auth(req, res, next) {\n  const token = req.headers.authorization?.split(' ')[1];\n  if (!token) return res.status(401).json({ error: 'Token mancante' });\n  try {\n    req.user = jwt.verify(token, process.env.JWT_SECRET);\n    next();\n  } catch {\n    res.status(403).json({ error: 'Token non valido' });\n  }\n}\n\napp.use(logger);\napp.get('/api/profile', auth, (req, res) => {\n  res.json(req.user);\n});" },
    ]},
    l7: { title: "Environment variables e config", type: "Teoria", duration: 20, content: [
      { kind: "text", value: "Le variabili d'ambiente separano la configurazione dal codice. Mai committare segreti nel repository!" },
      { kind: "code", value: "// .env (NON committare!)\nDATABASE_URL=postgresql://user:pass@localhost/db\nJWT_SECRET=super-segreto-123\nPORT=3000\n\n// config.ts\nimport dotenv from 'dotenv';\ndotenv.config();\n\nexport const config = {\n  port: parseInt(process.env.PORT || '3000'),\n  dbUrl: process.env.DATABASE_URL!,\n  jwtSecret: process.env.JWT_SECRET!,\n} as const;" },
      { kind: "tip", value: "Aggiungi .env al .gitignore. Crea un .env.example con le variabili senza valori come documentazione." },
    ]},
    l8: { title: "Pattern backend comuni", type: "Pratica", duration: 30, content: [
      { kind: "text", value: "Architetture e pattern usati in ogni backend Node.js professionale." },
      { kind: "heading", value: "Service layer pattern" },
      { kind: "code", value: "// services/course.service.ts\nexport class CourseService {\n  async findAll(filters?: CourseFilters) {\n    return prisma.course.findMany({\n      where: filters,\n      include: { modules: true },\n    });\n  }\n\n  async create(data: CreateCourseDTO) {\n    return prisma.course.create({ data });\n  }\n}\n\n// routes/courses.ts\nconst courseService = new CourseService();\n\nrouter.get('/', async (req, res) => {\n  const courses = await courseService.findAll(req.query);\n  res.json(courses);\n});" },
    ]},
    l9: { title: "Error handling e validazione", type: "Teoria", duration: 25, content: [
      { kind: "text", value: "Un buon error handling è la differenza tra un'app professionale e un prototipo." },
      { kind: "code", value: "// Error handler globale\napp.use((err, req, res, next) => {\n  console.error(err.stack);\n  \n  if (err instanceof ValidationError) {\n    return res.status(422).json({ errors: err.fields });\n  }\n  if (err instanceof NotFoundError) {\n    return res.status(404).json({ error: err.message });\n  }\n  \n  res.status(500).json({ error: 'Errore interno del server' });\n});\n\n// Validazione con Zod\nimport { z } from 'zod';\n\nconst CreateCourseSchema = z.object({\n  title: z.string().min(3).max(100),\n  level: z.enum(['beginner', 'intermediate', 'advanced']),\n});\n\nrouter.post('/', (req, res) => {\n  const data = CreateCourseSchema.parse(req.body);\n  // data è type-safe qui\n});" },
    ]},
    l10: { title: "Best practices Node.js", type: "Teoria", duration: 20, content: [
      { kind: "text", value: "Regole d'oro per backend Node.js robusti e sicuri." },
      { kind: "list", value: "Mai fidarsi dell'input utente — valida sempre|Usa variabili d'ambiente per i segreti|Gestisci gli errori centralmente|Usa un ORM (Prisma) per le query DB|Implementa rate limiting|Logga gli errori ma non i dati sensibili|Usa HTTPS in produzione|Testa gli endpoint con Supertest" },
    ]},
    l11: { title: "Pianificazione progetto API", type: "Progetto", duration: 15, content: [
      { kind: "text", value: "Costruiremo un'API completa per un blog con autenticazione, CRUD articoli e commenti." },
      { kind: "list", value: "Auth: registrazione, login, JWT refresh|Articles: CRUD con pagination e filtri|Comments: annidati con reply|Upload: immagini con multer" },
    ]},
    l12: { title: "Implementazione Blog API", type: "Progetto", duration: 45, content: [
      { kind: "text", value: "Implementiamo l'API del blog con Express, Prisma e JWT." },
      { kind: "code", value: "// routes/articles.ts\nrouter.get('/', async (req, res) => {\n  const { page = 1, limit = 10, tag, search } = req.query;\n  const where = {\n    ...(tag && { tags: { some: { name: tag } } }),\n    ...(search && { title: { contains: search, mode: 'insensitive' } }),\n  };\n  const articles = await prisma.article.findMany({\n    where,\n    include: { author: { select: { name: true } }, tags: true },\n    skip: (page - 1) * limit,\n    take: limit,\n    orderBy: { createdAt: 'desc' },\n  });\n  const total = await prisma.article.count({ where });\n  res.json({ articles, total, pages: Math.ceil(total / limit) });\n});" },
    ]},
    l13: { title: "Testing e deploy API", type: "Pratica", duration: 30, content: [
      { kind: "text", value: "Testiamo ogni endpoint e facciamo deploy su un server di produzione." },
      { kind: "code", value: "// __tests__/articles.test.ts\nimport request from 'supertest';\nimport { app } from '../src/app';\n\ndescribe('Articles API', () => {\n  it('GET /api/articles returns articles', async () => {\n    const res = await request(app).get('/api/articles');\n    expect(res.status).toBe(200);\n    expect(res.body.articles).toBeInstanceOf(Array);\n  });\n\n  it('POST /api/articles requires auth', async () => {\n    const res = await request(app)\n      .post('/api/articles')\n      .send({ title: 'Test' });\n    expect(res.status).toBe(401);\n  });\n});" },
    ]},
  },
};

// Genera contenuto generico per tecnologie non specificate
function generateGenericLessons(techName: string): LessonMap {
  return {
    l1: { title: `Cos'è ${techName} e perché impararlo`, type: "Teoria", duration: 10, content: [
      { kind: "text", value: `${techName} è una delle tecnologie più richieste nel mondo dello sviluppo web moderno. In questa lezione scoprirai le sue caratteristiche principali e perché dovresti impararlo.` },
      { kind: "heading", value: "Caratteristiche chiave" },
      { kind: "text", value: `${techName} offre un ecosistema ricco di strumenti e una community attiva che lo rendono una scelta eccellente per sviluppatori di tutti i livelli.` },
      { kind: "tip", value: "Segui le lezioni in ordine e pratica ogni concetto prima di passare al successivo." },
    ]},
    l2: { title: "Setup dell'ambiente di sviluppo", type: "Pratica", duration: 15, content: [
      { kind: "text", value: `Configuriamo l'ambiente per lavorare con ${techName}. Avrai bisogno di un editor di codice moderno e degli strumenti specifici per questa tecnologia.` },
      { kind: "heading", value: "Strumenti necessari" },
      { kind: "list", value: `Visual Studio Code con estensioni per ${techName}|Node.js per gli strumenti di build|Terminal per comandi CLI|Browser moderno per testing` },
    ]},
    l3: { title: "Il tuo primo progetto", type: "Progetto", duration: 20, content: [
      { kind: "text", value: `Mettiamo in pratica le basi creando un piccolo progetto con ${techName}. Questo ti darà la confidenza per affrontare i concetti più avanzati.` },
      { kind: "tip", value: "Non preoccuparti se non capisci tutto subito. La pratica costante è la chiave per imparare." },
    ]},
    l4: { title: "Sintassi e concetti base", type: "Teoria", duration: 25, content: [
      { kind: "text", value: `La sintassi di ${techName} ha le sue particolarità. In questa lezione vedremo i costrutti fondamentali che userai quotidianamente.` },
      { kind: "heading", value: "Concetti chiave" },
      { kind: "text", value: "Ogni tecnologia ha i suoi pattern e le sue convenzioni. Conoscerli ti renderà più produttivo fin da subito." },
    ]},
    l5: { title: "Strutture dati e pattern", type: "Teoria", duration: 30, content: [
      { kind: "text", value: "Le strutture dati sono il fondamento di qualsiasi applicazione. Vediamo come organizzare e manipolare i dati in modo efficiente." },
      { kind: "heading", value: "Pattern comuni" },
      { kind: "text", value: `${techName} offre diversi modi per strutturare i dati. Scegliere il pattern giusto dipende dal caso d'uso.` },
    ]},
    l6: { title: "Funzionalità avanzate", type: "Teoria", duration: 35, content: [
      { kind: "text", value: `Le funzionalità avanzate di ${techName} ti permettono di costruire applicazioni complesse e performanti.` },
      { kind: "heading", value: "Tecniche avanzate" },
      { kind: "text", value: "Questi concetti sono usati quotidianamente dai professionisti nel settore." },
    ]},
    l7: { title: "Integrazione e ecosistema", type: "Teoria", duration: 20, content: [
      { kind: "text", value: `${techName} si integra perfettamente con molte altre tecnologie. Vediamo le integrazioni più comuni e utili.` },
    ]},
    l8: { title: "Pattern professionali", type: "Pratica", duration: 30, content: [
      { kind: "text", value: "Questi pattern sono usati nelle codebase professionali e ti prepareranno per il mondo del lavoro." },
    ]},
    l9: { title: "Gestione errori", type: "Teoria", duration: 25, content: [
      { kind: "text", value: "Una corretta gestione degli errori è ciò che distingue un'applicazione amatoriale da una professionale." },
    ]},
    l10: { title: "Best practices", type: "Teoria", duration: 20, content: [
      { kind: "text", value: `Seguire le best practices di ${techName} ti aiuterà a scrivere codice pulito, manutenibile e performante.` },
      { kind: "list", value: "Organizzazione del codice modulare|Naming conventions chiare|Testing automatizzato|Documentazione dei punti critici|Performance optimization|Code review e pair programming" },
    ]},
    l11: { title: "Pianificazione progetto", type: "Progetto", duration: 15, content: [
      { kind: "text", value: "Prima di scrivere codice, pianifichiamo il nostro progetto finale. Una buona pianificazione riduce gli errori." },
    ]},
    l12: { title: "Implementazione progetto", type: "Progetto", duration: 45, content: [
      { kind: "text", value: "Implementiamo il progetto step by step, applicando tutto ciò che abbiamo imparato nelle lezioni precedenti." },
    ]},
    l13: { title: "Testing e deploy", type: "Pratica", duration: 30, content: [
      { kind: "text", value: "Testiamo il nostro progetto e prepariamolo per la produzione. Il deploy è l'ultimo passo del ciclo di sviluppo." },
    ]},
  };
}

// Mappatura slug corso → chiave TECH_LESSONS
function getSlugTechKey(slug: string): string {
  // Mappatura diretta per slug noti
  const directMap: Record<string, string> = {
    "html5-fondamentale": "html",
    "html-semantico-accessibilita": "html",
    "form-html-avanzati": "html",
    "multimedia-html5": "html",
    "html-email-template": "html",
    "meta-tag-seo": "html",
    "html-canvas-svg": "html",
    "web-components-nativi": "html",
    "css-fondamentale": "css",
    "css-layout-flexbox-grid": "css",
    "css-responsivo-mobile-first": "css",
    "css-animazioni-transizioni": "css",
    "css-architettura-bem-itcss": "css",
    "css-variabili-custom-properties": "css",
    "sass-preprocessore": "css",
    "css-moderno-container-queries": "css",
    "javascript-fondamentale": "javascript",
    "javascript-es6-plus": "javascript",
    "javascript-dom-eventi": "javascript",
    "javascript-asincrono": "javascript",
    "javascript-oop": "javascript",
    "javascript-funzionale": "javascript",
    "javascript-design-patterns": "javascript",
    "javascript-performance": "javascript",
    "typescript-fondamentale": "typescript",
    "typescript-avanzato": "typescript",
    "typescript-react": "typescript",
    "typescript-design-patterns": "typescript",
    "typescript-full-stack": "typescript",
    "react-fondamentale": "react",
    "react-hooks-avanzati": "react",
    "react-state-management": "react",
    "react-router-navigazione": "react",
    "react-performance": "react",
    "react-testing": "react",
    "react-design-patterns": "react",
    "react-component-library": "react",
    "react-server-components": "react",
    "nodejs-fondamentale": "nodejs",
    "nodejs-express-api": "nodejs",
    "nodejs-autenticazione": "nodejs",
    "nodejs-database-prisma": "nodejs",
    "nodejs-microservizi": "nodejs",
    "nodejs-performance": "nodejs",
    "nodejs-testing": "nodejs",
    "nodejs-real-time-websocket": "nodejs",
  };

  if (directMap[slug]) return directMap[slug];

  // Fallback: prova a estrarre la tech dal slug
  if (slug.startsWith("html")) return "html";
  if (slug.startsWith("css")) return "css";
  if (slug.startsWith("javascript") || slug.startsWith("js-")) return "javascript";
  if (slug.startsWith("typescript") || slug.startsWith("ts-")) return "typescript";
  if (slug.startsWith("react")) return "react";
  if (slug.startsWith("nodejs") || slug.startsWith("node-")) return "nodejs";
  if (slug.startsWith("nextjs") || slug.startsWith("next-")) return "react"; // Next.js uses React patterns
  if (slug.startsWith("vue") || slug.startsWith("angular")) return "javascript";
  if (slug.startsWith("express")) return "nodejs";
  if (slug.startsWith("tailwind")) return "css";
  if (slug.startsWith("php") || slug.startsWith("laravel")) return "javascript"; // generic fallback
  if (slug.startsWith("docker") || slug.startsWith("git")) return "nodejs";

  return ""; // will trigger generic
}

export function getLessonContent(slug: string, lessonId: string): LessonContent {
  const techKey = getSlugTechKey(slug);

  // Prova prima le lezioni specifiche
  if (TECH_LESSONS[techKey]?.[lessonId]) {
    return TECH_LESSONS[techKey][lessonId];
  }

  // Trova il nome della tecnologia dal slug
  const techName = slug.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
  const genericLessons = generateGenericLessons(techName);

  return genericLessons[lessonId] || {
    title: "Contenuto della lezione",
    type: "Teoria",
    duration: 20,
    content: [
      { kind: "text", value: "Contenuto della lezione in fase di sviluppo. Torna presto per aggiornamenti!" },
    ],
  };
}
