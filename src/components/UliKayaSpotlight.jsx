import React from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  ExternalLink,
  MessageSquareText,
  Trophy,
  Cpu,
  Sparkles,
  CheckCircle2,
  Eye,
  Volume2,
  Navigation,
} from 'lucide-react';

const kayaHighlights = [
  {
    icon: MessageSquareText,
    badge: 'Onboard Gemma 4 LLM',
    title: 'Interactive Customer Concierge & Brand Ambassador',
    description:
      'Trained on your product catalog and domain knowledge, Uli Kaya converses naturally with visitors, answers technical questions on the spot, turns toward speakers using 360° acoustic localization, and reacts with expressive mechanical eyes—100% offline with zero cloud latency.',
    color: 'text-secondary',
    border: 'border-secondary/30',
    bg: 'bg-secondary/10',
  },
  {
    icon: Trophy,
    badge: '60 FPS Vision + Omni Drive',
    title: 'Autonomous Robotic Soccer & Dynamic Target Tracking',
    description:
      'Uli Kaya tracks rolling soccer balls in real time, predicts trajectories, strafes instantaneously on its 3-wheel holonomic drive without waiting to pivot, and fires precision shots with its integrated front kicker—turning complex visual servoing into an unforgettable crowd magnet.',
    color: 'text-accent',
    border: 'border-accent/30',
    bg: 'bg-accent/10',
  },
  {
    icon: Cpu,
    badge: 'Dual Jetson Orin Nano + Isaac ROS',
    title: 'Living Reference Showcase for Uli SDK + NVIDIA Isaac ROS',
    description:
      'Architected as a 2-node Uli SDK subsystem (AI/Vision Computer + Real-Time Navigation & Control Computer), Uli Kaya proves how hardware-accelerated NVIDIA Isaac ROS perception and Uli SDK zero-RViz telemetry work together in physical missions.',
    color: 'text-emerald-400',
    border: 'border-emerald-500/30',
    bg: 'bg-emerald-500/10',
  },
];

export default function UliKayaSpotlight() {
  return (
    <section
      id="uli-kaya"
      className="py-24 bg-slate-950 text-white relative overflow-hidden border-b border-slate-800"
    >
      {/* Subtle Ambient Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-[35%] h-[40%] rounded-full bg-accent/10 blur-[130px]" />
        <div className="absolute bottom-[10%] right-[5%] w-[35%] h-[40%] rounded-full bg-secondary/15 blur-[130px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/15 border border-accent/40 text-accent text-xs font-bold uppercase tracking-wider mb-4">
              <Bot className="w-3.5 h-3.5" />
              Product Spotlight 02 &bull; Embodied Physical AI Robot
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Meet Uli Kaya:{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-amber-300 to-secondary">
                Talks Like a Product Expert. Moves Like a Striker.
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
              What happens when you combine <strong className="text-white">Uli SDK</strong>, <strong className="text-white">NVIDIA Isaac ROS</strong>, and an onboard <strong className="text-white">Gemma 4 LLM</strong> inside an agile omnidirectional robot? You get <strong className="text-accent">Uli Kaya</strong>—an interactive concierge, robotic soccer player, and physical autonomy testbed.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href="https://www.ulikaya.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-accent hover:bg-accent/90 text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-accent/25 transition-all hover:-translate-y-0.5"
            >
              Explore &amp; Play at ulikaya.com
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Main Two-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
          {/* Left Column: Uli Kaya Hardware Showcase Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 p-6 sm:p-8 shadow-2xl relative"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-slate-200">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                Dual-Jetson Reference Platform
              </span>
              <span className="text-xs font-mono text-secondary">2-Node Uli SDK Mesh</span>
            </div>

            <div className="relative py-4 flex justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-secondary/20 via-transparent to-accent/20 rounded-full blur-2xl pointer-events-none" />
              <img
                src="/uli-kaya.png"
                alt="Uli Kaya Autonomous Robot"
                className="relative z-10 max-h-80 w-auto object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.7)] hover:scale-103 transition-transform duration-500"
              />
            </div>

            {/* Hardware Feature Badges */}
            <div className="grid grid-cols-2 gap-2.5 mt-6 pt-6 border-t border-slate-800/90 text-xs">
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-2.5">
                <Cpu className="w-4 h-4 text-secondary shrink-0" />
                <div>
                  <div className="font-bold text-white">2x Jetson Orin Nano</div>
                  <div className="text-slate-400 text-[11px]">AI + Nav Computers</div>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-2.5">
                <MessageSquareText className="w-4 h-4 text-accent shrink-0" />
                <div>
                  <div className="font-bold text-white">Onboard Gemma 4</div>
                  <div className="text-slate-400 text-[11px]">Offline Product RAG</div>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-2.5">
                <Eye className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <div className="font-bold text-white">3D LiDAR + Depth</div>
                  <div className="text-slate-400 text-[11px]">Expressive Eye Servos</div>
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center gap-2.5">
                <Navigation className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <div className="font-bold text-white">360° Omni + Kicker</div>
                  <div className="text-slate-400 text-[11px]">3-Wheel Holonomic</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: 3 Benefit Cards */}
          <div className="lg:col-span-7 space-y-5">
            {kayaHighlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="rounded-2xl bg-slate-900/85 border border-slate-800 hover:border-slate-700 p-6 transition-all shadow-lg"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${item.bg} ${item.color} border ${item.border}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Interactive Playground Teaser Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900 border border-accent/40 p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">
              <Volume2 className="w-4 h-4" />
              Interactive Web Simulators Available at ulikaya.com
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Chat with the Gemma 4 Concierge &amp; Play in the Robo-Soccer Mini-Arena!
            </h3>
            <p className="text-slate-300 text-sm sm:text-base">
              Visit <strong className="text-white">ulikaya.com</strong> to test-drive Uli Kaya&apos;s interactive Gemma 4 product Q&amp;A simulator, click on the virtual soccer pitch to watch Uli Kaya chase and kick balls into the goal, and inspect the dual-Jetson hardware architecture diagram.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-4 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-accent" />
                Live Gemma 4 Concierge Simulator
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-secondary" />
                Interactive Robo-Soccer Pitch
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Dual-Orin Architecture Specs
              </span>
            </div>
          </div>

          <a
            href="https://www.ulikaya.com"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-accent hover:bg-accent/90 text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-accent/25 transition-all"
          >
            Launch ulikaya.com
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

