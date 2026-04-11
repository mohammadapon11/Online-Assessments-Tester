"use client";

import { AppHeader } from "@/components/AppHeader";

export default function EmployerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AppHeader isLoginPage={false} title="Employer Panel" />
      {children}
    </>
  );
}