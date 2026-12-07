import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ExternalLink,
  Layers,
  Bot,
  FileText,
  Award,
  X,
  Download,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { HeroUliSdkArt, HeroUliKayaArt } from './OvtVectorArt';

export default function Hero() {
  const [activeDoc, setActiveDoc] = useState(null); // 'whitepaper' | 'capability' | null
  const [docContent, setDocContent] = useState('');
  const [docLoading, setDocLoading] = useState(false);

  const openDocumentModal = async (type) => {
    setActiveDoc(type);
    setDocLoading(true);
    const url = type === 'whitepaper' ? '/technical_whitepaper.md' : '/capability_statement.md';
    try {
      const res = await fetch(url);
      const text = await res.text();
      setDocContent(text);
    } catch {
      setDocContent('Failed to load document content.');
    } finally {
      setDocLoading(false);
    }
  };

  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 md:pt-34 md:pb-24 overflow-hidden bg-gradient-to-b from-slate-950 via-primary to-slate-900 text-white"
    >
      {/* Ambient Background Glows */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] left-[10%] w-[45%] h-[45%] rounded-full bg-secondary/15 blur-[130px]" />
        <div className="absolute top-[30%] -right-[10%] w-[40%] h-[50%] rounded-full bg-accent/15 blur-[130px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Corporate Identity & Headline */}
        <div className="text-center max-w-4xl mx-auto mb-12 md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold tracking-wider uppercase text-secondary mb-5">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              Open Vision Technology, LLC &bull; Common Controller &amp; Agentic AI
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] mb-5">
              Next-Gen Common Controller Architecture.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-cyan-300 to-accent">
                Extended for Agentic AI.
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
              Open Vision Technology answers the U.S. Army and multi-domain Common Controller challenge—delivering an <strong className="text-white">SAE AS4-C &amp; Army IOP</strong>-grounded software backbone (<strong className="text-secondary">Uli SDK</strong>) with a <strong className="text-white">dynamically built AI Knowledge Layer</strong> that unites multi-vendor drones, ground vehicles, sensors, operators, and AI agents into unified, collaborative teams.
            </p>
          </motion.div>

          {/* Secondary Corporate Resource Bar */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              onClick={() => openDocumentModal('whitepaper')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-slate-200 border border-white/15 font-medium text-xs sm:text-sm transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4 text-secondary" />
              Read Technical Whitepaper
            </button>
            <button
              onClick={() => openDocumentModal('capability')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-slate-200 border border-white/15 font-medium text-xs sm:text-sm transition-all cursor-pointer"
            >
              <Award className="w-4 h-4 text-accent" />
              DoD &amp; SBA Capability Statement
            </button>
          </motion.div>
        </div>

        {/* Dual Flagship Product Presenter Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
          {/* Flagship Product 1: Uli SDK */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="group relative rounded-2xl bg-slate-900/90 border border-secondary/35 hover:border-secondary/80 p-6 sm:p-7 flex flex-col justify-between shadow-2xl transition-all duration-300"
          >
            <div>
              {/* Top Pill & Domain Link */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/15 border border-secondary/40 text-secondary text-xs font-bold uppercase tracking-wider">
                  <Layers className="w-3.5 h-3.5" />
                  Flagship Software &bull; Uli SDK
                </span>
                <a
                  href="https://www.ulisdk.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300 hover:text-secondary transition-colors"
                >
                  www.ulisdk.com
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Vector Art Illustration */}
              <div className="h-44 sm:h-48 w-full rounded-xl bg-slate-950/90 border border-slate-800 p-2 mb-5 overflow-hidden">
                <HeroUliSdkArt />
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2.5 leading-snug">
                Uli SDK: Common Controller &amp; Agentic AI Backbone
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
                Grounded in <strong className="text-white">SAE AS4-C</strong> and <strong className="text-white">U.S. Army IOP</strong> principles and extended for Agentic AI—one self-configuring, radio-adaptive network where every robot, drone, and sensor is commandable from a single universal controller or AI agent.
              </p>

              {/* Key Teaser Bullets */}
              <ul className="space-y-2.5 mb-6 text-xs sm:text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Common Controller &amp; Human ↔ AI Handover:</strong> Universal 1-to-N asset control, ROS 2 Behavior Tree mission control, and seamless authority handover.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Contextual Knowledge Graph &amp; Flutter A2UI:</strong> Exported Markdown context builds a live Knowledge Graph for AI reasoning while native Dart-FFI metadata drives Flutter A2UI widgets.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Zero-Trust &amp; Redundant Safety:</strong> Certificate validation before access, Classified/Controlled/Unclassified data segregation based on client certificates, and redundant E-Stop.
                  </span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <a
                href="#uli-sdk"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-secondary hover:text-cyan-300 transition-colors"
              >
                See Why Engineers Choose Uli SDK
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://www.ulisdk.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-secondary hover:bg-secondary/90 text-white font-bold text-xs sm:text-sm shadow-lg shadow-secondary/25 transition-all"
              >
                Visit ulisdk.com
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Flagship Product 2: Uli Kaya */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="group relative rounded-2xl bg-slate-900/90 border border-accent/40 hover:border-accent/85 p-6 sm:p-7 flex flex-col justify-between shadow-2xl transition-all duration-300"
          >
            <div>
              {/* Top Pill & Domain Link */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/15 border border-accent/40 text-accent text-xs font-bold uppercase tracking-wider">
                  <Bot className="w-3.5 h-3.5" />
                  Uli SDK Demo Platform &bull; Uli Kaya
                </span>
                <a
                  href="https://www.ulikaya.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300 hover:text-accent transition-colors"
                >
                  www.ulikaya.com
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Vector Art Illustration */}
              <div className="h-44 sm:h-48 w-full rounded-xl bg-slate-950/90 border border-slate-800 p-2 mb-5 overflow-hidden">
                <HeroUliKayaArt />
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2.5 leading-snug">
                Uli Kaya: Live Uli SDK Demo — Gemma 4 Concierge &amp; Soccer Robot
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
                A dual NVIDIA Jetson Orin Nano demonstration platform built to showcase Uli SDK and NVIDIA Isaac ROS in action—conversing with visitors offline via Gemma 4 and chasing balls in robotic soccer matches.
              </p>

              {/* Key Teaser Bullets */}
              <ul className="space-y-2.5 mb-6 text-xs sm:text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Onboard Gemma 4 Product Concierge:</strong> Trained on your product catalog to answer customer questions locally with expressive eye animations.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">360° Holonomic Robotic Soccer Striker:</strong> Tracks rolling balls at 60 FPS, strafes omnidirectionally, and fires precision shots with its front kicker.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Living Uli SDK + Isaac ROS Showcase:</strong> Proves real-time 2-node Uli SDK coordination and zero-RViz telemetry on physical hardware.
                  </span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <a
                href="#uli-kaya"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-accent hover:text-orange-300 transition-colors"
              >
                Explore Uli Kaya&apos;s Real-World Benefits
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://www.ulikaya.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent hover:bg-accent/90 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-accent/25 transition-all"
              >
                Visit ulikaya.com
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Trust Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-secondary" />
            <span>SBA Certified WOSB / EDWOSB</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span>ROS 2 &amp; NVIDIA Isaac ROS</span>
            <span>&bull;</span>
            <span>DoD MOSA Compliant</span>
          </div>
        </motion.div>
      </div>

      {/* Document Reader Modal (Whitepaper & Capability Statement) */}
      {activeDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white text-slate-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-gray-100"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/80">
              <div className="flex items-center gap-2.5 text-primary font-bold text-lg">
                {activeDoc === 'whitepaper' ? (
                  <>
                    <FileText className="w-5 h-5 text-secondary" />
                    OVT Technical Whitepaper
                  </>
                ) : (
                  <>
                    <Award className="w-5 h-5 text-accent" />
                    Corporate Capability Statement
                  </>
                )}
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={
                    activeDoc === 'whitepaper'
                      ? '/technical_whitepaper.pdf'
                      : '/capability_statement.pdf'
                  }
                  download={
                    activeDoc === 'whitepaper'
                      ? 'OVT_Technical_Whitepaper.pdf'
                      : 'OVT_Capability_Statement.pdf'
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary/10 hover:bg-secondary/20 text-secondary font-semibold text-sm transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </a>
                <button
                  onClick={() => setActiveDoc(null)}
                  className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-6 md:p-8 overflow-y-auto prose prose-slate max-w-none prose-headings:text-primary prose-a:text-secondary hover:prose-a:text-secondary/80">
              {docLoading ? (
                <div className="py-12 text-center text-gray-500">Loading document...</div>
              ) : (
                <ReactMarkdown>{docContent}</ReactMarkdown>
              )}
            </div>

            <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end">
              <button
                onClick={() => setActiveDoc(null)}
                className="px-5 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium text-sm transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}
