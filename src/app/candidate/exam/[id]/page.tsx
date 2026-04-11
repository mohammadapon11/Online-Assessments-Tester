"use client";

import Image from "next/image";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Italic,
  List,
  Redo2,
  Type,
  Underline,
  Undo2,
  Bold,
} from "lucide-react";
import { useAuthStore, useDataStore } from "@/lib/store";

type ExamQuestion = {
  id: string;
  title: string;
  type: "radio" | "checkbox" | "text";
  options?: string[];
  placeholder?: string;
};

type ExamTemplate = {
  id: string;
  title: string;
  durationInSeconds: number;
  questions: ExamQuestion[];
};

const fallbackExams: ExamTemplate[] = [
  {
    id: "1",
    title: "Psychometric Test for Management Trainee Officer",
    durationInSeconds: 20 * 60 + 31,
    questions: [
      {
        id: "q1",
        title: "Which of the following indicators is used to measure market volatility?",
        type: "radio",
        options: [
          "Relative Strength Index (RSI)",
          "Moving Average Convergence Divergence (MACD)",
          "Bollinger Bands",
          "Fibonacci Retracement",
        ],
      },
      {
        id: "q2",
        title: "Which metric usually reflects a candidate's speed and accuracy under pressure?",
        type: "radio",
        options: ["Response Time", "Portfolio Value", "Server Uptime", "Browser Theme"],
      },
    ],
  },
  {
    id: "2",
    title: "Psychometric Test for Management Trainee Officer",
    durationInSeconds: 20 * 60 + 31,
    questions: [
      {
        id: "q1",
        title: "Which of the following indicators is used to measure market volatility?",
        type: "checkbox",
        options: [
          "Relative Strength Index (RSI)",
          "Moving Average Convergence Divergence (MACD)",
          "Bollinger Bands",
          "Fibonacci Retracement",
        ],
      },
      {
        id: "q2",
        title: "Select the qualities that are most relevant for a management trainee role.",
        type: "checkbox",
        options: ["Leadership", "Adaptability", "Passive Listening Only", "Decision Making"],
      },
    ],
  },
  {
    id: "3",
    title: "Psychometric Test for Management Trainee Officer",
    durationInSeconds: 20 * 60 + 31,
    questions: [
      {
        id: "q1",
        title: "Which of the following indicators is used to measure market volatility?",
        type: "text",
        placeholder: "Type questions here..",
      },
      {
        id: "q2",
        title: "Describe how you would approach a high-pressure decision within a short deadline.",
        type: "text",
        placeholder: "Write your answer here..",
      },
    ],
  },
  {
    id: "4",
    title: "Psychometric Test for Management Trainee Officer",
    durationInSeconds: 25 * 60,
    questions: [
      {
        id: "q1",
        title: "Which of the following indicators is used to measure market volatility?",
        type: "radio",
        options: [
          "Relative Strength Index (RSI)",
          "Moving Average Convergence Divergence (MACD)",
          "Bollinger Bands",
          "Fibonacci Retracement",
        ],
      },
      {
        id: "q2",
        title: "Select the qualities that are most relevant for a management trainee role.",
        type: "checkbox",
        options: ["Leadership", "Adaptability", "Passive Listening Only", "Decision Making"],
      },
      {
        id: "q3",
        title: "Share your approach to resolving a conflict inside a team.",
        type: "text",
        placeholder: "Type questions here..",
      },
    ],
  },
];

function formatTime(totalSeconds: number) {
  const safeSeconds = Math.max(0, totalSeconds);
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")} left`;
}

