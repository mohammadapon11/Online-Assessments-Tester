"use client";

import { CircleX, Clock3, FileText, Users } from "lucide-react";

interface EmployerTestCard {
  id: string;
  title: string;
  candidates: string;
  questionSet: string;
  examSlots: string;
  isNew?: boolean;
}

interface CandidateTestCard {
  id: string;
  title: string;
  duration: string;
  questions: string;
  negativeMarking: string;
}

type TestCardProps =
  | {
      variant?: "employer";
      test: EmployerTestCard;
    }
  | {
      variant: "candidate";
      test: CandidateTestCard;
      onAction?: () => void;
      actionLabel?: string;
    };

export function TestCard(props: TestCardProps) {
  if (props.variant === "candidate") {
    const candidateCard = props;

    return (
      <div className="rounded-[22px] border border-[#E3E8F1] bg-white px-5 py-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(15,23,42,0.07)] sm:px-6">
        <h3 className="text-[24px] font-semibold leading-[1.35] tracking-[-0.02em] text-[#3A495E]">
          {candidateCard.test.title}
        </h3>

        <div className="mt-6 flex items-center md:flex-nowrap flex-wrap md:gap-x-6 gap-x-5 gap-y-4">
          <div className="flex items-center gap-2.5">
            <Clock3 className="h-[19px] w-[19px] text-[#A5B0C3]" />
            <span className="text-[15px] text-[#44526B]">
              Duration: <span className="ml-1 text-[#344256]">{candidateCard.test.duration}</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <FileText className="h-[19px] w-[19px] text-[#A5B0C3]" />
            <span className="text-[15px] text-[#44526B]">
              Question: <span className="ml-1 text-[#344256]">{candidateCard.test.questions}</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <CircleX className="h-[19px] w-[19px] text-[#A5B0C3]" />
            <span className="text-[15px] text-[#44526B]">
              Negative Marking: <span className="ml-1 text-[#344256]">{candidateCard.test.negativeMarking}</span>
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={candidateCard.onAction}
          className="mt-7 inline-flex h-[42px] min-w-[142px] items-center justify-center rounded-[14px] border border-[#6B46FF] px-7 text-[15px] font-semibold text-[#5A3FFF] transition-colors hover:bg-[#F4F1FF]"
        >
          {candidateCard.actionLabel ?? "Start"}
        </button>
      </div>
    );
  }

  const { test } = props;

  return (
    <div className="relative bg-white border border-[#e5e7eb] rounded-xl p-7 hover:shadow-md transition-shadow">
      {/* New Badge */}
      {test.isNew && (
        <div className="absolute -top-3 -right-3 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-sm">N</span>
        </div>
      )}

      {/* Title */}
      <h3 className="text-[#111827] font-semibold text-[18px] leading-[1.3] mb-4">{test.title}</h3>

      {/* Info Row */}
      <div className="flex flex-wrap gap-4 mb-5">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-[#6b7280]" />
          <span className="text-[#6b7280] text-sm">
            Candidates: {test.candidates}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#6b7280]" />
          <span className="text-[#6b7280] text-sm">
            Question Set: {test.questionSet}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Clock3 className="w-4 h-4 text-[#6b7280]" />
          <span className="text-[#6b7280] text-sm">
            Exam Slots: {test.examSlots}
          </span>
        </div>
      </div>

      {/* View Candidates Button */}
      <button className="h-[42px] cursor-pointer px-6 border border-[#6633FF] text-[#6633FF] font-medium text-sm rounded-lg hover:bg-purple-50 transition-colors">
        View Candidates
      </button>
    </div>
  );
}
