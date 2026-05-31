"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionItemProps {
  title: string;
  children: React.ReactNode;
  isOpen?: boolean;
  onToggle?: () => void;
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
  title,
  children,
  isOpen: propsIsOpen,
  onToggle,
}) => {
  const [localIsOpen, setLocalIsOpen] = useState(false);
  const isCurrentlyOpen = propsIsOpen !== undefined ? propsIsOpen : localIsOpen;
  const handleToggle = onToggle !== undefined ? onToggle : () => setLocalIsOpen(!localIsOpen);

  return (
    <div className="border-b border-slate-200 py-4 last:border-0">
      <button
        onClick={handleToggle}
        className="flex w-full items-center justify-between text-left focus:outline-none py-2 group cursor-pointer"
        aria-expanded={isCurrentlyOpen}
      >
        <span className="text-base font-semibold text-slate-900 group-hover:text-secondary transition-colors duration-200">
          {title}
        </span>
        <motion.span
          animate={{ rotate: isCurrentlyOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="ml-4 flex-shrink-0 text-slate-400 group-hover:text-slate-650"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isCurrentlyOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ 
              height: "auto", 
              opacity: 1,
              transition: { height: { duration: 0.25, ease: "easeOut" }, opacity: { duration: 0.2 } }
            }}
            exit={{ 
              height: 0, 
              opacity: 0,
              transition: { height: { duration: 0.2, ease: "easeIn" }, opacity: { duration: 0.15 } }
            }}
            className="overflow-hidden"
          >
            <div className="pt-2 pb-3 text-sm text-slate-600 leading-relaxed font-normal">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface AccordionProps {
  items: Array<{ title: string; content: React.ReactNode }>;
  className?: string;
  allowMultiple?: boolean;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  className,
  allowMultiple = false,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    if (allowMultiple) return; // Multiple managed locally inside AccordionItem
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={cn("divide-y divide-slate-200 border-t border-b border-slate-200", className)}>
      {items.map((item, idx) => (
        <AccordionItem
          key={idx}
          title={item.title}
          isOpen={allowMultiple ? undefined : openIndex === idx}
          onToggle={() => handleToggle(idx)}
        >
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
};
