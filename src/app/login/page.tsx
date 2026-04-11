"use client";

import { AppHeader } from "@/components/AppHeader";
import { LoginForm } from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <div>
      <AppHeader isLoginPage={true} title="Akij Ibos"/>

    <div className="flex-1 fex items-center justify-center w-full max-w-[600px] mx-auto px-4 py-8 sm:mt-20 mt-0">
      <h2 className="text-[#111827] sm:text-[24px] text-[20px] font-bold text-center mb-8">Sign In</h2>
      <LoginForm />
    </div>
    </div>
  );
}