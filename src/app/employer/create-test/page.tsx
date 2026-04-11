"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ChevronDown, Clock, ArrowLeft } from "lucide-react";

const testSchema = z.object({
  title: z.string().min(1, "Online test title is required"),
  totalCandidates: z.string().min(1, "Total candidates is required"),
  totalSlots: z.string().min(1, "Total slots is required"),
  totalQuestionSet: z.string().min(1, "Total question set is required"),
  questionType: z.string().min(1, "Question type is required"),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
  duration: z.string().optional(),
});

type TestFormData = z.infer<typeof testSchema>;

export default function CreateOnlineTest() {
  const router = useRouter();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TestFormData>({
    resolver: zodResolver(testSchema),
  });

  const onSubmit = (data: TestFormData) => {
    console.log("Form data:", data);
    router.push("/employer/create-test/basic-info");
  };

  return (
    <div className="flex flex-1 flex-col bg-[#f8f9fa]">
      {/* Main Content */}
      <main className="flex-1 px-8 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb / Step Indicator */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6 flex items-center justify-between">
            {/* Left: Title + Steps */}
            <div>
              <h2 className="text-[#111827] text-[20px] font-semibold mb-4">Manage Online Test</h2>
              <div className="flex items-center gap-3">
                {/* Step 1 - Active */}
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#6b46ff] rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">1</span>
                  </div>
                  <span className="text-[#6b46ff] font-medium text-sm">Basic Info</span>
                </div>
                {/* Line */}
                <div className="w-12 h-[2px] bg-[#e5e7eb]" />
                {/* Step 2 - Inactive */}
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#e5e7eb] rounded-full flex items-center justify-center">
                    <span className="text-[#6b7280] font-semibold text-sm">2</span>
                  </div>
                  <span className="text-[#6b7280] font-medium text-sm">Questions</span>
                </div>
              </div>
            </div>

            {/* Right: Back to Dashboard */}
            <button 
              onClick={() => router.push('/employer/dashboard')}
              className="h-10 cursor-pointer px-4 border border-[#e5e7eb] bg-white text-[#374151] font-medium text-sm rounded-lg hover:bg-gray-50 flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </button>
          </div>

          {/* Basic Information Form */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h3 className="text-[#111827] text-lg font-semibold mb-6">Basic Information</h3>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* Online Test Title */}
              <div>
                <label className="text-[#374151] text-sm font-medium block mb-2">
                  Online Test Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter online test title"
                  {...register("title")}
                  className={`w-full h-12 px-4 border rounded-lg bg-white text-[#111827] placeholder:text-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#6b46ff] focus:border-transparent ${errors.title ? "border-red-500" : "border-[#d1d5db]"}`}
                />
                {errors.title && <p className="text-sm text-red-500 mt-1">{errors.title.message}</p>}
              </div>

              {/* Two-column grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Total Candidates */}
                <div>
                  <label className="text-[#374151] text-sm font-medium block mb-2">
                    Total Candidates <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Enter total candidates"
                    {...register("totalCandidates")}
                    className={`w-full h-12 px-4 border rounded-lg bg-white text-[#111827] placeholder:text-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#6b46ff] focus:border-transparent ${errors.totalCandidates ? "border-red-500" : "border-[#d1d5db]"}`}
                  />
                  {errors.totalCandidates && <p className="text-sm text-red-500 mt-1">{errors.totalCandidates.message}</p>}
                </div>

                {/* Total Slots */}
                <div>
                  <label className="text-[#374151] text-sm font-medium block mb-2">
                    Total Slots <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      {...register("totalSlots")}
                      className={`w-full h-12 px-4 pr-10 border rounded-lg bg-white text-[#111827] appearance-none focus:outline-none focus:ring-2 focus:ring-[#6b46ff] focus:border-transparent ${errors.totalSlots ? "border-red-500" : "border-[#d1d5db]"}`}
                    >
                      <option value="">Select total slots</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="5">5</option>
                      <option value="10">10</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280] pointer-events-none" />
                  </div>
                  {errors.totalSlots && <p className="text-sm text-red-500 mt-1">{errors.totalSlots.message}</p>}
                </div>
              </div>

              {/* Two-column grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Total Question Set */}
                <div>
                  <label className="text-[#374151] text-sm font-medium block mb-2">
                    Total Question Set <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      {...register("totalQuestionSet")}
                      className={`w-full h-12 px-4 pr-10 border rounded-lg bg-white text-[#111827] appearance-none focus:outline-none focus:ring-2 focus:ring-[#6b46ff] focus:border-transparent ${errors.totalQuestionSet ? "border-red-500" : "border-[#d1d5db]"}`}
                    >
                      <option value="">Select total question set</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="5">5</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280] pointer-events-none" />
                  </div>
                  {errors.totalQuestionSet && <p className="text-sm text-red-500 mt-1">{errors.totalQuestionSet.message}</p>}
                </div>

                {/* Question Type */}
                <div>
                  <label className="text-[#374151] text-sm font-medium block mb-2">
                    Question Type <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      {...register("questionType")}
                      className={`w-full h-12 px-4 pr-10 border rounded-lg bg-white text-[#111827] appearance-none focus:outline-none focus:ring-2 focus:ring-[#6b46ff] focus:border-transparent ${errors.questionType ? "border-red-500" : "border-[#d1d5db]"}`}
                    >
                      <option value="">Select question type</option>
                      <option value="mcq">MCQ</option>
                      <option value="descriptive">Descriptive</option>
                      <option value="mixed">Mixed</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280] pointer-events-none" />
                  </div>
                  {errors.questionType && <p className="text-sm text-red-500 mt-1">{errors.questionType.message}</p>}
                </div>
              </div>

              {/* Three-column grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* Start Time */}
                <div>
                  <label className="text-[#374151] text-sm font-medium block mb-2">
                    Start Time <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="datetime-local"
                      {...register("startTime")}
                      className={`w-full h-12 px-4 pr-10 border rounded-lg bg-white text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#6b46ff] focus:border-transparent ${errors.startTime ? "border-red-500" : "border-[#d1d5db]"}`}
                    />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280]" />
                  </div>
                  {errors.startTime && <p className="text-sm text-red-500 mt-1">{errors.startTime.message}</p>}
                </div>

                {/* End Time */}
                <div>
                  <label className="text-[#374151] text-sm font-medium block mb-2">
                    End Time <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="datetime-local"
                      {...register("endTime")}
                      className={`w-full h-12 px-4 pr-10 border rounded-lg bg-white text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#6b46ff] focus:border-transparent ${errors.endTime ? "border-red-500" : "border-[#d1d5db]"}`}
                    />
                    <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6b7280]" />
                  </div>
                  {errors.endTime && <p className="text-sm text-red-500 mt-1">{errors.endTime.message}</p>}
                </div>

                {/* Duration */}
                <div>
                  <label className="text-[#374151] text-sm font-medium block mb-2">
                    Duration
                  </label>
                  <input
                    type="text"
                    placeholder="Duration Time"
                    {...register("duration")}
                    className="w-full h-12 px-4 border border-[#d1d5db] rounded-lg bg-white text-[#111827] placeholder:text-[#9ca3af] focus:outline-none focus:ring-2 focus:ring-[#6b46ff] focus:border-transparent"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-6">
                <button type="button" className="h-12 px-8 bg-white border border-[#e5e7eb] text-[#374151] font-medium text-base rounded-lg hover:bg-gray-50 cursor-pointer">
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="h-12 px-8 bg-[#6b46ff] text-white font-semibold text-base rounded-full cursor-pointer hover:brightness-110"
                >
                  Save & Continue
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}