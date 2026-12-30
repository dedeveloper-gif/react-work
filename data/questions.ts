export type PracticeQuestion = {
  id: number;
  subject: string;
  question: string;
  difficulty: "Easy" | "Medium" | "Hard";
  options: string[];
  correctAnswer: string;
};
export const questions: PracticeQuestion[] = [
  {
    id: 1,
    subject: "mathematics",
    question: "Solve the equation: 2x + 4 = 12",
    difficulty: "Easy",
    options: ["2", "3", "4", "6"],
    correctAnswer: "4"
  },
  {
    id: 3,
    subject: "software-development",
    question: "Which keyword declares a constant in JavaScript?",
    difficulty: "Easy",
    options: ["var", "const", "print", "define"],
    correctAnswer: "const"
  },
   {
    id: 4,
    subject: "Mathematics",
    question: "Solve the equation: 2x + 4 = 12",
    difficulty: "Easy",
    options: ["2", "3", "4", "6"],
    correctAnswer: "4"
  },
   {
    id: 2,
    subject: "software-development",
    question: "Which keyword declares a constant in JavaScript?",
    difficulty: "Easy",
    options: ["var", "const", "print", "define"],
    correctAnswer: "const"
  }
];