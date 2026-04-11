"use client";

import { AppHeader } from "@/components/AppHeader";

export default function CandidateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AppHeader isLoginPage={false} title="Candidate Panel" />
      {children}
    </>
  );
}