function RichTextArea({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <div className="overflow-hidden rounded-[10px] border border-[#E7ECF2] bg-white">
      <div className="flex flex-wrap items-center gap-3 border-b border-[#EEF2F7] bg-[#FBFCFE] px-4 py-3 text-[#5F6B7C]">
        <button type="button" className="transition-colors hover:text-[#111827]">
          <Undo2 className="h-4 w-4" />
        </button>
        <button type="button" className="transition-colors hover:text-[#111827]">
          <Redo2 className="h-4 w-4" />
        </button>
        <div className="h-4 w-px bg-[#E4EAF2]" />
        <div className="inline-flex items-center gap-1 text-xs">
          <Type className="h-3.5 w-3.5" />
          <span>Normal text</span>
        </div>
        <div className="h-4 w-px bg-[#E4EAF2]" />
        <button type="button" className="transition-colors hover:text-[#111827]">
          <List className="h-4 w-4" />
        </button>
        <button type="button" className="text-[13px] font-semibold transition-colors hover:text-[#111827]">
          <Bold className="h-4 w-4" />
        </button>
        <button type="button" className="transition-colors hover:text-[#111827]">
          <Italic className="h-4 w-4" />
        </button>
        <button type="button" className="transition-colors hover:text-[#111827]">
          <Underline className="h-4 w-4" />
        </button>
      </div>

      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="min-h-[212px] w-full resize-none px-4 py-4 text-[13px] text-[#334155] outline-none placeholder:text-[#B2BCCA]"
      />
    </div>
  );
}

