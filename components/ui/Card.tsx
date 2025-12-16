import React from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = false,
}: CardProps) {
  const baseStyles =
    "bg-white rounded-2xl p-6 shadow-sm border border-gray-100";
  const hoverStyles = hover
    ? "transition-all duration-300 hover:shadow-xl hover:shadow-[#6720FF]/10 hover:scale-[1.02] hover:border-[#6720FF]/20"
    : "";

  return (
    <div className={cn(baseStyles, hoverStyles, className)}>{children}</div>
  );
}
