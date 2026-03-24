"use client";

import { useState, useCallback, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Brain, CheckCircle2, XCircle, Trophy, ArrowRight,
  RotateCcw, Zap, ChevronRight, AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { QUIZZES, getQuizQuestions, type QuizQuestion } from "@/lib/quizzes-data";

type QuizState = "list" | "playing" | "result";

const STORAGE_KEY = "sf_quiz_results";

interface QuizResult {
  attempts: number;
  bestScore: number;
}

function loadResults(): Record<string, QuizResult> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveResult(quizId: string, score: number): Record<string, QuizResult> {
  const results = loadResults();
  const prev = results[quizId];
  results[quizId] = {
    attempts: (prev?.attempts ?? 0) + 1,
    bestScore: Math.max(score, prev?.bestScore ?? 0),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
  return results;
}

export default function QuizPage() {
  const [state, setState] = useState<QuizState>("list");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [activeQuiz, setActiveQuiz] = useState<string | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [quizResults, setQuizResults] = useState<Record<string, QuizResult>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setQuizResults(loadResults());
    setMounted(true);
  }, []);

  // Merge static QUIZZES with localStorage results
  const quizzes = useMemo(() => QUIZZES.map((quiz) => {
    const saved = quizResults[quiz.id];
    if (!saved) return quiz;
    return { ...quiz, attempts: saved.attempts, bestScore: saved.bestScore };
  }), [quizResults]);

  const completedCount = useMemo(() => quizzes.filter((q) => q.attempts > 0).length, [quizzes]);
  const topScore = useMemo(() => {
    const scores = quizzes.filter((q) => q.attempts > 0 && q.bestScore !== null).map((q) => q.bestScore as number);
    return scores.length > 0 ? Math.max(...scores) : null;
  }, [quizzes]);
  const totalXP = useMemo(() => quizzes.reduce((sum, q) => {
    if (q.attempts === 0 || q.bestScore === null) return sum;
    return sum + Math.round((q.bestScore / 100) * q.questionsCount * 10);
  }, 0), [quizzes]);

  const question = questions[currentQuestion];
  const isCorrect = selectedAnswer === question?.correct;

  const startQuiz = useCallback((quizId: string) => {
    setActiveQuiz(quizId);
    setQuestions(getQuizQuestions(quizId));
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setAnswers([]);
    setState("playing");
  }, []);

  const selectAnswer = useCallback((idx: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    setShowExplanation(true);
  }, [selectedAnswer]);

  const nextQuestion = useCallback(() => {
    const newAnswers = [...answers, selectedAnswer!];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setState("result");

      const correctCount = newAnswers.reduce(
        (s, a, i) => s + (a === questions[i]?.correct ? 1 : 0), 0
      );
      const pct = Math.round((correctCount / questions.length) * 100);

      // Save to localStorage
      const updatedResults = saveResult(activeQuiz!, pct);
      setQuizResults(updatedResults);

      // Also try API (silent fail)
      fetch("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          quizId: activeQuiz,
          score: pct,
          totalQuestions: questions.length,
          correctAnswers: correctCount,
        }),
      }).catch(() => {});
    }
  }, [currentQuestion, selectedAnswer, answers, activeQuiz, questions]);

  const difficultyColors = {
    Principiante: "success",
    Intermedio: "warning",
    Avanzato: "destructive",
  } as const;

  // ─── LIST VIEW ───
  if (state === "list") {
    return (
      <div className="space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-1">Quiz</h1>
          <p className="text-muted-foreground">Metti alla prova le tue conoscenze con quiz interattivi e ottieni il punteggio massimo</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Quiz disponibili", value: QUIZZES.length, icon: Brain, color: "text-primary" },
            { label: "Completati", value: completedCount, icon: CheckCircle2, color: "text-green-500" },
            { label: "Miglior punteggio", value: mounted && topScore !== null ? `${topScore}%` : "–", icon: Trophy, color: "text-yellow-500" },
            { label: "XP dai quiz", value: mounted ? String(totalXP) : "–", icon: Zap, color: "text-orange-500" },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-4 flex items-center gap-3">
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
                <div>
                  <p className="text-sm font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quiz list */}
        <div className="grid md:grid-cols-2 gap-4">
          {quizzes.map((quiz, i) => (
            <motion.div
              key={quiz.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="hover:shadow-md hover:border-primary/20 transition-all h-full">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Brain className="h-5 w-5 text-primary" />
                    </div>
                    <Badge variant={difficultyColors[quiz.difficulty]} className="text-xs">
                      {quiz.difficulty}
                    </Badge>
                  </div>

                  <h3 className="text-lg font-semibold mb-1">{quiz.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">{quiz.description}</p>

                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                    <span>{quiz.questionsCount} domande</span>
                    <span>•</span>
                    <span>{quiz.technology}</span>
                    {quiz.attempts > 0 && (
                      <>
                        <span>•</span>
                        <span className="text-green-500 font-medium">Best: {quiz.bestScore}%</span>
                      </>
                    )}
                  </div>

                  {quiz.attempts > 0 && quiz.bestScore !== null && (
                    <div className="mb-4">
                      <Progress value={quiz.bestScore} className="h-1.5" />
                    </div>
                  )}

                  <Button
                    onClick={() => startQuiz(quiz.id)}
                    variant={quiz.attempts > 0 ? "outline" : "gradient"}
                    className="w-full gap-2"
                    size="sm"
                  >
                    {quiz.attempts > 0 ? (
                      <><RotateCcw className="h-4 w-4" /> Riprova ({quiz.attempts}×)</>
                    ) : (
                      <>Inizia Quiz <ArrowRight className="h-4 w-4" /></>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  // ─── PLAYING VIEW ───
  if (state === "playing") {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" onClick={() => setState("list")} className="gap-2">
            <XCircle className="h-4 w-4" /> Esci dal quiz
          </Button>
          <Badge variant="outline" className="text-xs">
            {currentQuestion + 1}/{questions.length}
          </Badge>
        </div>

        <Progress value={((currentQuestion + 1) / questions.length) * 100} className="h-2" />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="space-y-6"
          >
            <Card>
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold mb-6">{question.question}</h2>

                <div className="space-y-3">
                  {question.options.map((option, idx) => {
                    let borderClass = "border-border hover:border-primary/50";
                    if (selectedAnswer !== null) {
                      if (idx === question.correct) borderClass = "border-green-500 bg-green-500/5";
                      else if (idx === selectedAnswer && idx !== question.correct)
                        borderClass = "border-red-500 bg-red-500/5";
                      else borderClass = "border-border opacity-50";
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => selectAnswer(idx)}
                        disabled={selectedAnswer !== null}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-3 ${borderClass}`}
                      >
                        <span className="h-8 w-8 rounded-lg bg-accent flex items-center justify-center text-sm font-bold shrink-0">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="text-sm">{option}</span>
                        {selectedAnswer !== null && idx === question.correct && (
                          <CheckCircle2 className="h-5 w-5 text-green-500 ml-auto shrink-0" />
                        )}
                        {selectedAnswer !== null && idx === selectedAnswer && idx !== question.correct && (
                          <XCircle className="h-5 w-5 text-red-500 ml-auto shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {showExplanation && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <Card className={isCorrect ? "border-green-500/30" : "border-red-500/30"}>
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <AlertCircle className={`h-5 w-5 mt-0.5 shrink-0 ${isCorrect ? "text-green-500" : "text-red-500"}`} />
                      <div>
                        <h4 className="font-semibold text-sm mb-1">
                          {isCorrect ? "Corretto! 🎉" : "Non corretto"}
                        </h4>
                        <p className="text-sm text-muted-foreground">{question.explanation}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Button onClick={nextQuestion} variant="gradient" className="w-full mt-4 gap-2">
                  {currentQuestion < questions.length - 1 ? (
                    <>Prossima domanda <ChevronRight className="h-4 w-4" /></>
                  ) : (
                    <>Vedi risultati <Trophy className="h-4 w-4" /></>
                  )}
                </Button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  // ─── RESULT VIEW ───
  const finalScore = answers.reduce(
    (s, a, i) => s + (a === questions[i]?.correct ? 1 : 0),
    0
  );
  const percentage = Math.round((finalScore / questions.length) * 100);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-6">
        <div className="relative inline-block">
          <div className="h-32 w-32 rounded-full border-4 border-primary/20 flex items-center justify-center mx-auto">
            <span className="text-4xl font-black text-primary">{percentage}%</span>
          </div>
          {percentage >= 80 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="absolute -top-2 -right-2"
            >
              <Trophy className="h-10 w-10 text-yellow-500" />
            </motion.div>
          )}
        </div>

        <div>
          <h1 className="text-2xl font-bold mb-1">
            {percentage >= 80 ? "Eccellente! 🎉" : percentage >= 60 ? "Buon lavoro! 👏" : "Continua a studiare 💪"}
          </h1>
          <p className="text-muted-foreground">
            Hai risposto correttamente a {finalScore} domande su {questions.length}
          </p>
          <p className="text-sm text-primary font-medium mt-1">
            +{Math.round((finalScore / questions.length) * questions.length * 10)} XP guadagnati
          </p>
        </div>

        <Card>
          <CardContent className="p-6 space-y-3">
            {questions.map((q, i) => (
              <div key={q.id} className="flex items-center gap-3 text-sm">
                {answers[i] === q.correct ? (
                  <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                ) : (
                  <XCircle className="h-4 w-4 text-red-500 shrink-0" />
                )}
                <span className="truncate">{q.question}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="flex gap-3 justify-center">
          <Button variant="outline" onClick={() => startQuiz(activeQuiz!)} className="gap-2">
            <RotateCcw className="h-4 w-4" /> Riprova
          </Button>
          <Button variant="gradient" onClick={() => setState("list")} className="gap-2">
            Torna ai quiz <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
