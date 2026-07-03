"use client";

import React from 'react';
import { Button } from './ui/Button';

export const StartProjectTrigger = () => {
  const handleOpen = () => {
    window.dispatchEvent(new CustomEvent('open-project-modal'));
  };

  return (
    <Button
      variant="white"
      size="lg"
      onClick={handleOpen}
      className="font-bold text-primary hover:shadow-lg transition-shadow duration-200"
    >
      Start your Project
    </Button>
  );
};
