"use client";

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ServiceGraphic } from './ServiceGraphic';

export const ServiceCard = ({ service }) => {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState('');
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Tilt the card container
    const rotateX = ((centerY - y) / centerY) * 12; // Max 12 deg
    const rotateY = ((x - centerX) / centerX) * -12; // Max -12 deg
    
    setTransformStyle(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`);
    setSpotlightPos({ x, y });
    setIsHovered(true);
  };
  
  const handleMouseLeave = () => {
    setTransformStyle('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setIsHovered(false);
  };

  return (
    <Link 
      href={`/services/${service.id}`}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="block group cursor-pointer text-left focus:outline-none"
    >
      <div 
        className="w-full h-52 bg-background-card rounded-2xl border border-border overflow-hidden flex items-center justify-center relative shadow-sm mb-5 transition-all duration-300 group-hover:border-primary/40"
        style={{
          transform: transformStyle,
          transformStyle: 'preserve-3d',
          transition: 'transform 0.15s ease-out, border-color 0.3s ease, box-shadow 0.3s ease',
        }}
      >
        {/* Spotlight overlay inside card */}
        {isHovered && (
          <div
            className="absolute pointer-events-none inset-0 z-10 transition-opacity duration-300"
            style={{
              background: `radial-gradient(350px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(0, 128, 255, 0.12), transparent 45%)`,
            }}
          />
        )}
        
        {/* Graphic Content based on service id */}
        <div className="absolute inset-0 preserve-3d w-full h-full">
          <ServiceGraphic serviceId={service.id} isHovered={isHovered} />
        </div>
      </div>
      
      {/* Title */}
      <h3 className="text-lg sm:text-xl font-bold text-text-main mb-2 group-hover:text-primary transition-colors duration-300">
        {service.title}
      </h3>
      
      {/* Description */}
      <p className="text-xs sm:text-sm text-text-desc leading-relaxed mb-3">
        {service.description}
      </p>

      {/* Clickability Link Indicator */}
      <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-bold text-primary group-hover:text-primary-hover transition-colors duration-300">
        View integration blueprint
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 duration-200" />
      </div>
    </Link>
  );
};
