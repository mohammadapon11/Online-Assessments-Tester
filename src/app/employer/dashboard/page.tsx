"use client";

import { useRouter } from "next/navigation";
import { ChevronDown, Search, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { TestCard } from "@/components/TestCard";
import { AppHeader } from "@/components/AppHeader";

interface Test {
  id: string;
  title: string;
  candidates: string;
  questionSet: string;
  examSlots: string;
  isNew?: boolean;
}

const mockTests: Test[] = [
  {
    id: "1",
    title: "Psychometric Test for Management Trainee Officer",
    candidates: "10,000",
    questionSet: "3",
    examSlots: "3",
    isNew: true,
  },
  {
    id: "2",
    title: "Technical Assessment for Software Engineer",
    candidates: "5,000",
    questionSet: "5",
    examSlots: "2",
  },
  {
    id: "3",
    title: "Aptitude Test for Sales Position",
    candidates: "Not Set",
    questionSet: "2",
    examSlots: "1",
  },
  {
    id: "4",
    title: "English Proficiency Test",
    candidates: "8,500",
    questionSet: "4",
    examSlots: "3",
  },
];

export default function EmployerDashboard() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTests = mockTests.filter((test) =>
    test.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa]">
      {/* Main Content */}
      <main className="flex-1 px-8 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Title */}

          {/* Action Bar */}
          <div className="sm:flex items-center justify-between mb-8">
            {/* Search Input */}
            <h2 className="text-[#111827] sm:text-[24px] text-[20px] font-bold mb-6">Online Tests</h2>
            <div className="flex sm:flex-row flex-col sm:items-center sm:gap-25.5 gap-4">

            
            <div className="relative">
              <input
                type="text"
                placeholder="Search by exam title"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="sm:w-140 w-full h-12 pl-5 pr-12 border rounded-lg bg-white text-[#111827] placeholder:text-[#9ca3af] focus:outline-none focus:ring-2 border-[#B199FF] focus:ring-[#6b46ff] focus:border-transparent"
              />
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9ca3af]" />
            </div>

            {/* Create Button */}
            <button 
              onClick={() => router.push("/employer/create-test")}
              className="h-12 px-6 bg-[#6b46ff] text-white font-semibold text-[15px] rounded-full cursor-pointer sm:w-full w-60 hover:brightness-110 transition-all flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Create Online Test
            </button>
            </div>
          </div>

          {/* Test Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {filteredTests.map((test) => (
              <TestCard key={test.id} test={test} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between">
            {/* Left: Pagination */}
            <div className="flex items-center gap-2">
              <button className="w-10 h-10 border border-[#e5e7eb] rounded-lg flex items-center justify-center hover:bg-gray-100 disabled:opacity-50" disabled>
                <ChevronLeft className="w-5 h-5 text-[#6b7280]" />
              </button>
              <span className="text-[#6b7280] font-medium">1</span>
              <button className="w-10 h-10 border border-[#e5e7eb] rounded-lg flex items-center justify-center hover:bg-gray-100">
                <ChevronRight className="w-5 h-5 text-[#6b7280]" />
              </button>
            </div>

            {/* Right: Per Page Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-[#6b7280] text-sm">Online Test Per Page</span>
              <button className="h-10 px-4 border border-[#e5e7eb] rounded-lg bg-white flex items-center gap-2 hover:bg-gray-100">
                <span className="text-[#111827] font-medium">8</span>
                <ChevronDown className="w-4 h-4 text-[#6b7280]" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}