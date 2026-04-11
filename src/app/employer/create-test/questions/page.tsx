"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Check,
  CheckCircle2,
  PencilLine,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { v4 as uuidv4 } from "uuid";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type QuestionType = "radio" | "checkbox" | "text";

interface Option {
  id: string;
  text: string;
  isCorrect: boolean;
}

interface QuestionItem {
  id: string;
  question: string;
  type: QuestionType;
  score: number;
  options: Option[];
  answerText?: string;
}

interface QuestionDraft {
  question: string;
  type: QuestionType;
  score: number;
  options: Option[];
  answerText: string;
}

const createOption = (text = ""): Option => ({
  id: uuidv4(),
  text,
  isCorrect: false,
});

const createDraft = (): QuestionDraft => ({
  question: "",
  type: "radio",
  score: 1,
  options: [createOption(""), createOption(""), createOption(""), createOption("")],
  answerText: "",
});

const initialQuestions: QuestionItem[] = [
  {
    id: uuidv4(),
    question: "What is the Capital of Bangladesh?",
    type: "radio",
    score: 1,
    options: [
      { id: uuidv4(), text: "Dhaka", isCorrect: true },
      { id: uuidv4(), text: "Chattogram", isCorrect: false },
      { id: uuidv4(), text: "Rajshahi", isCorrect: false },
      { id: uuidv4(), text: "Barishal", isCorrect: false },
    ],
  },
  {
    id: uuidv4(),
    question: "What is the Capital of Bangladesh?",
    type: "checkbox",
    score: 1,
    options: [
      { id: uuidv4(), text: "Dhaka", isCorrect: true },
      { id: uuidv4(), text: "Chattogram", isCorrect: false },
      { id: uuidv4(), text: "Rajshahi", isCorrect: true },
      { id: uuidv4(), text: "Barishal", isCorrect: false },
    ],
  },
  {
    id: uuidv4(),
    question: "Write a brief of your capital city",
    type: "text",
    score: 5,
    options: [],
    answerText:
      "Jorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra.",
  },
];

const typeLabel: Record<QuestionType, string> = {
  radio: "MCQ",
  checkbox: "Checkbox",
  text: "Text",
};

function StepItem({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#6B3DF4]">
        <Check className="h-3.5 w-3.5 text-white" />
      </div>
      <span className="text-sm font-medium text-[#334155]">{label}</span>
    </div>
  );
}

