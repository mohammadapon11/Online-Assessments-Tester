"use client";

import { Pencil, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BasicInfoView() {
  const router = useRouter();

  const testData = {
    title: "Psychometric Test for Management Trainee Officer",
    totalCandidates: "10,000",
    totalSlots: "3",
    totalQuestionSet: "2",
    duration: "30",
    questionType: "MCQ",
  };

  return (
    <div className="flex flex-1 flex-col bg-[#f8f9fa]">
      <main className="flex-1 px-8 py-8">
        <div className="max-w-[1280px] mx-auto">
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6 flex items-center justify-between border-t-4 border-t-[#3b82f6]">
            <div>
              <h2 className="text-[#111827] text-[20px] font-semibold mb-4">Manage Online Test</h2>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#6b46ff] rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">1</span>
                  </div>
                  <span className="text-[#6b46ff] font-medium text-sm">Basic Info</span>
                </div>
                <div className="w-12 h-[2px] bg-[#e5e7eb]" />
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#e5e7eb] rounded-full flex items-center justify-center">
                    <span className="text-[#6b7280] font-semibold text-sm">2</span>
                  </div>
                  <span className="text-[#6b7280] font-medium text-sm">Questions</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => router.push("/employer/dashboard")}
              className="h-10 px-4 border cursor-pointer border-[#e5e7eb] bg-white text-[#374151] font-medium text-sm rounded-lg hover:bg-gray-50 flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-8 relative">
            <button className="absolute top-6 right-6 h-9 px-4 bg-[#6b46ff] text-white font-medium text-sm cursor-pointer rounded-lg hover:brightness-110 flex items-center gap-2">
              <Pencil className="w-4 h-4" />
              Edit
            </button>

            <h3 className="text-[#111827] text-lg font-semibold mb-6">Basic Information</h3>

            <div className="mb-8">
              <p className="text-[#6b7280] text-sm mb-1">Online Test Title</p>
              <p className="text-[#111827] text-xl font-bold">{testData.title}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-[#6b7280] text-sm mb-1">Total Candidates</p>
                <p className="text-[#111827] font-semibold text-base">{testData.totalCandidates}</p>
              </div>

              <div>
                <p className="text-[#6b7280] text-sm mb-1">Total Slots</p>
                <p className="text-[#111827] font-semibold text-base">{testData.totalSlots}</p>
              </div>

              <div>
                <p className="text-[#6b7280] text-sm mb-1">Total Question Set</p>
                <p className="text-[#111827] font-semibold text-base">{testData.totalQuestionSet}</p>
              </div>

              <div>
                <p className="text-[#6b7280] text-sm mb-1">Duration Per Slots (Minutes)</p>
                <p className="text-[#111827] font-semibold text-base">{testData.duration}</p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-[#e5e7eb]">
              <p className="text-[#6b7280] text-sm mb-1">Question Type</p>
              <p className="text-[#111827] font-semibold text-base">{testData.questionType}</p>
            </div>

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#e5e7eb]">
              <button className="h-12 px-8 bg-white border border-[#e5e7eb] text-[#374151] cursor-pointer font-medium text-base rounded-lg hover:bg-gray-50">
                Cancel
              </button>
              <button 
                onClick={() => router.push("/employer/create-test/questions")}
                className="h-12 px-8 bg-[#6b46ff] text-white font-semibold text-base rounded-full cursor-pointer hover:brightness-110"
              >
                Save & Continue
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}