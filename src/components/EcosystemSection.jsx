import React from 'react';
import { motion } from 'framer-motion';
import { Network, Layers, Bot, ExternalLink, ArrowRight } from 'lucide-react';
import { EcosystemSynergyArt } from './OvtVectorArt';

export default function EcosystemSection() {
  return (
    <section
      id="ecosystem"
      className="py-24 bg-bg-light border-b border-gray-200 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-4">
            <Network className="w-3.5 h-3.5 text-secondary" />
            Unified Physical AI Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
            Better Together: How <span className="text-secondary">Uli SDK</span> &amp;{' '}
            <span className="text-accent">Uli Kaya</span> Power Physical AI
          </h2>
          <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
            <strong className="text-primary">Uli SDK</strong> provides the universal self-configuring software fabric, while <strong className="text-primary">Uli Kaya</strong> proves those capabilities in physical hardware—and scales the exact same architecture to your custom UAVs, UGVs, manipulators, and tactical sensors.
          </p>
        </div>

        {/* Wide Custom SVG Synergy Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-2xl bg-slate-950 border border-slate-800 p-4 sm:p-6 shadow-2xl mb-12"
        >
          <EcosystemSynergyArt />
        </motion.div>

        {/* Side-by-Side Comparison / Chooser Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Choose Uli SDK */}
          <div className="rounded-2xl bg-white p-7 border border-gray-200 shadow-sm hover:border-secondary/60 transition-all flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary mb-2">
                <Layers className="w-4 h-4" />
                For Robotics &amp; C2 Engineering Teams
              </div>
              <h3 className="text-2xl font-bold text-primary mb-3">
                Building or Integrating Multi-Domain Autonomous Systems?
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
                Adopt <strong>Uli SDK</strong> to eliminate brittle point-to-point integrations and replace legacy defense protocols (JAUS and AS4). Connect ROS 2 / Isaac ROS nodes, peer-to-peer telemetry, and LLM agents into a single zero-trust mesh in days instead of months.
              </p>
            </div>
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-500">
                Includes Full Engineering Specifications
              </span>
              <a
                href="https://www.ulisdk.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-secondary hover:text-secondary/80 transition-colors"
              >
                Explore ulisdk.com
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Choose Uli Kaya */}
          <div className="rounded-2xl bg-white p-7 border border-gray-200 shadow-sm hover:border-accent/60 transition-all flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent mb-2">
                <Bot className="w-4 h-4" />
                For Customer Engagement, R&amp;D &amp; STEM Showcases
              </div>
              <h3 className="text-2xl font-bold text-primary mb-3">
                Want an Embodied AI Robot Ready to Engage &amp; Perform?
              </h3>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-6">
                Deploy <strong>Uli Kaya</strong> as an interactive Gemma 4 product specialist at trade shows and innovation centers, a dynamic robotic soccer competitor, or an out-of-the-box dual-Jetson Orin Nano testbed pre-integrated with Uli SDK and NVIDIA Isaac ROS.
              </p>
            </div>
            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-500">
                Includes Interactive Web Playground
              </span>
              <a
                href="https://www.ulikaya.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:text-accent/80 transition-colors"
              >
                Explore ulikaya.com
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

