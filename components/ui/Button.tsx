import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  className?: string;
  target?: string;
  rel?: string;
}

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  onClick,
  className = "",
  target,
  rel,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-bold rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    primary:
      "bg-[#6720FF] text-white hover:bg-[#5a1ae6] focus:ring-[#6720FF] shadow-lg shadow-[#6720FF]/30 hover:shadow-xl hover:shadow-[#6720FF]/40",
    secondary:
      "bg-white text-[#6720FF] hover:bg-[#6720FF]/10 focus:ring-[#6720FF] border-2 border-[#6720FF]",
    outline:
      "border-2 border-[#6720FF] text-[#6720FF] hover:bg-[#6720FF] hover:text-white focus:ring-[#6720FF]",
    ghost: "text-[#6720FF] hover:bg-[#6720FF]/10 focus:ring-[#6720FF]",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={classes} target={target} rel={rel}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
