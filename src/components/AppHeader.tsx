"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import { ChevronDown, LogOut } from "lucide-react";
import { useAuthStore } from "@/lib/store";

function useHydration() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

interface AppHeaderProps {
  isLoginPage?: boolean;
  title?: string;
}

export function AppHeader({ isLoginPage = false, title = "Dashboard" }: AppHeaderProps) {
  const router = useRouter();
  const [showDropdown, setShowDropdown] = useState(false);
  const isHydrated = useHydration();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const candidateLogout = useAuthStore((state) => state.candidateLogout);
  const employerLogout = useAuthStore((state) => state.employerLogout);
  const isCandidateAuthenticated = useAuthStore((state) => state.isCandidateAuthenticated);
  const isEmployerAuthenticated = useAuthStore((state) => state.isEmployerAuthenticated);

  const handleLogout = () => {
    if (isCandidateAuthenticated) {
      candidateLogout();
    } else if (isEmployerAuthenticated) {
      employerLogout();
    }
    router.push("/login");
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className={`h-19 bg-white px-8 flex items-center justify-center ${!isLoginPage ? 'border-b border-[#e5e7eb] shadow-sm' : ''}`}>
      <div className="w-full max-w-7xl flex items-center justify-between">
        {/* Left: Logo */}
        <div>
          
        
        
        <div className="flex items-center sm:gap-30">
          <button
            type="button"
            onClick={() => {
              if (isCandidateAuthenticated) {
                router.push("/candidate/dashboard");
              } else if (isEmployerAuthenticated) {
                router.push("/employer/dashboard");
              } else {
                router.push("/login");
              }
            }}
          >
            <Image 
              src="/logo.svg" 
              alt="AKIJ RESOURCE" 
              width={100} 
              height={32}
              className="h-8 w-auto cursor-pointer"
              priority
            />
          </button>
        <h1 className={`text-[#111827] font-semibold ${isLoginPage !== true ? 'text-left sm:block hidden' : 'hidden'}`}>
          {title}
          </h1>
        </div>
        </div>

        {/* Center: Title */}
        <h1 className={`text-[#111827] font-semibold ${isLoginPage ? 'sm:text-[24px] text-[14px] text-center' : 'hidden'}`}>
          {title}
        </h1>

        {/* Right: Profile Section - Only for non-login pages */}
        {!isLoginPage && (
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => isHydrated && setShowDropdown(!showDropdown)}
              className="flex items-center gap-3 cursor-pointer hover:bg-gray-100 p-2 rounded-lg transition-colors"
            >
              <div className="text-right sm:block hidden">
                <p className="text-[#111827] font-semibold text-[15px]">Arif Hossain</p>
                <p className="text-[#6b7280] text-[13px]">Ref. ID - 16101121</p>
              </div>
              <Image 
                src="/images/global/profile-image.svg" 
                alt="Profile" 
                width={40} 
                height={40}
                className="w-10 h-10 rounded-full"
              />
              <ChevronDown className="w-[18px] h-[18px] text-[#6b7280]" />
            </button>

            {isHydrated && showDropdown && (
              <div className="absolute right-0 top-full z-50 mt-2 w-48 rounded-[10px] border border-[#E5EAF2] bg-white py-2 shadow-lg">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-[13px] font-medium text-[#EF4444] cursor-pointer transition-colors hover:bg-[#FEF2F2]"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        )}

        {/* Right: Empty for Login Page to keep center aligned */}
        {isLoginPage && (
          <div className="w-[100px]" />
        )}
      </div>
    </header>
  );
}