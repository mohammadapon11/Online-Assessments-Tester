"use client";

import { useState } from "react";
import Image from "next/image";
import { Input } from "@/components/ui/input";

interface PasswordInputProps {
  id?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  inputClassName?: string;
}

export function PasswordInput({ id, placeholder, value = "", onChange, className, inputClassName }: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={`relative ${className}`}>
      <Input
        id={id}
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={inputClassName}
      />
      <button
        type="button"
        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
        onClick={() => setShowPassword(!showPassword)}
      >
        <Image 
          src="/images/global/eye.svg" 
          alt={showPassword ? "Hide password" : "Show password"}
          width={20}
          height={20}
          className="w-5 h-5"
        />
      </button>
    </div>
  );
}