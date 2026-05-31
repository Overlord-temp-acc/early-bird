"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent" | "outline" | "text";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  className,
  icon,
  iconPosition = "right",
  children,
  onClick,
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-xl transition-all focus:outline-none disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none font-sans";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-slate-800 active:scale-98 border border-transparent shadow-[0_1px_2px_rgba(0,0,0,0.05)]",
    secondary: "bg-secondary text-white hover:bg-blue-600 active:scale-98 border border-transparent shadow-[0_1px_2px_rgba(37,99,235,0.15)]",
    accent: "bg-accent text-primary hover:bg-amber-500 active:scale-98 border border-transparent font-semibold shadow-[0_1px_2px_rgba(245,158,11,0.1)]",
    outline: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 active:bg-slate-100",
    text: "text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-transparent active:bg-slate-100",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs font-semibold rounded-lg",
    md: "px-5 py-2.5 text-sm font-semibold",
    lg: "px-6 py-3 text-base font-semibold",
    xl: "px-8 py-4 text-lg font-bold rounded-2xl",
  };


  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...(props as any)}
    >
      {icon && iconPosition === "left" && <span className="mr-2 inline-flex">{icon}</span>}
      {children}
      {icon && iconPosition === "right" && <span className="ml-2 inline-flex">{icon}</span>}
    </motion.button>
  );
};
