import type { Exercise } from "@/lib/exercises-data";

export interface ExerciseDetail {
  instructions: string;
  hints: string[];
  starterCode: string;
  testCases: { input: string; expected: string }[];
  validationChecks: string[];
}

const CUSTOM_DETAILS: Record<string, ExerciseDetail> = {
  "css-1": {
    instructions:
      "Dato il seguente HTML, scrivi le regole CSS necessarie per:\n\n1. Selezionare solo il primo paragrafo dentro `.container` e renderlo bold\n2. Selezionare tutti i link visitati dentro `.nav` e cambiare il colore in grigio\n3. Selezionare l'ultimo elemento di ogni lista `.menu` e aggiungere un bordo inferiore\n4. Usare il selettore `:not()` per stilizzare tutti i bottoni tranne quelli con classe `.disabled`\n\nConsegna la soluzione mantenendo il CSS leggibile e commentato.",
    hints: [
      "Usa :first-child o :first-of-type per il primo paragrafo.",
      "Il selettore :visited funziona solo sui link <a>.",
      ":last-child seleziona l'ultimo figlio del contenitore.",
      ":not(.disabled) ti permette di escludere i bottoni non validi.",
    ],
    starterCode:
      "/* 1. Primo paragrafo bold */\n\n/* 2. Link visitati grigi */\n\n/* 3. Ultimo elemento menu */\n\n/* 4. Bottoni non disabled */\n",
    testCases: [
      { input: ".container p:first-child", expected: "font-weight: bold" },
      { input: ".nav a:visited", expected: "color: gray" },
      { input: ".menu li:last-child", expected: "border-bottom applicato" },
      { input: "button:not(.disabled)", expected: "stili applicati solo ai bottoni attivi" },
    ],
    validationChecks: [".container", ":visited", ":last-child", ":not"],
  },
  "js-1": {
    instructions:
      "Dato un array di studenti, implementa le seguenti funzioni:\n\n1. `getNames(students)` per restituire un array con solo i nomi\n2. `getPassingStudents(students)` per filtrare gli studenti con voto >= 6\n3. `getAverageGrade(students)` per calcolare la media dei voti\n4. `getTopStudent(students)` per trovare lo studente con il voto più alto\n\nMantieni funzioni pure e usa gli array methods moderni.",
    hints: [
      "Array.map() trasforma ogni elemento dell'array.",
      "Array.filter() ti permette di tenere solo gli studenti promossi.",
      "Array.reduce() è perfetto per calcolare la media.",
      "Per il top student puoi usare reduce confrontando grade.",
    ],
    starterCode:
      "const students = [\n  { name: 'Marco', grade: 8 },\n  { name: 'Sara', grade: 5 },\n  { name: 'Luca', grade: 9 },\n  { name: 'Elena', grade: 4 },\n  { name: 'Andrea', grade: 7 },\n];\n\nfunction getNames(students) {\n  // Il tuo codice qui\n}\n\nfunction getPassingStudents(students) {\n  // Il tuo codice qui\n}\n\nfunction getAverageGrade(students) {\n  // Il tuo codice qui\n}\n\nfunction getTopStudent(students) {\n  // Il tuo codice qui\n}\n",
    testCases: [
      { input: "getNames(students)", expected: "['Marco', 'Sara', 'Luca', 'Elena', 'Andrea']" },
      { input: "getPassingStudents(students).length", expected: "3" },
      { input: "getAverageGrade(students)", expected: "6.6" },
      { input: "getTopStudent(students).name", expected: "'Luca'" },
    ],
    validationChecks: ["map", "filter", "reduce", "getTopStudent"],
  },
};

