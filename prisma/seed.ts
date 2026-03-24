import { Prisma, PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";
import { MOCK_COURSES } from "../src/lib/courses-data";
import { EXERCISES } from "../src/lib/exercises-data";
import { getExerciseDetails } from "../src/lib/exercise-details-data";
import { getProjectDetails } from "../src/lib/projects-details-data";
import { MOCK_PROJECTS } from "../src/lib/projects-data";

const prisma = new PrismaClient();

function mapExerciseDifficulty(level: string) {
  if (level === "Principiante") return "BEGINNER" as const;
  if (level === "Intermedio") return "INTERMEDIATE" as const;
  return "ADVANCED" as const;
}

function resolveCategorySlug(category?: string, technology?: string, stack: string[] = []) {
  const normalized = (category || technology || stack[0] || "").toLowerCase();

  if (["postgresql", "mongodb", "mysql", "database", "prisma"].includes(normalized)) return "database";
  if (["docker", "git", "devops", "performance"].includes(normalized)) return "devops";
  if (["nodejs", "expressjs", "express", "php", "laravel", "nestjs", "api", "cms", "sicurezza"].includes(normalized)) return "backend";
  return "frontend";
}

function resolveTechnologySlug(label?: string, stack: string[] = []) {
  const raw = (label || stack[0] || "javascript").toLowerCase();
  const directMap: Record<string, string> = {
    html: "html",
    css: "css",
    javascript: "javascript",
    typescript: "typescript",
    php: "php",
    "node.js": "nodejs",
    nodejs: "nodejs",
    react: "react",
    "next.js": "nextjs",
    nextjs: "nextjs",
    "vue.js": "vuejs",
    vuejs: "vuejs",
    angular: "angular",
    express: "express",
    expressjs: "express",
    laravel: "laravel",
    tailwindcss: "tailwindcss",
    "tailwind css": "tailwindcss",
    prisma: "prisma",
    postgresql: "postgresql",
    mongodb: "mongodb",
    git: "git",
    docker: "docker",
  };

  return directMap[raw] || "javascript";
}

function resolveCourseCategorySlug(category: string, technology: string) {
  const normalized = category.toLowerCase();
  const techSlug = resolveTechnologySlug(technology);

  if (["database"].includes(normalized) || ["postgresql", "mongodb", "mysql", "prisma"].includes(techSlug)) {
    return "database";
  }

  if (["devops", "git", "performance"].includes(normalized) || ["git", "docker"].includes(techSlug)) {
    return "devops";
  }

  if (["php", "nodejs", "api", "expressjs", "sicurezza", "cms"].includes(normalized) || ["php", "nodejs", "express", "laravel", "nestjs"].includes(techSlug)) {
    return "backend";
  }

  return "frontend";
}

async function main() {
  console.log("🌱 Seeding database...");

  // Clean up
  await prisma.activity.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.userBadge.deleteMany();
  await prisma.badge.deleteMany();
  await prisma.projectProgress.deleteMany();
  await prisma.exerciseSubmission.deleteMany();
  await prisma.quizAttempt.deleteMany();
  await prisma.quizQuestion.deleteMany();
  await prisma.quiz.deleteMany();
  await prisma.lessonProgress.deleteMany();
  await prisma.enrollment.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.module.deleteMany();
  await prisma.roadmapEdge.deleteMany();
  await prisma.roadmapNode.deleteMany();
  await prisma.exercise.deleteMany();
  await prisma.project.deleteMany();
  await prisma.course.deleteMany();
  await prisma.technology.deleteMany();
  await prisma.category.deleteMany();
  await prisma.account.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();

  // ── Users ──
  const adminPassword = await hash("admin1234", 12);
  const demoPassword = await hash("demo1234", 12);

  const admin = await prisma.user.create({
    data: {
      name: "Admin StackForge",
      email: "admin@stackforge.dev",
      password: adminPassword,
      role: "ADMIN",
      level: "ADVANCED",
      xp: 15000,
      streak: 60,
    },
  });

  const demo = await prisma.user.create({
    data: {
      name: "Demo User",
      email: "demo@stackforge.dev",
      password: demoPassword,
      role: "STUDENT",
      level: "INTERMEDIATE",
      xp: 4800,
      streak: 5,
    },
  });

  console.log("✅ Users created");

  // ── Categories ──
  const categories = await Promise.all([
    prisma.category.create({ data: { name: "Frontend", slug: "frontend", description: "Sviluppo lato client", icon: "Layout", color: "#61DAFB", order: 1 } }),
    prisma.category.create({ data: { name: "Backend", slug: "backend", description: "Sviluppo lato server", icon: "Server", color: "#339933", order: 2 } }),
    prisma.category.create({ data: { name: "Database", slug: "database", description: "Gestione dati", icon: "Database", color: "#4169E1", order: 3 } }),
    prisma.category.create({ data: { name: "DevOps", slug: "devops", description: "Strumenti e deployment", icon: "Cloud", color: "#2496ED", order: 4 } }),
  ]);

  const [frontend, backend, database, devops] = categories;
  console.log("✅ Categories created");

  // ── Technologies ──
  const techData = [
    { name: "HTML", slug: "html", icon: "html5", color: "#E34F26", type: "LANGUAGE" as const, order: 1 },
    { name: "CSS", slug: "css", icon: "css3", color: "#1572B6", type: "LANGUAGE" as const, order: 2 },
    { name: "JavaScript", slug: "javascript", icon: "javascript", color: "#F7DF1E", type: "LANGUAGE" as const, order: 3 },
    { name: "TypeScript", slug: "typescript", icon: "typescript", color: "#3178C6", type: "LANGUAGE" as const, order: 4 },
    { name: "PHP", slug: "php", icon: "php", color: "#777BB4", type: "LANGUAGE" as const, order: 5 },
    { name: "Node.js", slug: "nodejs", icon: "nodejs", color: "#339933", type: "LANGUAGE" as const, order: 6 },
    { name: "React", slug: "react", icon: "react", color: "#61DAFB", type: "FRONTEND_FRAMEWORK" as const, order: 7 },
    { name: "Next.js", slug: "nextjs", icon: "nextjs", color: "#000000", type: "FRONTEND_FRAMEWORK" as const, order: 8 },
    { name: "Vue.js", slug: "vuejs", icon: "vuejs", color: "#4FC08D", type: "FRONTEND_FRAMEWORK" as const, order: 9 },
    { name: "Angular", slug: "angular", icon: "angular", color: "#DD0031", type: "FRONTEND_FRAMEWORK" as const, order: 10 },
    { name: "Express", slug: "express", icon: "express", color: "#000000", type: "BACKEND_FRAMEWORK" as const, order: 10 },
    { name: "NestJS", slug: "nestjs", icon: "nestjs", color: "#E0234E", type: "BACKEND_FRAMEWORK" as const, order: 11 },
    { name: "Laravel", slug: "laravel", icon: "laravel", color: "#FF2D20", type: "BACKEND_FRAMEWORK" as const, order: 12 },
    { name: "Tailwind CSS", slug: "tailwindcss", icon: "tailwindcss", color: "#06B6D4", type: "LIBRARY" as const, order: 13 },
    { name: "Prisma", slug: "prisma", icon: "prisma", color: "#2D3748", type: "LIBRARY" as const, order: 14 },
    { name: "PostgreSQL", slug: "postgresql", icon: "postgresql", color: "#4169E1", type: "DATABASE" as const, order: 15 },
    { name: "MongoDB", slug: "mongodb", icon: "mongodb", color: "#47A248", type: "DATABASE" as const, order: 16 },
    { name: "Git", slug: "git", icon: "git", color: "#F05032", type: "TOOL" as const, order: 17 },
    { name: "Docker", slug: "docker", icon: "docker", color: "#2496ED", type: "TOOL" as const, order: 18 },
  ];

  const technologies: Record<string, { id: string }> = {};
  for (const t of techData) {
    const tech = await prisma.technology.create({ data: { ...t, description: `Impara ${t.name}` } });
    technologies[t.slug] = tech;
  }

  console.log("✅ Technologies created");

  // ── Courses ──
  const createdCoursesBySlug: Record<string, { id: string }> = {};

  for (const course of MOCK_COURSES) {
    const categorySlug = resolveCourseCategorySlug(course.category, course.technology);
    const technologySlug = resolveTechnologySlug(course.technology);
    const categoryRecord = { frontend, backend, database, devops }[categorySlug];
    const technologyRecord = technologies[technologySlug] ?? technologies.javascript;

    const createdCourse = await prisma.course.create({
      data: {
        title: course.title,
        slug: course.slug,
        description: course.description,
        excerpt: course.excerpt,
        coverImage: course.coverImage,
        level: course.level,
        duration: course.duration,
        published: true,
        featured: course.featured,
        order: Number(course.id),
        categoryId: categoryRecord.id,
        technologyId: technologyRecord.id,
        objectives: [
          `Completare il percorso ${course.title}`,
          `Applicare ${course.technology} in scenari reali`,
          `Consolidare competenze di livello ${course.level.toLowerCase()}`,
        ],
        prerequisites: course.level === "BEGINNER"
          ? []
          : [`Conoscenze base di ${course.technology}`, "Esperienza con HTML, CSS e JavaScript"],
      },
    });

    createdCoursesBySlug[course.slug] = createdCourse;
  }

  const htmlCourse = createdCoursesBySlug["html5-fondamentale"];
  const cssCourse = createdCoursesBySlug["css-fondamentale"];

  console.log("✅ Courses created");

  // ── Modules & Lessons ──
  const htmlMod1 = await prisma.module.create({
    data: { title: "Introduzione a HTML", slug: "intro-html", order: 1, courseId: htmlCourse.id },
  });
  const htmlMod2 = await prisma.module.create({
    data: { title: "Tag Semantici", slug: "tag-semantici", order: 2, courseId: htmlCourse.id },
  });

  const lessonData = [
    { title: "Cos'è HTML?", slug: "cose-html", content: "HTML (HyperText Markup Language) è il linguaggio standard per creare pagine web...", type: "THEORY" as const, duration: 10, order: 1, moduleId: htmlMod1.id },
    { title: "Struttura di un documento", slug: "struttura-documento", content: "Ogni documento HTML inizia con il doctype e contiene head e body...", type: "THEORY" as const, duration: 15, order: 2, moduleId: htmlMod1.id },
    { title: "Il tuo primo HTML", slug: "primo-html", content: "Crea il tuo primo file HTML e aprilo nel browser...", type: "PRACTICE" as const, duration: 20, order: 3, moduleId: htmlMod1.id },
    { title: "Header, Nav, Main, Footer", slug: "header-nav-main-footer", content: "I tag semantici danno significato alla struttura della pagina...", type: "THEORY" as const, duration: 15, order: 1, moduleId: htmlMod2.id },
    { title: "Article, Section, Aside", slug: "article-section-aside", content: "Organizza il contenuto in sezioni logiche e semantiche...", type: "THEORY" as const, duration: 12, order: 2, moduleId: htmlMod2.id },
  ];

  const lessons = [];
  for (const l of lessonData) {
    lessons.push(await prisma.lesson.create({ data: l }));
  }

  console.log("✅ Modules & Lessons created");

  // ── Enrollments & Progress for demo user ──
  await prisma.enrollment.create({
    data: { userId: demo.id, courseId: htmlCourse.id, progress: 65 },
  });
  await prisma.enrollment.create({
    data: { userId: demo.id, courseId: cssCourse.id, progress: 30 },
  });

  // Mark first 2 lessons as completed
  for (const lesson of lessons.slice(0, 2)) {
    await prisma.lessonProgress.create({
      data: { userId: demo.id, lessonId: lesson.id, completed: true, completedAt: new Date(), timeSpent: 900 },
    });
  }

  console.log("✅ Enrollments & Progress created");

  // ── Quiz ──
  const htmlQuiz = await prisma.quiz.create({
    data: {
      title: "Quiz HTML Fondamentale",
      description: "Verifica le tue conoscenze sulle basi di HTML5",
      courseId: htmlCourse.id,
      passingScore: 70,
    },
  });

  const quizQuestions = [
    { question: "Quale tag definisce il titolo della pagina?", options: ["<heading>", "<title>", "<h1>", "<meta>"], correctIndex: 1, explanation: "Il tag <title> definisce il titolo mostrato nella tab del browser." },
    { question: "Quale attributo è obbligatorio per il tag <img>?", options: ["title", "src", "width", "id"], correctIndex: 1, explanation: "L'attributo src specifica l'URL dell'immagine da visualizzare." },
    { question: "Quale tag è semanticamente corretto per la navigazione?", options: ["<div class='nav'>", "<nav>", "<menu>", "<navigation>"], correctIndex: 1, explanation: "Il tag <nav> è il tag semantico HTML5 per la navigazione." },
    { question: "Cosa significa HTML?", options: ["Hyper Trainer Marking Language", "HyperText Markup Language", "HyperText Marketing Language", "Hyper Tool Multi Language"], correctIndex: 1, explanation: "HTML sta per HyperText Markup Language." },
    { question: "Quale tag crea un link?", options: ["<link>", "<href>", "<a>", "<url>"], correctIndex: 2, explanation: "Il tag <a> (anchor) crea un collegamento ipertestuale." },
  ];

  for (let i = 0; i < quizQuestions.length; i++) {
    await prisma.quizQuestion.create({
      data: { ...quizQuestions[i], quizId: htmlQuiz.id, order: i + 1 },
    });
  }

  console.log("✅ Quiz created");

  // ── Exercises ──
  for (const exercise of EXERCISES) {
    const details = getExerciseDetails(exercise);
    const categorySlug = resolveCategorySlug(exercise.category, exercise.technology);
    const technologySlug = resolveTechnologySlug(exercise.technology);

    await prisma.exercise.create({
      data: {
        title: exercise.title,
        slug: exercise.id,
        description: exercise.description,
        difficulty: mapExerciseDifficulty(exercise.difficulty),
        instructions: details.instructions,
        starterCode: details.starterCode,
        expectedOutput: details.testCases.map((testCase) => `${testCase.input} => ${testCase.expected}`).join(" | "),
        hints: details.hints,
        categoryId: { frontend, backend, database, devops }[categorySlug].id,
        technologyId: technologies[technologySlug]?.id ?? technologies.javascript.id,
        points: exercise.points,
      },
    });
  }

  console.log("✅ Exercises created");

  // ── Projects ──
  for (const project of MOCK_PROJECTS) {
    const details = getProjectDetails(project.slug, project.title);
    const categorySlug = resolveCategorySlug(project.category, undefined, project.stack);
    const technologySlug = resolveTechnologySlug(project.category, project.stack);

    await prisma.project.create({
      data: {
        title: project.title,
        slug: project.slug,
        description: project.description,
        difficulty: project.difficulty,
        stack: project.stack,
        objectives: details.learningGoals,
        steps: details.steps as unknown as Prisma.InputJsonValue,
        categoryId: { frontend, backend, database, devops }[categorySlug].id,
        technologyId: technologies[technologySlug]?.id ?? technologies.javascript.id,
        duration: project.duration,
      },
    });
  }

  console.log("✅ Projects created");

  const cssExercise = await prisma.exercise.findUnique({ where: { slug: "css-1" } });
  const jsExercise = await prisma.exercise.findUnique({ where: { slug: "js-1" } });
  const landingPage = await prisma.project.findUnique({ where: { slug: "landing-page-moderna" } });

  if (cssExercise) {
    await prisma.exerciseSubmission.create({
      data: {
        userId: demo.id,
        exerciseId: cssExercise.id,
        code: "/* soluzione demo */\n.container p:first-child { font-weight: bold; }",
        passed: true,
        score: cssExercise.points,
      },
    });
  }

  if (jsExercise) {
    await prisma.exerciseSubmission.create({
      data: {
        userId: demo.id,
        exerciseId: jsExercise.id,
        code: "function getNames(students) { return students.map((student) => student.name); }",
        passed: true,
        score: jsExercise.points,
      },
    });
  }

  if (landingPage) {
    await prisma.projectProgress.create({
      data: {
        userId: demo.id,
        projectId: landingPage.id,
        currentStep: 3,
        completed: false,
      },
    });
  }

  // ── Badges ──
  const badgesData = [
    { name: "Primo Passo", description: "Completa la tua prima lezione", icon: "🎯", condition: "complete_1_lesson", xpReward: 50 },
    { name: "Studente Modello", description: "Completa 10 lezioni", icon: "📚", condition: "complete_10_lessons", xpReward: 200 },
    { name: "Quiz Master", description: "Supera 5 quiz", icon: "🧠", condition: "pass_5_quizzes", xpReward: 300 },
    { name: "Streak 7", description: "Mantieni una streak di 7 giorni", icon: "🔥", condition: "streak_7_days", xpReward: 150 },
    { name: "Full Stack", description: "Completa un corso frontend e uno backend", icon: "⚡", condition: "complete_frontend_and_backend", xpReward: 500 },
    { name: "Builder", description: "Completa il tuo primo progetto", icon: "🏗️", condition: "complete_1_project", xpReward: 250 },
    { name: "Problem Solver", description: "Risolvi 20 esercizi", icon: "💡", condition: "solve_20_exercises", xpReward: 300 },
    { name: "Community Hero", description: "Aiuta 10 altri studenti", icon: "🤝", condition: "help_10_students", xpReward: 400 },
  ];

  for (const b of badgesData) {
    const badge = await prisma.badge.create({ data: b });
    // Assign first 3 badges to demo user
    if (["Primo Passo", "Studente Modello", "Streak 7"].includes(b.name)) {
      await prisma.userBadge.create({
        data: { userId: demo.id, badgeId: badge.id },
      });
    }
  }

  console.log("✅ Badges created");

  // ── Roadmap Nodes ──
  const nodes = [
    { title: "HTML", description: "Le basi del web", x: 0, y: 0, type: "foundation", order: 1, technologyId: technologies["html"].id },
    { title: "CSS", description: "Stili e layout", x: 0, y: 1, type: "foundation", order: 2, technologyId: technologies["css"].id },
    { title: "JavaScript", description: "Programmazione web", x: 0, y: 2, type: "foundation", order: 3, technologyId: technologies["javascript"].id },
    { title: "TypeScript", description: "JS tipizzato", x: -1, y: 3, type: "skill", order: 4, technologyId: technologies["typescript"].id },
    { title: "React", description: "Libreria UI", x: -1, y: 4, type: "framework", order: 5, technologyId: technologies["react"].id },
    { title: "Next.js", description: "Framework React", x: -1, y: 5, type: "framework", order: 6, technologyId: technologies["nextjs"].id },
    { title: "Node.js", description: "JS lato server", x: 1, y: 3, type: "skill", order: 7, technologyId: technologies["nodejs"].id },
    { title: "Express", description: "Framework minimalista", x: 1, y: 4, type: "framework", order: 8, technologyId: technologies["express"].id },
    { title: "PostgreSQL", description: "Database relazionale", x: 1, y: 5, type: "database", order: 9, technologyId: technologies["postgresql"].id },
    { title: "Git", description: "Version control", x: 2, y: 2, type: "tool", order: 10, technologyId: technologies["git"].id },
  ];

  const createdNodes: Record<string, { id: string }> = {};
  for (const n of nodes) {
    const node = await prisma.roadmapNode.create({ data: n });
    createdNodes[n.title] = node;
  }

  const edges = [
    ["HTML", "CSS"], ["CSS", "JavaScript"], ["JavaScript", "TypeScript"],
    ["JavaScript", "Node.js"], ["TypeScript", "React"], ["React", "Next.js"],
    ["Node.js", "Express"], ["Express", "PostgreSQL"], ["JavaScript", "Git"],
  ];

  for (const [src, tgt] of edges) {
    await prisma.roadmapEdge.create({
      data: { sourceId: createdNodes[src].id, targetId: createdNodes[tgt].id },
    });
  }

  console.log("✅ Roadmap created");

  // ── Activity feed for demo user ──
  const activities = [
    { type: "lesson_completed", metadata: { lessonTitle: "Cos'è HTML?", courseTitle: "HTML Fondamentale" } },
    { type: "lesson_completed", metadata: { lessonTitle: "Struttura di un documento", courseTitle: "HTML Fondamentale" } },
    { type: "badge_earned", metadata: { badgeName: "Primo Passo", icon: "🎯" } },
    { type: "quiz_passed", metadata: { quizTitle: "Quiz HTML Fondamentale", score: 80 } },
    { type: "streak_milestone", metadata: { days: 5 } },
  ];

  for (const a of activities) {
    await prisma.activity.create({
      data: { userId: demo.id, ...a },
    });
  }

  console.log("✅ Activities created");
  console.log("\n🎉 Seed completato con successo!");
  console.log("   Admin: admin@stackforge.dev / admin1234");
  console.log("   Demo:  demo@stackforge.dev / demo1234");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
