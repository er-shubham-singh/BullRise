"use client";

import React from 'react';

export const Loader = ({ className = "" }) => {
  return (
    <div className={`flex items-center justify-center min-h-[200px] w-full ${className}`}>
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-4 border-primary/25 animate-pulse" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin" />
      </div>
    </div>
  );
};
