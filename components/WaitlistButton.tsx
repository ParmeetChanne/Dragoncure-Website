"use client";

import type { ReactNode } from "react";
import { useWaitlist } from "@/components/waitlist/WaitlistProvider";

type WaitlistButtonProps = {
  children: ReactNode;
  className?: string;
};

export function WaitlistButton({ children, className }: WaitlistButtonProps) {
  const { openWaitlist } = useWaitlist();
  return (
    <button type="button" onClick={openWaitlist} className={className}>
      {children}
    </button>
  );
}