export default function ExamScreen() {
  const router = useRouter();
  const params = useParams();
  const examId = params.id as string;
  const isAuthenticated = useAuthStore((state) => state.isCandidateAuthenticated);
  const storeExams = useDataStore((state) => state.getExams());
  const storeTests = useDataStore((state) => state.getTests());
  const [mounted] = useState(() => {
    if (typeof window !== "undefined") {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (!mounted && !isAuthenticated) {
      router.push("/login");
    }
  }, [mounted, isAuthenticated, router]);

  const examSession = useMemo(() => {
    const persistedExam = storeExams.find((exam) => exam.id === examId);
    const persistedTest = storeTests.find((test) => test.id === persistedExam?.testId);

    if (persistedExam && persistedTest) {
      return {
        id: persistedExam.id,
        title: persistedExam.title,
        durationInSeconds: persistedExam.duration * 60,
        questions: persistedTest.questions.map((question) => ({
          id: question.id,
          title: question.title,
          type: question.type,
          options: question.options,
          placeholder: "Type questions here..",
        })),
      } satisfies ExamTemplate;
    }

    return fallbackExams.find((exam) => exam.id === examId) ?? fallbackExams[0];
  }, [examId, storeExams, storeTests]);

  if (!isAuthenticated) {
    return <div className="min-h-screen bg-[#F6F8FC]" />;
  }

  return (
    <ExamCanvas key={`${examSession.id}-${examSession.durationInSeconds}`} examSession={examSession} />
  );
}

function ExamCanvas({ examSession }: { examSession: ExamTemplate }) {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(examSession.durationInSeconds);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [showTabWarning, setShowTabWarning] = useState(false);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [showFullscreenWarning, setShowFullscreenWarning] = useState(false);
  const [timeoutTriggered, setTimeoutTriggered] = useState(() => timeLeft <= 0);
  const isHydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const showTimeoutModal = timeLeft <= 0 && timeoutTriggered;

  useEffect(() => {
    if (!isHydrated) return;

    const requestFullscreen = () => {
      if (typeof document !== 'undefined' && !document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    };

    requestFullscreen();

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setTabSwitchCount((prev) => prev + 1);
        setShowTabWarning(true);
      }
    };

    const handleFullscreenChange = () => {
      if (typeof document !== 'undefined' && !document.fullscreenElement) {
        setShowFullscreenWarning(true);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    const timer = window.setInterval(() => {
      setTimeLeft((previous) => {
        const newTime = Math.max(0, previous - 1);
        if (newTime <= 0 && !timeoutTriggered && examSession.questions.length > 0) {
          setTimeoutTriggered(true);
        }
        return newTime;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isHydrated, timeoutTriggered, examSession.questions.length]);

  const currentQuestion = examSession.questions[currentQuestionIndex];

  if (!currentQuestion) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F6F8FC] text-[#334155]">
        Exam not found.
      </div>
    );
  }

  const handleRadioChange = (questionId: string, option: string) => {
    setAnswers((current) => ({
      ...current,
      [questionId]: option,
    }));
  };

  const handleCheckboxChange = (questionId: string, option: string) => {
    setAnswers((current) => {
      const currentValue = Array.isArray(current[questionId]) ? (current[questionId] as string[]) : [];
      const nextValue = currentValue.includes(option)
        ? currentValue.filter((item) => item !== option)
        : [...currentValue, option];

      return {
        ...current,
        [questionId]: nextValue,
      };
    });
  };

  const handleSkip = () => {
    if (currentQuestionIndex === examSession.questions.length - 1) {
      router.push("/candidate/dashboard");
      return;
    }

    setCurrentQuestionIndex((previous) => previous + 1);
  };

  const handleContinue = () => {
    if (currentQuestionIndex === examSession.questions.length - 1) {
      router.push(`/candidate/exam/${examSession.id}/success`);
      return;
    }

    setCurrentQuestionIndex((previous) => previous + 1);
  };

  const handleQuestionTabClick = (index: number) => {
    setCurrentQuestionIndex(index);
  };

  return (
    <>
      {showTimeoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="mx-4 w-full max-w-[400px] rounded-[14px] bg-white p-6 text-center shadow-xl">
            <h2 className="text-[20px] font-bold text-[#334155]">Time&apos;s Up!</h2>
            <p className="mt-2 text-[14px] text-[#64748B]">
              Your exam time has expired. Submitting automatically...
            </p>
            <div className="mt-4 flex justify-center">
              <div className="h-2 w-2 animate-bounce rounded-full bg-[#6B46FF]" />
              <div className="h-2 w-2 animate-bounce rounded-full bg-[#6B46FF] [animation-delay:0.1s]" />
              <div className="h-2 w-2 animate-bounce rounded-full bg-[#6B46FF] [animation-delay:0.2s]" />
            </div>
          </div>
        </div>
      )}

      {showTabWarning ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" style={{ display: 'flex' }}>
          <div className="mx-4 w-full max-w-[400px] rounded-[14px] bg-white p-6 text-center shadow-xl">
            <h2 className="text-[20px] font-bold text-[#EF4444]">Tab Switch Detected! ({tabSwitchCount} times)</h2>
            <p className="mt-2 text-[14px] text-[#64748B]">
              Please do not switch tabs during the exam. This may be recorded as a violation.
            </p>
            <div className="mt-4 flex justify-center gap-3">
              <button
                onClick={() => {
                  setShowTabWarning(false);
                  router.push("/candidate/dashboard");
                }}
                className="inline-flex h-[38px] items-center justify-center rounded-[9px] border border-[#EF4444] px-4 text-[12px] font-semibold text-[#EF4444]"
              >
                Exit Exam
              </button>
              <button
                onClick={() => setShowTabWarning(false)}
                className="inline-flex h-[38px] items-center justify-center rounded-[9px] bg-[linear-gradient(90deg,#6B2DF7_0%,#6F36FF_100%)] px-5 text-[12px] font-semibold text-white"
              >
                I Understand
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {showFullscreenWarning ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" style={{ display: 'flex' }}>
          <div className="mx-4 w-full max-w-[400px] rounded-[14px] bg-white p-6 text-center shadow-xl">
            <h2 className="text-[20px] font-bold text-[#EF4444]">Fullscreen Required!</h2>
            <p className="mt-2 text-[14px] text-[#64748B]">
              Please stay in fullscreen mode during the exam. Exiting fullscreen may be recorded as a violation.
            </p>
            <div className="mt-4 flex justify-center gap-3">
              <button
                onClick={() => {
                  setShowFullscreenWarning(false);
                  router.push("/candidate/dashboard");
                }}
                className="inline-flex h-[38px] items-center justify-center rounded-[9px] border border-[#EF4444] px-4 text-[12px] font-semibold text-[#EF4444]"
              >
                Exit Exam
              </button>
              <button
                onClick={() => {
                  setShowFullscreenWarning(false);
                  document.documentElement.requestFullscreen().catch(() => {});
                }}
                className="inline-flex h-[38px] items-center justify-center rounded-[9px] bg-[linear-gradient(90deg,#6B2DF7_0%,#6F36FF_100%)] px-5 text-[12px] font-semibold text-white"
              >
                Enter Fullscreen
              </button>
            </div>
          </div>
        </div>
      ) : null}

      <div className="flex min-h-screen flex-col bg-[#F7F9FC]">
      <main className="flex-1 px-4 py-8 md:px-8 md:py-10">
        <div className="mx-auto flex max-w-[1280px] justify-center">
          <div className="w-full max-w-[460px] sm:max-w-[620px]">
            <div className="rounded-[14px] border border-[#E5EAF2] bg-white p-3 shadow-[0_10px_24px_rgba(15,23,42,0.04)] sm:p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-medium text-[#334155]">
                    Question ({currentQuestionIndex + 1}/{examSession.questions.length})
                  </span>
                </div>
                <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
                  {examSession.questions.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleQuestionTabClick(index)}
                      className={`min-w-[32px] shrink-0 rounded-[6px] px-2 py-1 text-[12px] font-semibold transition ${
                        currentQuestionIndex === index
                          ? "bg-[#6B46FF] text-white"
                          : answers[examSession.questions[index].id]
                            ? "bg-[#DCFE4D] text-[#334155]"
                            : "bg-[#F3F5F8] text-[#64748B] hover:bg-[#E5EAF2]"
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>
                <div className="inline-flex min-w-[120px] items-center justify-center rounded-[10px] bg-[#F3F5F8] px-4 py-3 text-[14px] font-semibold text-[#334155]">
                  {formatTime(timeLeft)}
                </div>
              </div>
            </div>

            <div className="mt-12 rounded-[14px] border border-[#E5EAF2] bg-white p-3 shadow-[0_10px_24px_rgba(15,23,42,0.04)] sm:p-4">
              <h2 className="text-[14px] font-medium leading-6 text-[#334155]">
                Q{currentQuestionIndex + 1}. {currentQuestion.title}
              </h2>

              {currentQuestion.type === "text" ? (
                <div className="mt-4">
                  <RichTextArea
                    value={typeof answers[currentQuestion.id] === "string" ? (answers[currentQuestion.id] as string) : ""}
                    onChange={(value) =>
                      setAnswers((current) => ({
                        ...current,
                        [currentQuestion.id]: value,
                      }))
                    }
                    placeholder={currentQuestion.placeholder ?? "Type questions here.."}
                  />
                </div>
              ) : (
                <div className="mt-4 space-y-2.5">
                  {currentQuestion.options?.map((option, index) => {
                    const isSelected =
                      currentQuestion.type === "radio"
                        ? answers[currentQuestion.id] === option
                        : Array.isArray(answers[currentQuestion.id]) &&
                          (answers[currentQuestion.id] as string[]).includes(option);

                    return (
                      <label
                        key={option}
                        className={`flex cursor-pointer items-center gap-3 rounded-[8px] border px-4 py-3 transition ${
                          isSelected
                            ? "border-[#A78BFA] bg-[#F7F3FF]"
                            : "border-[#E7ECF2] bg-white hover:border-[#C4B5FD]"
                        }`}
                      >
                        <input
                          type={currentQuestion.type}
                          name={currentQuestion.id}
                          checked={isSelected}
                          onChange={() =>
                            currentQuestion.type === "radio"
                              ? handleRadioChange(currentQuestion.id, option)
                              : handleCheckboxChange(currentQuestion.id, option)
                          }
                          className={`h-4 w-4 border-[#CBD5E1] text-[#6B46FF] focus:ring-[#6B46FF] ${
                            currentQuestion.type === "radio" ? "rounded-full" : "rounded-[4px]"
                          }`}
                        />
                        <span className="text-[12px] leading-5 text-[#475569]">{option}</span>
                        <span className="sr-only">Option {index + 1}</span>
                      </label>
                    );
                  })}
                </div>
              )}

              <div className="mt-4 flex items-center justify-between gap-4 pt-1">
                <button
                  type="button"
                  onClick={handleSkip}
                  className="inline-flex h-[38px] items-center justify-center rounded-[9px] border border-[#E6EAF2] bg-white px-4 text-[12px] font-semibold text-[#475569] transition-colors hover:bg-[#F8FAFC]"
                >
                  Skip this Question
                </button>

                <button
                  type="button"
                  onClick={handleContinue}
                  className="inline-flex h-[38px] items-center justify-center rounded-[9px] bg-[linear-gradient(90deg,#6B2DF7_0%,#6F36FF_100%)] px-5 text-[12px] font-semibold text-white shadow-[0_10px_20px_rgba(107,45,247,0.2)] transition cursor-pointer hover:brightness-105"
                >
                  {currentQuestionIndex === examSession.questions.length - 1 ? "Submit Exam" : "Save & Continue"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
    </>
  );
}