const TECHNOLOGY_SNIPPETS: Record<string, { starter: string; checks: string[]; hints: string[] }> = {
  HTML: {
    starter: "<main>\n  <section>\n    <h1>Titolo esercizio</h1>\n    <p>Completa il markup semantico richiesto.</p>\n  </section>\n</main>\n",
    checks: ["<main", "<section", "<h1"],
    hints: [
      "Parti dalla semantica: scegli i tag prima del contenuto.",
      "Aggiungi sempre attributi accessibili quando il contesto lo richiede.",
    ],
  },
  CSS: {
    starter: ".component {\n  display: grid;\n  gap: 1rem;\n}\n\n.component__item {\n  /* completa qui */\n}\n",
    checks: ["{", ";", "}"],
    hints: [
      "Scegli la tecnica giusta tra Flexbox e Grid in base al layout.",
      "Riduci la specificita e usa classi descrittive.",
    ],
  },
  JavaScript: {
    starter: "function solve(input) {\n  // Scrivi qui la logica principale\n  return input;\n}\n\nexport { solve };\n",
    checks: ["function", "return"],
    hints: [
      "Scomponi il problema in piccole funzioni pure.",
      "Aggiungi guard clause per i casi limite.",
    ],
  },
  TypeScript: {
    starter: "type Payload = {\n  id: string;\n  value: unknown;\n};\n\nfunction solve(payload: Payload) {\n  return payload;\n}\n\nexport { solve };\n",
    checks: ["type", ":", "export"],
    hints: [
      "Tipizza prima gli input e solo dopo implementa la logica.",
      "Usa union, generics o type guards se il dominio lo richiede.",
    ],
  },
  PHP: {
    starter: "<?php\n\nfunction handleRequest(array $input): array\n{\n    return $input;\n}\n",
    checks: ["<?php", "function", "return"],
    hints: [
      "Usa funzioni piccole e prepared statements quando tocchi dati esterni.",
      "Valida l'input prima di restituire una risposta.",
    ],
  },
  "Node.js": {
    starter: "const http = require('node:http');\n\nfunction createApp() {\n  return http.createServer((req, res) => {\n    res.end('ok');\n  });\n}\n\nmodule.exports = { createApp };\n",
    checks: ["require", "createServer", "module.exports"],
    hints: [
      "Separa configurazione, logica e side effects del runtime.",
      "Pensa al flusso request-response prima di scrivere il codice.",
    ],
  },
  React: {
    starter: "import { useState } from 'react';\n\nexport function ExerciseComponent() {\n  const [value, setValue] = useState('');\n\n  return <div>{value}</div>;\n}\n",
    checks: ["useState", "return", "<div"],
    hints: [
      "Mantieni lo stato minimale e derivane il resto durante il render.",
      "Estrarre hook o componenti ti aiuta a rendere la soluzione piu leggibile.",
    ],
  },
  "Next.js": {
    starter: "export default function Page() {\n  return (\n    <section>\n      <h1>Esercizio Next.js</h1>\n    </section>\n  );\n}\n",
    checks: ["export default function", "return", "<section"],
    hints: [
      "Distingui chiaramente cosa vive lato server e cosa richiede interattivita client.",
      "Pensa a routing, metadata e data fetching come parte della soluzione.",
    ],
  },
  "Vue.js": {
    starter: "<script setup>\nimport { ref } from 'vue';\n\nconst value = ref('');\n</script>\n\n<template>\n  <div>{{ value }}</div>\n</template>\n",
    checks: ["<script setup>", "ref(", "<template>"],
    hints: [
      "Con Composition API tieni separati stato, effetti e computed.",
      "Nomina chiaramente ref e reactive per evitare ambiguita.",
    ],
  },
  Angular: {
    starter: "import { Component } from '@angular/core';\n\n@Component({\n  selector: 'app-exercise',\n  template: `<p>exercise works!</p>`,\n})\nexport class ExerciseComponent {}\n",
    checks: ["@Component", "template", "export class"],
    hints: [
      "Lavora con componenti e servizi ben separati.",
      "Nei form reattivi definisci prima struttura e validazione.",
    ],
  },
  PostgreSQL: {
    starter: "SELECT id, name\nFROM users\nWHERE active = true\nORDER BY created_at DESC;\n",
    checks: ["SELECT", "FROM", "WHERE"],
    hints: [
      "Parti dal dataset minimo e aggiungi join o aggregazioni solo quando servono.",
      "Usa alias leggibili e controlla sempre il piano di esecuzione nelle query avanzate.",
    ],
  },
  MongoDB: {
    starter: "db.collection.aggregate([\n  { $match: { active: true } },\n  { $project: { _id: 1, name: 1 } },\n]);\n",
    checks: ["aggregate", "$match", "$project"],
    hints: [
      "Costruisci la pipeline un passo alla volta e verifica l'output di ogni stage.",
      "Scegli bene tra embedding e referencing in base ai pattern di lettura.",
    ],
  },
  Express: {
    starter: "import express from 'express';\n\nconst app = express();\napp.use(express.json());\n\napp.get('/health', (_req, res) => {\n  res.json({ ok: true });\n});\n\nexport { app };\n",
    checks: ["express", "app.", "res."],
    hints: [
      "Centralizza validazione ed error handling nei middleware.",
      "Tieni le route sottili e sposta la logica nei servizi.",
    ],
  },
  "Tailwind CSS": {
    starter: "export default function Component() {\n  return (\n    <div className=\"grid gap-4 rounded-2xl border p-6\">\n      <h2 className=\"text-xl font-semibold\">Tailwind Challenge</h2>\n    </div>\n  );\n}\n",
    checks: ["className", "grid", "p-"],
    hints: [
      "Ragiona per composizione di utility, non per override successivi.",
      "Estrai componenti o varianti quando la classe diventa ripetitiva.",
    ],
  },
  Git: {
    starter: "# Scrivi qui i comandi Git necessari\n# Esempio:\n# git checkout -b feature/my-task\n",
    checks: ["git"],
    hints: [
      "Pensa prima allo stato del repository e poi alla sequenza di comandi minima.",
      "Evita operazioni distruttive se puoi ottenere lo stesso risultato in modo reversibile.",
    ],
  },
  Docker: {
    starter: "FROM node:20-alpine AS base\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\n\nCOPY . .\nCMD [\"npm\", \"run\", \"start\"]\n",
    checks: ["FROM", "WORKDIR", "CMD"],
    hints: [
      "Riduci il peso dell'immagine separando build e runtime.",
      "Ordina i layer per sfruttare la cache il piu possibile.",
    ],
  },
  Prisma: {
    starter: "model User {\n  id    String @id @default(cuid())\n  email String @unique\n}\n",
    checks: ["model", "@id", "@unique"],
    hints: [
      "Disegna prima le relazioni e solo dopo scrivi migration e query.",
      "Usa nomi coerenti tra schema, client e dominio applicativo.",
    ],
  },
};

