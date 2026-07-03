"use client";

import React from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  Cpu, 
  Sparkles, 
  Code, 
  Zap,
  Activity,
  Video,
  Megaphone,
  Palette,
  BookOpen,
  Users,
  Smartphone,
  Layers,
  Eye,
  Rocket,
  GitBranch,
  Terminal
} from 'lucide-react';

export const ServiceGraphic = ({ serviceId, isHovered }) => {
  switch (serviceId) {
    case 'trading-systems':
      return (
        <div className="absolute inset-0 w-full h-full bg-background-alt/30 high-tech-grid flex flex-col justify-between p-4 overflow-hidden">
          <div className="flex justify-between items-center w-full z-20">
            <span className="text-[8px] font-mono text-text-muted">Low-Latency Exec</span>
            <div className="flex items-center gap-1 bg-primary/10 px-2 py-0.5 rounded border border-primary/20 text-[9px] font-black text-primary">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              ALGO RUNNING
            </div>
          </div>
          <div className="relative h-24 w-full flex items-end justify-around px-2 z-10">
            <div className="flex flex-col items-center justify-end h-16 w-3">
              <div className="w-0.5 h-12 bg-rose-500/80" />
              <div className="w-2.5 h-6 bg-rose-600/90 rounded-sm -mt-8" />
            </div>
            <div className="flex flex-col items-center justify-end h-16 w-3">
              <div className="w-0.5 h-14 bg-primary/80" />
              <div className="w-2.5 h-8 bg-primary-dark/95 rounded-sm -mt-10" />
            </div>
            <div className="flex flex-col items-center justify-end h-16 w-3">
              <div className="w-0.5 h-10 bg-rose-500/80" />
              <div className="w-2.5 h-4 bg-rose-600/90 rounded-sm -mt-6" />
            </div>
            <div className="flex flex-col items-center justify-end h-16 w-3">
              <div className="w-0.5 h-16 bg-primary/80" />
              <div className="w-2.5 h-10 bg-primary-dark/95 rounded-sm -mt-13" />
            </div>
            <div className="flex flex-col items-center justify-end h-16 w-3">
              <div className="w-0.5 h-12 bg-primary/80" />
              <div className="w-2.5 h-7 bg-primary-dark/95 rounded-sm -mt-9" />
            </div>
            <svg className="absolute inset-0 w-full h-full z-20 pointer-events-none" viewBox="0 0 200 96" fill="none">
              <path 
                d="M 15 70 Q 55 20 95 65 T 185 15" 
                stroke="var(--primary)" 
                strokeWidth="2.5" 
                strokeLinecap="round"
                className={isHovered ? "animate-draw-path" : ""}
                style={{ filter: 'drop-shadow(0 0 4px var(--primary))' }}
              />
            </svg>
          </div>
          <div className="flex justify-between items-center w-full z-20 border-t border-border/50 pt-1 text-[8px] font-mono text-text-muted">
            <span>Slippage: &lt; 0.1ms</span>
            <span>XAUUSD: 2342.10</span>
          </div>
        </div>
      );

    case 'financial-tech':
      return (
        <div className="absolute inset-0 w-full h-full bg-background-alt/30 high-tech-grid flex items-center justify-center p-4 overflow-hidden">
          <div className={`absolute w-36 h-36 rounded-full border border-primary/10 bg-primary/5 blur-md transition-all duration-700 ${isHovered ? 'scale-125 opacity-100 bg-primary/10' : 'scale-95 opacity-50'}`} />
          <div 
            className="w-36 h-24 rounded-xl bg-gradient-to-tr from-blue-600 via-primary to-cyan-500 p-3 shadow-2xl flex flex-col justify-between border border-white/20 select-none z-10 transition-all duration-500 preserve-3d"
            style={{
              transform: isHovered ? 'translateZ(30px) rotateY(15deg) rotateX(10deg)' : 'translateZ(0) rotateY(0) rotateX(0)',
              boxShadow: isHovered ? '0 15px 30px rgba(0, 128, 255, 0.4)' : '0 4px 12px rgba(0,0,0,0.1)'
            }}
          >
            <div className="flex justify-between items-start">
              <div className="w-7 h-5 bg-amber-400/80 rounded-md border border-amber-300/40 relative overflow-hidden">
                <div className="absolute top-1/2 left-0 right-0 h-px bg-slate-900/20" />
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-900/20" />
              </div>
              <span className="text-[7px] font-black tracking-widest text-white/95">PAX CARD</span>
            </div>
            <div className="text-[9px] font-mono text-white/80 tracking-widest my-2">
              •••• •••• •••• 8824
            </div>
            <div className="flex justify-between items-end">
              <div className="flex flex-col">
                <span className="text-[5px] text-white/40 uppercase">Cardholder</span>
                <span className="text-[7px] font-semibold text-white/90">SECURE BILLING</span>
              </div>
              <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-[7px] font-bold text-white">
                VISA
              </div>
            </div>
          </div>
        </div>
      );

    case 'website-development':
      return (
        <div className="absolute inset-0 w-full h-full bg-background-alt/30 high-tech-grid flex items-center justify-center p-4">
          <div 
            className="w-40 h-28 bg-background border border-border rounded-xl shadow-lg relative flex overflow-hidden z-10 transition-all duration-500"
            style={{
              transform: isHovered ? 'translateY(-4px)' : 'translateY(0)'
            }}
          >
            <div className="w-6 h-full border-r border-border bg-background-alt/50 flex flex-col gap-1.5 items-center py-2">
              <div className="w-3.5 h-3.5 rounded bg-primary/20 border border-primary/40 flex items-center justify-center"><Code className="w-2.5 h-2.5 text-primary" /></div>
              <div className="w-3.5 h-3.5 rounded bg-text-muted/10 border border-border" />
              <div className="w-3.5 h-3.5 rounded bg-text-muted/10 border border-border" />
            </div>
            <div className="flex-1 p-2 flex flex-col justify-between">
              <div className="flex justify-between items-center pb-1 border-b border-border">
                <div className="w-10 h-2 bg-text-muted/10 rounded" />
                <div className="flex gap-1">
                  <div className="w-4 h-2 bg-primary/20 rounded" />
                  <div className="w-4 h-2 bg-text-muted/10 rounded" />
                </div>
              </div>
              <div className="w-full flex-1 my-1.5 border border-dashed border-primary/60 bg-primary/5 rounded relative flex items-center justify-center">
                <span className="text-[6px] font-mono text-primary font-bold">hero-section</span>
                <div className="absolute -top-1 -left-1 w-1.5 h-1.5 bg-background border border-primary rounded" />
                <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-background border border-primary rounded" />
                <div className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-background border border-primary rounded" />
                <div className="absolute -bottom-1 -right-1 w-1.5 h-1.5 bg-background border border-primary rounded" />
              </div>
              <div className="flex justify-between items-center text-[5.5px] font-mono text-text-muted">
                <span>w: 100%</span>
                <span>h: 450px</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'custom-software':
      return (
        <div className="absolute inset-0 w-full h-full bg-background-alt/30 high-tech-grid flex items-center justify-center p-4 overflow-hidden">
          <div className="w-44 h-32 relative flex flex-col justify-center items-center select-none z-10 preserve-3d">
            {/* Database layer (Bottom) */}
            <div 
              className={`w-36 py-1.5 bg-background border border-border rounded-lg shadow flex items-center gap-2 px-3 transition-all duration-500 absolute ${
                isHovered ? '-translate-y-8 scale-95 border-primary/45 opacity-60' : '-translate-y-6 scale-90 opacity-40'
              }`}
              style={{ transform: 'rotateX(55deg) rotateZ(-15deg)' }}
            >
              <Layers className="w-3.5 h-3.5 text-text-muted" />
              <span className="text-[8px] font-mono text-text-muted">DB_LAYER: POSTGRESQL</span>
            </div>

            {/* Core API Middleware layer (Middle) */}
            <div 
              className={`w-36 py-1.5 bg-background border border-border rounded-lg shadow-lg flex items-center gap-2 px-3 transition-all duration-500 absolute z-20 ${
                isHovered ? 'scale-100 border-primary/60 shadow-primary/10' : '-translate-y-1 scale-95 border-border shadow-sm'
              }`}
              style={{ transform: 'rotateX(55deg) rotateZ(-15deg)' }}
            >
              <Cpu className="w-3.5 h-3.5 text-primary animate-pulse" />
              <span className="text-[8px] font-mono text-text-main font-bold">API_CORE: NESTJS</span>
            </div>

            {/* Frontend Client layer (Top) */}
            <div 
              className={`w-36 py-1.5 bg-background border border-border rounded-lg shadow flex items-center gap-2 px-3 transition-all duration-500 absolute ${
                isHovered ? 'translate-y-8 scale-105 border-primary/80 shadow-md' : 'translate-y-4 scale-100'
              }`}
              style={{ transform: 'rotateX(55deg) rotateZ(-15deg)' }}
            >
              <Code className="w-3.5 h-3.5 text-primary" />
              <span className="text-[8px] font-mono text-primary font-bold">CLIENT_UI: REACT</span>
            </div>
          </div>
        </div>
      );

    case 'mobile-apps':
      return (
        <div className="absolute inset-0 w-full h-full bg-background-alt/30 high-tech-grid flex items-center justify-center p-4 overflow-hidden">
          <div 
            className="w-26 h-36 bg-background border-2 border-border/80 rounded-2xl relative flex flex-col p-1.5 select-none z-10 transition-all duration-500 shadow-md"
            style={{
              transform: isHovered ? 'translateY(-5px) rotateY(-8deg)' : 'translateY(0) rotateY(0)'
            }}
          >
            <div className="w-10 h-1 bg-border rounded-full mx-auto mb-1.5" />
            <div className="flex-1 rounded-lg bg-background-alt/50 border border-border/70 p-1 flex flex-col gap-1.5 overflow-hidden relative">
              <div className="flex justify-between items-center text-[5.5px] font-mono text-text-muted border-b border-border/60 pb-0.5">
                <span>12:00 PM</span>
                <span>API SYNC</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3.5 h-3.5 rounded-full bg-primary/20 flex items-center justify-center text-[7px] text-primary font-bold">DB</div>
                <div className="flex-1 flex flex-col gap-0.5">
                  <div className="w-12 h-1 bg-primary/55 rounded" />
                  <div className="w-8 h-0.5 bg-text-muted/30 rounded" />
                </div>
              </div>
              <div 
                className="rounded bg-background border border-primary/25 p-1 text-[5px] font-mono text-primary leading-normal text-left transition-all duration-500"
                style={{
                  transform: isHovered ? 'translateY(0)' : 'translateY(4px)'
                }}
              >
                <span className="text-pink-400 font-bold">GET</span> /api/devs <br />
                <span className="text-emerald-400 font-bold">200 OK</span> <br />
                &#123; status: <span className="text-amber-500">"active"</span> &#125;
              </div>
              <div className="flex justify-between items-center bg-background/80 p-0.5 px-1 rounded border border-border">
                <span className="text-[4.5px] text-text-desc font-bold">STABLE</span>
                <div className="w-3.5 h-1.5 bg-primary rounded-full relative flex items-center justify-end px-0.5">
                  <div className="w-1 h-1 bg-background rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'cross-platform':
      return (
        <div className="absolute inset-0 w-full h-full bg-background-alt/30 high-tech-grid flex items-center justify-center gap-3 p-4 overflow-hidden">
          {/* iOS Device Left */}
          <div 
            className="w-20 h-32 bg-background border border-border/80 rounded-xl relative flex flex-col p-1 transition-all duration-500 shadow"
            style={{
              transform: isHovered ? 'rotateY(10deg) translateY(-2px)' : 'rotateY(0) translateY(0)'
            }}
          >
            <div className="flex-1 rounded bg-slate-100/50 border border-slate-200/50 p-1 flex flex-col items-center justify-between text-center overflow-hidden">
              <span className="text-[5.5px] font-black text-text-muted tracking-wider uppercase border-b border-border/40 pb-0.5 w-full">iOS Node</span>
              <Smartphone className="w-4 h-4 text-primary" />
              <div className="w-12 h-1 bg-primary/40 rounded" />
              <span className="text-[5px] font-mono text-[#0052cc] font-black bg-[#0052cc]/10 px-1 py-0.5 rounded">SWIFT</span>
            </div>
          </div>

          {/* Android Device Right */}
          <div 
            className="w-20 h-32 bg-background border border-border/80 rounded-xl relative flex flex-col p-1 transition-all duration-500 shadow"
            style={{
              transform: isHovered ? 'rotateY(-10deg) translateY(-2px)' : 'rotateY(0) translateY(0)'
            }}
          >
            <div className="flex-1 rounded bg-slate-100/50 border border-slate-200/50 p-1 flex flex-col items-center justify-between text-center overflow-hidden">
              <span className="text-[5.5px] font-black text-text-muted tracking-wider uppercase border-b border-border/40 pb-0.5 w-full">Android Node</span>
              <Smartphone className="w-4 h-4 text-primary" />
              <div className="w-12 h-1 bg-primary/40 rounded" />
              <span className="text-[5px] font-mono text-emerald-600 font-black bg-emerald-500/10 px-1 py-0.5 rounded">KOTLIN</span>
            </div>
          </div>
        </div>
      );

    case 'saas-development':
      return (
        <div className="absolute inset-0 w-full h-full bg-background-alt/30 high-tech-grid flex items-center justify-center p-4 overflow-hidden">
          <div className="relative w-44 h-32 flex items-center justify-center z-10 preserve-3d">
            {/* Multi-tenant database layers card array */}
            <div 
              className={`w-36 h-20 rounded-xl bg-background border border-border p-3 flex flex-col justify-between shadow-md transition-all duration-500 absolute ${
                isHovered ? '-translate-y-4 -translate-x-4 border-primary/40' : '-translate-y-2 -translate-x-2'
              }`}
              style={{ transform: 'rotateX(45deg) rotateY(-5deg) rotateZ(10deg)' }}
            >
              <div className="flex justify-between items-center">
                <span className="text-[6px] font-mono text-text-muted">Tenant_B: Stripe</span>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              </div>
              <div className="w-full h-1 bg-border/80 rounded" />
              <span className="text-[7.5px] font-black text-text-main font-bold">CLIENT_PORTAL: B</span>
            </div>

            <div 
              className={`w-36 h-20 rounded-xl bg-background border border-border p-3 flex flex-col justify-between shadow-lg transition-all duration-500 absolute z-20 ${
                isHovered ? 'translate-y-2 translate-x-2 border-primary' : 'translate-y-1 translate-x-1'
              }`}
              style={{ transform: 'rotateX(45deg) rotateY(-5deg) rotateZ(10deg)' }}
            >
              <div className="flex justify-between items-center">
                <span className="text-[6px] font-mono text-text-muted">Tenant_A: Master</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </div>
              <div className="w-full h-1 bg-primary/45 rounded" />
              <span className="text-[7.5px] font-black text-primary font-bold">CLIENT_PORTAL: A</span>
            </div>
          </div>
        </div>
      );

    case 'software-integration':
      return (
        <div className="absolute inset-0 w-full h-full bg-background-alt/30 high-tech-grid flex items-center justify-center p-4 overflow-hidden">
          <div className="w-40 h-28 relative flex items-center justify-center z-10 preserve-3d">
            {/* Gear A (left) */}
            <div 
              className={`w-16 h-16 rounded-full border-4 border-dashed border-primary/60 flex items-center justify-center transition-transform duration-700 ${
                isHovered ? 'rotate-[180deg]' : 'rotate-0'
              }`}
            >
              <GitBranch className="w-6 h-6 text-primary" />
            </div>

            {/* Gear B (right) */}
            <div 
              className={`w-14 h-14 rounded-full border-4 border-dashed border-border/80 flex items-center justify-center transition-transform duration-700 -ml-2 -mt-6 ${
                isHovered ? '-rotate-[180deg]' : 'rotate-0'
              }`}
            >
              <Cpu className="w-5 h-5 text-text-muted" />
            </div>

            {/* Webhook API node */}
            <div className={`absolute bottom-2 bg-background border border-border rounded p-1 px-2 text-[6px] font-mono font-bold text-text-main transition-transform ${
              isHovered ? 'scale-105 border-primary' : 'scale-95'
            }`}>
              <span>WEBHOOK_SYNC: 200 OK</span>
            </div>
          </div>
        </div>
      );

    case 'ai-development':
      return (
        <div className="absolute inset-0 w-full h-full bg-background-alt/30 high-tech-grid flex items-center justify-center p-4 overflow-hidden">
          <div className="relative w-40 h-28 flex items-center justify-center z-10">
            <div className="absolute w-8 h-8 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center z-20">
              <Cpu className="w-4 h-4 text-primary animate-pulse" />
              <div className="absolute inset-0 rounded-full border border-primary/30 animate-ping-glow" />
            </div>
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 200 120">
              <line x1="100" y1="60" x2="40" y2="30" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1="100" y1="60" x2="160" y2="30" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" />
              <line x1="100" y1="60" x2="100" y2="100" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" />
              {isHovered && (
                <>
                  <circle r="3" fill="var(--primary)">
                    <animateMotion path="M 100 60 L 40 30" dur="1.5s" repeatCount="indefinite" />
                  </circle>
                  <circle r="3" fill="var(--primary)">
                    <animateMotion path="M 100 60 L 160 30" dur="1.5s" repeatCount="indefinite" />
                  </circle>
                  <circle r="3" fill="var(--primary)">
                    <animateMotion path="M 100 60 L 100 100" dur="1.5s" repeatCount="indefinite" />
                  </circle>
                </>
              )}
            </svg>
            <div className="absolute left-2 top-2 bg-background border border-border shadow rounded p-1 text-[5px] font-mono font-bold text-text-main flex flex-col items-center">
              <span>RAG_STORE</span>
              <span className="text-[4px] text-emerald-500 font-bold">INDEXED</span>
            </div>
            <div className="absolute right-2 top-2 bg-background border border-border shadow rounded p-1 text-[5px] font-mono font-bold text-text-main flex flex-col items-center">
              <span>LLM_MODEL</span>
              <span className="text-[4px] text-primary font-bold">FINE_TUNING</span>
            </div>
            <div className="absolute bottom-1 bg-background border border-border shadow rounded p-1 px-2 text-[5px] font-mono font-bold text-text-main flex flex-col items-center">
              <span>VECTOR_DB</span>
              <span className="text-[4px] text-text-muted">REPLICATED</span>
            </div>
          </div>
        </div>
      );

    case 'ar-vr-development':
      return (
        <div className="absolute inset-0 w-full h-full bg-background-alt/30 high-tech-grid flex items-center justify-center p-4 overflow-hidden">
          <div className="relative w-28 h-28 flex items-center justify-center z-10">
            {/* Rotating 3D wireframe box */}
            <svg 
              className={`w-full h-full overflow-visible transition-transform duration-1000 ${
                isHovered ? 'rotate-[45deg] scale-110' : 'rotate-0 scale-100'
              }`} 
              viewBox="0 0 100 100"
            >
              {/* Outer boundary */}
              <rect x="25" y="25" width="50" height="50" fill="none" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" />
              {/* Inner tracking focal point */}
              <circle cx="50" cy="50" r="10" fill="none" stroke="var(--primary)" strokeWidth="1.5" className="animate-pulse" />
              <Eye className="w-5 h-5 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              
              {/* 3D tracking nodes */}
              <circle cx="25" cy="25" r="2.5" fill="var(--primary)" />
              <circle cx="75" cy="25" r="2.5" fill="var(--primary)" />
              <circle cx="25" cy="75" r="2.5" fill="var(--primary)" />
              <circle cx="75" cy="75" r="2.5" fill="var(--primary)" />
            </svg>
            <div className="absolute bottom-1 bg-background/90 px-2 py-0.5 rounded border border-border text-[6px] font-mono font-bold text-text-desc">
              SPATIAL_TRACK: ON
            </div>
          </div>
        </div>
      );

    case 'app-store-deployment':
      return (
        <div className="absolute inset-0 w-full h-full bg-background-alt/30 high-tech-grid flex flex-col justify-between p-4 overflow-hidden">
          <div className="flex justify-between items-center w-full z-20">
            <span className="text-[8px] font-mono text-text-muted">App Store & Play Store</span>
            <div className="flex items-center gap-1 bg-primary/10 px-2 py-0.5 rounded border border-primary/20 text-[8px] font-black text-primary animate-pulse">
              ASO DEPLOYED
            </div>
          </div>

          {/* Rocket boosting overlay */}
          <div className="relative h-20 w-full flex items-center justify-center z-10">
            <Rocket 
              className={`w-8 h-8 text-primary transition-transform duration-500 ${
                isHovered ? '-translate-y-4 scale-110 rotate-12 text-primary-dark' : 'translate-y-0 scale-100 rotate-0'
              }`} 
            />
            {isHovered && (
              <div className="absolute w-4 h-10 bg-gradient-to-t from-primary/10 to-transparent bottom-0 rotate-12 blur-sm animate-pulse" />
            )}
          </div>

          <div className="flex justify-between items-center w-full z-20 border-t border-border/50 pt-1 text-[8px] font-mono text-text-muted">
            <span>iOS: Ready</span>
            <span>Android: Deployed</span>
          </div>
        </div>
      );

    case 'digital-marketing':
      return (
        <div className="absolute inset-0 w-full h-full bg-background-alt/30 high-tech-grid flex flex-col justify-between p-4 overflow-hidden">
          <div className="flex justify-between items-center w-full z-20">
            <span className="text-[8px] font-mono text-text-muted">Campaign ROI</span>
            <div className="flex items-center gap-1 bg-primary/10 px-2 py-0.5 rounded border border-primary/20 text-[8px] font-black text-primary">
              CONVERSION +34%
            </div>
          </div>
          <div className="relative h-20 w-full flex items-end z-10 my-1">
            <svg className="absolute inset-0 w-full h-full z-20 pointer-events-none" viewBox="0 0 200 80" fill="none">
              <path 
                d="M 10 70 C 50 65 90 20 190 10" 
                stroke="var(--primary)" 
                strokeWidth="2.5" 
                strokeLinecap="round"
                className={isHovered ? "animate-draw-path" : ""}
                style={{ filter: 'drop-shadow(0 0 3px var(--primary))' }}
              />
            </svg>
            <div className="absolute bottom-1 right-2 flex gap-1 z-20">
              <div className={`px-1.5 py-0.5 rounded bg-background border border-border text-[6.5px] font-semibold text-text-main shadow transition-transform duration-500 ${isHovered ? 'scale-110' : 'scale-95'}`}>
                ROAS 4.8x
              </div>
              <div className={`px-1.5 py-0.5 rounded bg-background border border-border text-[6.5px] font-semibold text-primary shadow transition-transform duration-500 ${isHovered ? 'scale-110' : 'scale-95'}`}>
                ROI +380%
              </div>
            </div>
          </div>
          <div className="flex justify-between items-center w-full z-20 border-t border-border/50 pt-1 text-[8px] font-mono text-text-muted">
            <span>CPC: $0.18</span>
            <span>Organic Traffic: 84%</span>
          </div>
        </div>
      );

    case 'creative-branding':
      return (
        <div className="absolute inset-0 w-full h-full bg-background-alt/30 high-tech-grid flex items-center justify-center p-4 overflow-hidden">
          <div className="absolute w-[80%] h-[75%] border border-dashed border-primary/20 rounded-lg flex flex-col justify-between p-2">
            <div className="flex justify-between">
              <span className="text-[7px] font-mono text-text-muted/60">W: 1000</span>
              <span className="text-[7px] font-mono text-text-muted/60">H: 1000</span>
            </div>
          </div>
          <div className="relative w-20 h-20 flex items-center justify-center z-10">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 100 100">
              <path 
                d="M 50 15 L 85 75 L 15 75 Z" 
                fill="rgba(0, 128, 255, 0.08)" 
                stroke="var(--primary)" 
                strokeWidth="1.5"
                className={isHovered ? "animate-draw-path" : ""}
                style={{
                  strokeDasharray: '1000',
                  strokeDashoffset: isHovered ? '0' : '1000',
                  transition: 'stroke-dashoffset 2s ease'
                }}
              />
              <circle cx="50" cy="15" r="3" fill="#ffffff" stroke="var(--primary)" strokeWidth="2.5" className={isHovered ? "animate-pulse" : ""} />
              <circle cx="85" cy="75" r="3" fill="#ffffff" stroke="var(--primary)" strokeWidth="2.5" />
              <circle cx="15" cy="75" r="3" fill="#ffffff" stroke="var(--primary)" strokeWidth="2.5" />
            </svg>
          </div>
          <div 
            className="absolute z-20 flex items-center gap-1 pointer-events-none transition-all duration-700"
            style={{
              left: isHovered ? '95px' : '50px',
              top: isHovered ? '40px' : '25px',
            }}
          >
            <svg className="w-3.5 h-3.5 text-primary fill-primary rotate-[-90deg]" viewBox="0 0 24 24">
              <path d="M4.5 2.25l15 15-6.75 2.25-3 6.75-5.25-24z" />
            </svg>
            <span className="text-[6.5px] font-black px-1.5 py-0.5 rounded bg-primary text-white shadow-lg uppercase">Alex</span>
          </div>
          <div className="absolute bottom-2.5 flex gap-1.5 z-20 bg-background/80 px-2.5 py-1 rounded-full border border-border shadow-sm">
            <div className="w-2.5 h-2.5 rounded-full bg-primary border border-white/10" />
            <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-white/10" />
            <div className="w-2.5 h-2.5 rounded-full bg-sky-400 border border-white/10" />
            <div className="w-2.5 h-2.5 rounded-full bg-indigo-400 border border-white/10" />
          </div>
        </div>
      );

    default:
      return (
        <div className="absolute inset-0 w-full h-full bg-background-alt/30 flex items-center justify-center p-4">
          <Zap className="w-10 h-10 text-primary animate-pulse" />
        </div>
      );
  }
};
