export type QuizResult = {
  subject: string;
  subjectName: string;
  score: number;
  total: number;
  percentage: number;
  date: string;
};

const STORAGE_KEY = "quizProgress";

export function saveQuizResult(result: QuizResult): void {
  if (typeof window === "undefined") return;
  const existing = getQuizResults();
  const updated = [...existing, result];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

export function getQuizResults(): QuizResult[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as QuizResult[];
  } catch {
    return [];
  }
}

export function clearQuizResults(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

export function getSubjectStats(subject: string) {
  const results = getQuizResults().filter((r) => r.subject === subject);
  if (results.length === 0) {
    return { attempts: 0, average: 0, best: 0 };
  }
  const totalPercentage = results.reduce((sum, r) => sum + r.percentage, 0);
  const best = Math.max(...results.map((r) => r.percentage));
  return {
    attempts: results.length,
    average: Math.round(totalPercentage / results.length),
    best,
  };
}