function QuestionCard({
  question,
  index,
  onEdit,
  onRemove,
}: {
  question: QuestionItem;
  index: number;
  onEdit: () => void;
  onRemove: () => void;
}) {
  return (
    <article className="rounded-[24px] bg-white px-5 py-5 shadow-[0_16px_40px_rgba(15,23,42,0.05)] ring-1 ring-[#EEF0F6] transition-transform duration-200 hover:-translate-y-0.5 sm:px-6 sm:py-6">
      <div className="flex flex-col gap-4 border-b border-[#E9EDF5] pb-4 sm:flex-row sm:items-start sm:justify-between">
        <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-[#27364B]">
          Question {index + 1}
        </h3>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[#DDE5F0] bg-white px-3 py-1 text-xs font-medium text-[#6B7A90]">
            {typeLabel[question.type]}
          </span>
          <span className="rounded-full border border-[#DDE5F0] bg-white px-3 py-1 text-xs font-medium text-[#6B7A90]">
            {question.score} pt
          </span>
        </div>
      </div>

      <div className="pt-5">
        <p className="text-[16px] font-semibold leading-7 text-[#111827]">{question.question}</p>

        {question.type === "text" ? (
          <p className="mt-5 max-w-[92%] text-[15px] leading-8 text-[#4B5563]">{question.answerText}</p>
        ) : (
          <div className="mt-5 space-y-3">
            {question.options.map((option, optionIndex) => {
              const isActive = option.isCorrect;

              return (
                <div
                  key={option.id}
                  className={`flex items-center justify-between gap-3 rounded-[10px] px-4 py-3 text-[15px] transition-colors ${
                    isActive ? "bg-[#F3F5F9]" : "bg-transparent"
                  }`}
                >
                  <span className="text-[#475569]">
                    {String.fromCharCode(65 + optionIndex)}. {option.text}
                  </span>

                  {isActive && <CheckCircle2 className="h-5 w-5 shrink-0 fill-[#22C55E] text-white" />}
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#E9EDF5] pt-4">
        <button
          type="button"
          onClick={onEdit}
          className="text-[15px] cursor-pointer font-medium text-[#5B45FF] transition-colors hover:text-[#452EE8]"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={onRemove}
          className="text-[15px] font-medium text-[#FF4D4F] transition-colors hover:text-[#E13E40] cursor-pointer"
        >
          Remove From Exam
        </button>
      </div>
    </article>
  );
}

export default function QuestionsSetsPage() {
  const router = useRouter();
  const [questions, setQuestions] = useState<QuestionItem[]>(initialQuestions);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [draft, setDraft] = useState<QuestionDraft>(createDraft);

  const isEditing = Boolean(editingQuestionId);

  const submitDisabled = useMemo(() => {
    if (!draft.question.trim()) {
      return true;
    }

    if (draft.type === "text") {
      return !draft.answerText.trim();
    }

    const validOptions = draft.options.filter((option) => option.text.trim());
    const hasCorrect = draft.options.some((option) => option.isCorrect);

    return validOptions.length < 2 || !hasCorrect;
  }, [draft]);

  const openAddModal = () => {
    setEditingQuestionId(null);
    setDraft(createDraft());
    setIsModalOpen(true);
  };

  const openEditModal = (question: QuestionItem) => {
    setEditingQuestionId(question.id);
    setDraft({
      question: question.question,
      type: question.type,
      score: question.score,
      options:
        question.options.length > 0
          ? question.options.map((option) => ({ ...option }))
          : [createOption(""), createOption(""), createOption(""), createOption("")],
      answerText: question.answerText ?? "",
    });
    setIsModalOpen(true);
  };

  const closeModal = (open: boolean) => {
    setIsModalOpen(open);
    if (!open) {
      setEditingQuestionId(null);
      setDraft(createDraft());
    }
  };

  const updateOptionText = (id: string, text: string) => {
    setDraft((current) => ({
      ...current,
      options: current.options.map((option) => (option.id === id ? { ...option, text } : option)),
    }));
  };

  const toggleCorrectOption = (id: string) => {
    setDraft((current) => ({
      ...current,
      options: current.options.map((option) => {
        if (current.type === "checkbox") {
          return option.id === id ? { ...option, isCorrect: !option.isCorrect } : option;
        }

        return { ...option, isCorrect: option.id === id };
      }),
    }));
  };

  const addOptionField = () => {
    setDraft((current) => ({
      ...current,
      options: [...current.options, createOption("")],
    }));
  };

  const removeOptionField = (id: string) => {
    setDraft((current) => {
      if (current.options.length <= 2) {
        return current;
      }

      return {
        ...current,
        options: current.options.filter((option) => option.id !== id),
      };
    });
  };

  const handleQuestionTypeChange = (value: QuestionType) => {
    setDraft((current) => ({
      ...current,
      type: value,
      options:
        value === "text"
          ? []
          : current.options.length >= 2
            ? current.options.map((option, index) => ({
                ...option,
                isCorrect: value === "radio" ? option.isCorrect && index === 0 : option.isCorrect,
              }))
            : [createOption(""), createOption(""), createOption(""), createOption("")],
    }));
  };

  const handleSaveQuestion = () => {
    if (submitDisabled) {
      return;
    }

    const nextQuestion: QuestionItem = {
      id: editingQuestionId ?? uuidv4(),
      question: draft.question.trim(),
      type: draft.type,
      score: draft.score,
      options:
        draft.type === "text"
          ? []
          : draft.options
              .filter((option) => option.text.trim())
              .map((option) => ({ ...option, text: option.text.trim() })),
      answerText: draft.type === "text" ? draft.answerText.trim() : undefined,
    };

    setQuestions((current) => {
      if (editingQuestionId) {
        return current.map((question) => (question.id === editingQuestionId ? nextQuestion : question));
      }

      return [...current, nextQuestion];
    });

    closeModal(false);
  };

  const removeQuestion = (id: string) => {
    setQuestions((current) => current.filter((question) => question.id !== id));
  };

  return (
    <div className="bg-[#F6F8FC]">
      <main className="px-4 py-7 md:px-8 md:py-8">
        <div className="mx-auto max-w-[1280px]">
          <section className="rounded-[18px] border border-[#E8ECF4] bg-white px-5 py-5 shadow-[0_12px_30px_rgba(15,23,42,0.04)] sm:px-6 lg:px-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-[20px] font-semibold tracking-[-0.01em] text-[#334155]">
                  Manage Online Test
                </h2>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <StepItem label="Basic Info" />
                  <div className="h-px w-16 bg-[#94A3B8]" />
                  <StepItem label="Questions Sets" />
                </div>
              </div>

              <button
                type="button"
                onClick={() => router.push("/employer/dashboard")}
                className="inline-flex h-11 items-center justify-center rounded-[12px] border border-[#DFE5EF] px-5 text-sm font-semibold text-[#475569] transition-colors cursor-pointer hover:bg-[#F8FAFC]"
              >
                Back to Dashboard
              </button>
            </div>
          </section>

          <div className="mx-auto mt-7 flex max-w-[808px] flex-col gap-5">
            {questions.map((question, index) => (
              <QuestionCard
                key={question.id}
                question={question}
                index={index}
                onEdit={() => openEditModal(question)}
                onRemove={() => removeQuestion(question.id)}
              />
            ))}

            <div className="rounded-[24px] bg-white p-5 shadow-[0_16px_40px_rgba(15,23,42,0.05)] ring-1 ring-[#EEF0F6]">
              <button
                type="button"
                onClick={openAddModal}
                className="flex h-[52px] w-full items-center justify-center rounded-[14px] bg-[linear-gradient(90deg,#6B2DF7_0%,#6F36FF_50%,#5F2EF5_100%)] text-base font-semibold text-white shadow-[0_14px_28px_rgba(107,45,247,0.28)] transition duration-200 hover:scale-[1.01] hover:brightness-105 active:scale-[0.995] cursor-pointer"
              >
                Add Question
              </button>
            </div>
          </div>
        </div>
      </main>

      <Dialog open={isModalOpen} onOpenChange={closeModal}>
        <DialogContent
          showCloseButton={false}
          className="w-[calc(100vw-1.5rem)] max-w-190 rounded-[28px] border border-[#E9EDF5] bg-white p-0 shadow-[0_30px_80px_rgba(15,23,42,0.16)]"
        >
          <div className="flex items-center justify-between border-b border-[#E9EDF5] px-5 py-4 sm:px-6">
            <DialogHeader className="gap-1">
              <DialogTitle className="text-[22px] font-semibold text-[#111827]">
                {isEditing ? "Edit Question" : "Add Question"}
              </DialogTitle>
            </DialogHeader>

            <button
              type="button"
              onClick={() => closeModal(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#64748B] transition-colors hover:bg-[#F3F5F9]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="max-h-[78vh] overflow-y-auto px-5 py-5 sm:px-6">
            <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_140px_120px]">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-[#334155]">Question Title</span>
                <textarea
                  value={draft.question}
                  onChange={(event) => setDraft((current) => ({ ...current, question: event.target.value }))}
                  placeholder="Write your question..."
                  className="rounded-[18px] border border-[#DCE3EE] bg-[#FBFCFE] px-4 py-3 text-[15px] text-[#0F172A] outline-none transition focus:border-[#6B3DF4] focus:ring-4 focus:ring-[#6B3DF4]/10"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-[#334155]">Point</span>
                <input
                  type="number"
                  min={1}
                  value={draft.score}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      score: Math.max(1, Number(event.target.value) || 1),
                    }))
                  }
                  className="h-[52px] rounded-[16px] border border-[#DCE3EE] bg-[#FBFCFE] px-4 text-[15px] text-[#0F172A] outline-none transition focus:border-[#6B3DF4] focus:ring-4 focus:ring-[#6B3DF4]/10"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-medium text-[#334155]">Type</span>
                <select
                  value={draft.type}
                  onChange={(event) => handleQuestionTypeChange(event.target.value as QuestionType)}
                  className="h-13 rounded-[16px] border border-[#DCE3EE] bg-[#FBFCFE] px-4 text-[15px] text-[#0F172A] outline-none transition focus:border-[#6B3DF4] focus:ring-4 focus:ring-[#6B3DF4]/10"
                >
                  <option value="checkbox">Checkbox</option>
                  <option value="radio">Radio</option>
                  <option value="text">Text</option>
                </select>
              </label>
            </div>

            {draft.type === "text" ? (
              <label className="mt-5 flex flex-col gap-2">
                <span className="text-sm font-medium text-[#334155]">Sample Answer / Preview</span>
                <textarea
                  value={draft.answerText}
                  onChange={(event) => setDraft((current) => ({ ...current, answerText: event.target.value }))}
                  placeholder="Write the long answer preview..."
                  className="min-h-[180px] rounded-[18px] border border-[#DCE3EE] bg-[#FBFCFE] px-4 py-3 text-[15px] leading-7 text-[#0F172A] outline-none transition focus:border-[#6B3DF4] focus:ring-4 focus:ring-[#6B3DF4]/10"
                />
              </label>
            ) : (
              <div className="mt-5">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-medium text-[#334155]">Options</p>
                  <button
                    type="button"
                    onClick={addOptionField}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#5B45FF] transition-colors hover:text-[#452EE8]"
                  >
                    <Plus className="h-4 w-4" />
                    Add Option
                  </button>
                </div>

                <div className="space-y-3">
                  {draft.options.map((option, index) => (
                    <div
                      key={option.id}
                      className="flex flex-col gap-3 rounded-[18px] border border-[#E7ECF3] bg-[#FCFDFE] p-4 sm:flex-row sm:items-center"
                    >
                      <button
                        type="button"
                        onClick={() => toggleCorrectOption(option.id)}
                        className={`flex h-10 min-w-10 items-center justify-center rounded-lg border text-sm font-semibold transition ${
                          option.isCorrect
                            ? "border-[#22C55E] bg-[#22C55E] text-white"
                            : "border-[#D5DEEA] bg-white text-[#64748B] hover:border-[#6B3DF4]"
                        }`}
                      >
                        {draft.type === "checkbox" ? (
                          option.isCorrect ? (
                            <Check className="h-4 w-4" />
                          ) : (
                            <span>{String.fromCharCode(65 + index)}</span>
                          )
                        ) : option.isCorrect ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <span>{String.fromCharCode(65 + index)}</span>
                        )}
                      </button>

                      <input
                        type="text"
                        value={option.text}
                        onChange={(event) => updateOptionText(option.id, event.target.value)}
                        placeholder={`Option ${String.fromCharCode(65 + index)}`}
                        className="h-[50px] flex-1 rounded-[14px] border border-[#DCE3EE] bg-white px-4 text-[15px] text-[#0F172A] outline-none transition focus:border-[#6B3DF4] focus:ring-4 focus:ring-[#6B3DF4]/10"
                      />

                      <button
                        type="button"
                        onClick={() => removeOptionField(option.id)}
                        disabled={draft.options.length <= 2}
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-[#4B5563] hover:text-red-400 transition-colors hover:bg-[#FEF2F2] disabled:cursor-not-allowed disabled:text-[#CBD5E1] disabled:hover:bg-transparent cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-[#E9EDF5] px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
            <button
              type="button"
              onClick={() => closeModal(false)}
              className="inline-flex h-12 items-center justify-center rounded-[14px] border border-[#D6DDEA] px-5 text-sm font-semibold text-[#475569] transition-colors cursor-pointer hover:bg-[#F8FAFC]"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={submitDisabled}
              onClick={handleSaveQuestion}
              className="inline-flex h-12 items-center justify-center rounded-[14px] bg-[linear-gradient(90deg,#6B2DF7_0%,#6F36FF_100%)] px-5 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(107,45,247,0.22)] transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              {isEditing ? (
                <>
                  <PencilLine className="mr-2 h-4 w-4" />
                  Update Question
                </>
              ) : (
                <>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Question
                </>
              )}
            </button>
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
}
