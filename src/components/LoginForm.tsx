"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { PasswordInput } from "./PasswordInput";
import { useAuthStore } from "@/lib/store";

const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

function useHydration() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export function LoginForm() {
  const router = useRouter();
  const employerLogin = useAuthStore((state) => state.employerLogin);
  const candidateLogin = useAuthStore((state) => state.candidateLogin);
  const isEmployerAuthenticated = useAuthStore((state) => state.isEmployerAuthenticated);
  const isCandidateAuthenticated = useAuthStore((state) => state.isCandidateAuthenticated);
  const [isLoading, setIsLoading] = useState(false);
  const isHydrated = useHydration();

  useEffect(() => {
    if (!isHydrated) {
      return;
    }
    if (isEmployerAuthenticated) {
      router.push("/employer/dashboard");
    } else if (isCandidateAuthenticated) {
      router.push("/candidate/dashboard");
    }
  }, [isHydrated, isEmployerAuthenticated, isCandidateAuthenticated, router]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    
    if (data.email === "employer@example.com" && data.password === "password") {
      employerLogin();
      router.push("/employer/dashboard");
    } else if (data.email === "candidate@example.com" && data.password === "password") {
      candidateLogin();
      router.push("/candidate/dashboard");
    } else {
      alert("Invalid credentials");
    }
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center w-full px-4 py-2">
      <Card className="w-full max-w-135.5 bg-white shadow-lg rounded-xl border-none">
        <CardContent className="p-6 sm:p-9">
          
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-1">
            <div>
              <Label htmlFor="email" className="text-[#374151] text-sm font-medium block mb-2">
                Email / User ID
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email/User ID"
                {...register("email")}
                className={`h-12 border-[#d1d5db] rounded-lg bg-white text-[#111827] text-base placeholder:text-[#9ca3af] focus:ring-[#6b46ff] focus:border-[#6b46ff] ${errors.email ? "border-red-500" : ""}`}
              />
              {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
            </div>
            
            <div className="mt-5">
              <Label htmlFor="password" className="text-[#374151] text-sm font-medium block mb-2">
                Password
              </Label>
              <PasswordInput
                id="password"
                placeholder="Enter your password"
                value={watch("password")}
                onChange={(e) => setValue("password", e.target.value)}
                inputClassName={`h-12 border-[#d1d5db] rounded-lg bg-white text-[#111827] text-base placeholder:text-[#9ca3af] focus:ring-[#6b46ff] focus:border-[#6b46ff] ${errors.password ? "border-red-500" : ""}`}
              />
              {errors.password && <p className="text-sm text-red-500 mt-1">{errors.password.message}</p>}
            </div>
            
            <div className="text-right mt-2">
              <a href="#" className="text-[#334155] text-sm hover:underline">Forgot Password?</a>
            </div>
            
            <Button 
              type="submit" 
              className="w-full h-[52px] bg-[#6633FF] text-white text-base font-semibold rounded-full hover:brightness-110 mt-4"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Sign In"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}