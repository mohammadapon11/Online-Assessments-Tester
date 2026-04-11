"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function ExamSuccessPage() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(5);

  const redirectToDashboard = useCallback(() => {
    router.push("/candidate/dashboard");
  }, [router]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (countdown === 0) {
      redirectToDashboard();
    }
  }, [countdown, redirectToDashboard]);

  return (
    <div className="flex flex-1 items-center justify-center px-4 py-8 md:px-8 md:py-10">
      <div className="w-full max-w-200 text-center">
        <div className="rounded-[14px] border border-[#E5EAF2] bg-white p-8 shadow-[0_10px_24px_rgba(15,23,42,0.04)] sm:p-10">
          <div className="flex justify-center">
            <Image
                src="/images/success/success.svg" 
                alt="Profile" 
                width={40} 
                height={40}
                className="w-10 h-10 rounded-full"
                />            
          </div>

          <h1 className="mt-6 text-[24px] font-bold text-[#334155]">
            Exam Submitted Successfully!
          </h1>

          <p className="mt-3 text-[14px] text-[#64748B]">
            Your exam has been submitted. You will be redirected to the dashboard shortly.
          </p>

          <div className="mt-8 flex items-center justify-center gap-2">
            <div className="h-2 w-2 animate-bounce rounded-full bg-[#6B46FF]" />
            <div className="h-2 w-2 animate-bounce rounded-full bg-[#6B46FF] [animation-delay:0.1s]" />
            <div className="h-2 w-2 animate-bounce rounded-full bg-[#6B46FF] [animation-delay:0.2s]" />
          </div>

          <p className="mt-6 text-[13px] text-[#94A3B8]">
            Redirecting in <span className="font-semibold text-[#6B46FF]">{countdown}</span> seconds...
          </p>
        </div>
      </div>
    </div>
  );
}