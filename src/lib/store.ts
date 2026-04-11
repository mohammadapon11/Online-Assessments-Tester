import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  isEmployerAuthenticated: boolean;
  isCandidateAuthenticated: boolean;
  employerLogin: () => void;
  employerLogout: () => void;
  candidateLogin: () => void;
  candidateLogout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isEmployerAuthenticated: false,
      isCandidateAuthenticated: false,
      employerLogin: () => set({ isEmployerAuthenticated: true }),
      employerLogout: () => set({ isEmployerAuthenticated: false }),
      candidateLogin: () => set({ isCandidateAuthenticated: true }),
      candidateLogout: () => set({ isCandidateAuthenticated: false }),
    }),
    {
      name: "auth-storage",
    }
  )
);

interface Test {
  id: string;
  title: string;
  totalCandidates: number;
  totalSlots: number;
  questionSets: number;
  questionType: string;
  startTime: string;
  endTime: string;
  duration: number;
  questions: Question[];
}

interface Question {
  id: string;
  title: string;
  type: "checkbox" | "radio" | "text";
  options?: string[];
}

interface Exam {
  id: string;
  title: string;
  duration: number;
  questions: number;
  negativeMarking: boolean;
  testId: string;
}

interface DataState {
  tests: Test[];
  exams: Exam[];
  addTest: (test: Test) => void;
  addExam: (exam: Exam) => void;
  getTests: () => Test[];
  getExams: () => Exam[];
}

export const useDataStore = create<DataState>()(
  persist(
    (set, get) => ({
      tests: [
        {
          id: "1",
          title: "Psychometric Test for Management Trainee Officer",
          totalCandidates: 10000,
          totalSlots: 3,
          questionSets: 2,
          questionType: "MCQ",
          startTime: "2026-05-01T09:00",
          endTime: "2026-06-30T18:00",
          duration: 30,
          questions: [
            {
              id: "q1",
              title: "Which of the following indicators is used to measure market volatility?",
              type: "radio",
              options: ["Relative Strength Index (RSI)", "Moving Average Convergence Divergence (MACD)", "Bollinger Bands", "Fibonacci Retracement"],
            },
            {
              id: "q2",
              title: "Select the qualities that are most relevant for a management trainee role.",
              type: "checkbox",
              options: ["Leadership", "Adaptability", "Passive Listening Only", "Decision Making"],
            },
            {
              id: "q3",
              title: "Describe how you would approach a high-pressure decision within a short deadline.",
              type: "text",
            },
          ],
        },
        {
          id: "2",
          title: "Technical Assessment for Software Engineer",
          totalCandidates: 5000,
          totalSlots: 2,
          questionSets: 1,
          questionType: "MCQ",
          startTime: "2026-05-15T10:00",
          endTime: "2026-07-15T17:00",
          duration: 45,
          questions: [
            {
              id: "q1",
              title: "What is the time complexity of binary search?",
              type: "radio",
              options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
            },
            {
              id: "q2",
              title: "Which of the following are valid JavaScript data types?",
              type: "checkbox",
              options: ["String", "Integer", "Boolean", "Undefined"],
            },
            {
              id: "q3",
              title: "Explain the concept of closure in JavaScript.",
              type: "text",
            },
          ],
        },
        {
          id: "3",
          title: "English Proficiency Test",
          totalCandidates: 8000,
          totalSlots: 4,
          questionSets: 3,
          questionType: "Mixed",
          startTime: "2026-06-01T08:00",
          endTime: "2026-08-31T20:00",
          duration: 60,
          questions: [
            {
              id: "q1",
              title: "Choose the correct sentence:",
              type: "radio",
              options: ["She don't like apples", "She doesn't like apples", "She not like apples", "She no like apples"],
            },
            {
              id: "q2",
              title: "Select all words that are synonyms:",
              type: "checkbox",
              options: ["Happy", "Sad", "Joyful", "Angry"],
            },
            {
              id: "q3",
              title: "Write a short paragraph about your favorite hobby.",
              type: "text",
            },
          ],
        },
        {
          id: "4",
          title: "General Knowledge Quiz",
          totalCandidates: 12000,
          totalSlots: 5,
          questionSets: 2,
          questionType: "MCQ",
          startTime: "2026-04-20T09:00",
          endTime: "2026-05-20T18:00",
          duration: 20,
          questions: [
            {
              id: "q1",
              title: "What is the capital of France?",
              type: "radio",
              options: ["London", "Berlin", "Paris", "Madrid"],
            },
            {
              id: "q2",
              title: "Which countries are members of G7?",
              type: "checkbox",
              options: ["USA", "China", "Germany", "Japan"],
            },
            {
              id: "q3",
              title: "Explain the process of photosynthesis in brief.",
              type: "text",
            },
          ],
        },
      ],
      exams: [
        { id: "1", title: "Psychometric Test for Management Trainee Officer", duration: 30, questions: 3, negativeMarking: true, testId: "1" },
        { id: "2", title: "Technical Assessment for Software Engineer", duration: 45, questions: 3, negativeMarking: true, testId: "2" },
        { id: "3", title: "English Proficiency Test", duration: 60, questions: 3, negativeMarking: false, testId: "3" },
        { id: "4", title: "General Knowledge Quiz", duration: 20, questions: 3, negativeMarking: true, testId: "4" },
      ],
      addTest: (test) => set((state) => ({ tests: [...state.tests, test] })),
      addExam: (exam) => set((state) => ({ exams: [...state.exams, exam] })),
      getTests: () => get().tests,
      getExams: () => get().exams,
    }),
    {
      name: "data-storage",
    }
  )
);