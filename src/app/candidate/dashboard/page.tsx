"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { TestCard } from "@/components/TestCard";
import { useAuthStore, useDataStore } from "@/lib/store";

const fallbackExams = [
  {
    id: "1",
    title: "Psychometric Test for Management Trainee Officer",
    duration: 30,
    questions: 20,
    negativeMarking: true,
  },
  {
    id: "2",
    title: "Psychometric Test for Management Trainee Officer",
    duration: 30,
    questions: 20,
    negativeMarking: true,
  },
  {
    id: "3",
    title: "Psychometric Test for Management Trainee Officer",
    duration: 30,
    questions: 20,
    negativeMarking: true,
  },
  {
    id: "4",
    title: "Psychometric Test for Management Trainee Officer",
    duration: 30,
    questions: 20,
    negativeMarking: true,
  },
];

export default function CandidateDashboard() {
  const router = useRouter();
  const isAuthenticated = useAuthStore((state) => state.isCandidateAuthenticated);
  const exams = useDataStore((state) => state.getExams());
  const [searchQuery, setSearchQuery] = useState("");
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

  const availableExams = useMemo(() => {
    return exams.length > 0 ? exams : fallbackExams;
  }, [exams]);

  const filteredExams = useMemo(() => {
    return availableExams.filter((exam) =>
      exam.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [availableExams, searchQuery]);

  if (!isAuthenticated) {
    return <div className="min-h-screen bg-[#F6F8FC]" />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F8FC]">
      <main className="flex-1 px-4 py-10 md:px-8">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <h2 className="text-[34px] font-bold tracking-[-0.02em] text-[#334155]">Online Tests</h2>

            <div className="relative w-full max-w-[632px]">
              <input
                type="text"
                placeholder="Search by exam title"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="h-[50px] w-full rounded-[12px] border border-[#B8A9FF] bg-white pl-4 pr-16 text-[15px] text-[#111827] shadow-[0_8px_20px_rgba(107,70,255,0.12)] outline-none transition focus:border-[#6B46FF] focus:ring-4 focus:ring-[#6B46FF]/10"
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#F3EFFF] text-[#6B46FF] transition-colors hover:bg-[#ECE5FF]"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-2">
            {filteredExams.map((exam) => (
              <TestCard
                key={exam.id}
                variant="candidate"
                test={{
                  id: exam.id,
                  title: exam.title,
                  duration: `${exam.duration} min`,
                  questions: String(exam.questions),
                  negativeMarking: exam.negativeMarking ? "-0.25/wrong" : "No",
                }}
                onAction={() => router.push(`/candidate/exam/${exam.id}`)}
                actionLabel="Start"
              />
            ))}
          </div>

          {filteredExams.length === 0 && (
            <div className="mt-6 rounded-[22px] border border-dashed border-[#D7DEEA] bg-white px-6 py-16 text-center text-[16px] text-[#64748B]">
              No online test matched your search.
            </div>
          )}

          <div className="mt-5 flex flex-col gap-4 border-t border-transparent pt-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-9">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  disabled
                  className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-[#E7EBF3] bg-white text-[#CBD5E1]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="min-w-8 text-center text-[20px] font-medium text-[#111827]">1</span>
                <button
                  type="button"
                  className="flex h-8 w-8 items-center justify-center rounded-[10px] border border-[#E7EBF3] bg-white text-[#111827] transition-colors hover:bg-[#F8FAFC]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 self-end sm:self-auto">
              <span className="text-sm text-[#52525B]">Online Test Per Page</span>
              <button
                type="button"
                className="inline-flex h-8 items-center gap-2 rounded-[10px] border border-[#E7EBF3] bg-white px-3 text-sm font-medium text-[#111827]"
              >
                <span>8</span>
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