function numberedTasks(exercise: Exercise): string[] {
  const common = [
    `Implementa una soluzione completa per: ${exercise.title}.`,
    "Mantieni codice o query leggibili, modulari e pronti per revisione.",
    `Copri i casi limite coerenti con il livello ${exercise.difficulty.toLowerCase()}.`,
  ];

  if (exercise.technology === "React" || exercise.technology === "Next.js") {
    return [...common, "Gestisci correttamente stato, feedback utente e struttura dei componenti."];
  }

  if (exercise.technology === "PostgreSQL" || exercise.technology === "MongoDB") {
    return [...common, "Verifica che la soluzione produca il dataset atteso e sia ottimizzabile."];
  }

  if (exercise.technology === "Git") {
    return [...common, "Ordina i comandi in sequenza logica e spiega i punti delicati con un commento."];
  }

  return [...common, "Aggiungi almeno una scelta tecnica difendibile e coerente con il contesto."];
}

function buildInstructions(exercise: Exercise): string {
  const tasks = numberedTasks(exercise)
    .map((task, index) => `${index + 1}. ${task}`)
    .join("\n");

  return [
    exercise.description,
    "Consegna",
    tasks,
    "Criteri di valutazione",
    `La soluzione deve rispettare la tecnologia ${exercise.technology}, essere adatta al livello ${exercise.difficulty.toLowerCase()} e permetterti di ottenere ${exercise.points} XP superando i controlli locali.`,
  ].join("\n\n");
}

function buildHints(exercise: Exercise, snippet: { hints: string[] }): string[] {
  return [
    ...snippet.hints,
    `Rileggi il testo dell'esercizio: spesso il titolo '${exercise.title}' suggerisce gia pattern o API da usare.`,
    `Se resti bloccato, prova a scrivere prima una versione minima che soddisfi un solo requisito e iterala.`,
  ].slice(0, 4);
}

function buildTestCases(exercise: Exercise, checks: string[]): { input: string; expected: string }[] {
  const generic = [
    { input: "Struttura minima", expected: `La soluzione contiene i costrutti chiave di ${exercise.technology}.` },
    { input: "Casi base", expected: "Il comportamento principale e coperto senza errori evidenti." },
    { input: "Qualita codice", expected: "La soluzione resta leggibile e coerente con il livello richiesto." },
  ];

  return checks.slice(0, 3).map((check, index) => ({
    input: `Controllo ${index + 1}: presenza di '${check}'`,
    expected: "Il costrutto richiesto compare nella soluzione.",
  })).concat(generic).slice(0, 4);
}

export function getExerciseDetails(exercise: Exercise): ExerciseDetail {
  const custom = CUSTOM_DETAILS[exercise.id];
  if (custom) {
    return custom;
  }

  const snippet = TECHNOLOGY_SNIPPETS[exercise.technology] ?? TECHNOLOGY_SNIPPETS.JavaScript;

  return {
    instructions: buildInstructions(exercise),
    hints: buildHints(exercise, snippet),
    starterCode: snippet.starter,
    testCases: buildTestCases(exercise, snippet.checks),
    validationChecks: snippet.checks,
  };
}