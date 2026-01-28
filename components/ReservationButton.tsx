"use client";

import { useState } from "react";
import { ReservationModal } from "@/components/ReservationModal";

interface ReservationButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

export function ReservationButton({
  children,
  variant = "primary",
  className = "",
}: ReservationButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const baseStyles =
    "inline-block px-8 py-3.5 rounded-sm transition-all duration-200 font-medium text-center cursor-pointer";

  const variantStyles = {
    primary: "bg-bn-accent text-bn-dark hover:bg-bn-accent-hover",
    secondary:
      "border-2 border-bn-light text-bn-light hover:bg-bn-light hover:text-bn-dark",
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      >
        {children}
      </button>
      <ReservationModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
