"use client";

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const Accordion = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  if (!items || !items.length) return null;

  return (
    <div className="space-y-4 w-full">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="border border-border rounded-lg overflow-hidden bg-background-card shadow-sm transition-all duration-200"
          >
            <button
              onClick={() => toggleItem(index)}
              className="w-full flex justify-between items-center px-4 sm:px-6 py-4 sm:py-5 text-left font-semibold text-text-main hover:bg-background-alt transition-colors duration-150 focus:outline-none"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-5 h-5 text-primary transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              className={`transition-all duration-300 overflow-hidden ${
                isOpen ? 'max-h-[500px] border-t border-border/60' : 'max-h-0'
              }`}
            >
              <div className="p-4 sm:p-6 text-text-desc leading-relaxed bg-background-card">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
