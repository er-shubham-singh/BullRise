"use client";

import React, { useState, useEffect, useRef } from 'react';

export const AnimatedCounter = ({ value }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  // Parse prefix, decimal/integer number, and suffix (e.g., "$5.8M+" -> prefix: "$", number: 5.8, suffix: "M+")
  const match = String(value).match(/^([^\d]*)([\d.]+)(.*)$/);
  const prefix = match ? match[1] : "";
  const targetNumber = match ? parseFloat(match[2]) : 0;
  const suffix = match ? match[3] : "";
  const isFloat = match ? match[2].includes('.') : false;
  const decimalPlaces = isFloat ? match[2].split('.')[1].length : 0;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp = null;
    const duration = 2000; // 2 seconds animation duration

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Ease out quad formula: f(t) = t * (2 - t)
      const easeProgress = progress * (2 - progress);
      
      const currentCount = easeProgress * targetNumber;
      setCount(currentCount);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(targetNumber);
      }
    };

    window.requestAnimationFrame(step);
  }, [isVisible, targetNumber]);

  return (
    <span ref={elementRef} className="tabular-nums">
      {prefix}
      {isFloat ? count.toFixed(decimalPlaces) : Math.floor(count)}
      {suffix}
    </span>
  );
};

export default AnimatedCounter;
