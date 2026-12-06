import React from 'react';
import { motion } from 'framer-motion';
import {
  Layers,
  ExternalLink,
  Gamepad2,
  BrainCircuit,
  ShieldCheck,
  CheckCircle2,
  Cpu,
} from 'lucide-react';
import {
  SdkTeaserControlArt,
  SdkTeaserIntelArt,
  SdkTeaserTrustArt,
} from './OvtVectorArt';

const sdkPillars = [
  {
    badge: '1-to-N Command & Handover',
    title: 'One Controller, Any Asset & Seamless Human ↔ AI Handover',
    description:
      'Stop juggling dedicated ground control stations for every vendor. A single operator station dynamically discovers and commands UAVs, UGVs, manipulators, and sensors—and transfers authority between manual teleop and onboard AI autonomy without dropping a frame.',
    highlights: [
      'Dynamic multi-asset switching from a single operator station',
      'Instant authority handover between human operator & AI agents',
      'Standardized control semantics across air, ground, and surface nodes',
    ],
    ArtComponent: SdkTeaserControlArt,
    icon: Gamepad2,
  },
  {
    badge: 'Agentic AI & Flutter A2UI',
    title: 'Cross-Domain Intelligence, Knowledge Graph & Dynamic UI',
    description:
      'Through unified discovery services, assets export semantically rich Markdown context covering identity, capabilities, telemetries, digital resources, and health status. This exported context builds a live Knowledge Graph for AI reasoning, execution, and state estimation—while embedded context metadata and native Dart-FFI bindings let AI agents dynamically drive Flutter A2UI operator widgets.',
    highlights: [
      'Knowledge Graph synthesized from exported Markdown context (identity, capabilities, telemetries & health)',
      'Cross-domain sharing of telemetry topics, audio/video streams, MCP servers & CoT events',
      'Native Dart-FFI Flutter A2UI renders live video, 3D point clouds & agent controls from context metadata',
    ],
    ArtComponent: SdkTeaserIntelArt,
    icon: BrainCircuit,
  },
  {
    badge: 'Zero-Trust & Safety-Critical',
    title: 'Zero-Config Mesh, Certificate-Based Security & Redundant E-Stop',
    description:
      'Power on a node and it joins the mesh automatically with zero static IP tables. Zero-trust security validates client certificates before access and segregates information into Classified, Controlled, and Unclassified tiers—granting access rights based on each client certificate—while a redundant Emergency Stop guarantees safe halting.',
    highlights: [
      'Certificate validation before access & zero-config peer-to-peer discovery',
      'Information segregated into Classified, Controlled & Unclassified tiers by client certificate',
      'Redundant out-of-band E-Stop & heartbeat watchdog fail-safes',
    ],
    ArtComponent: SdkTeaserTrustArt,
    icon: ShieldCheck,
  },
];

export default function UliSdkSpotlight() {
  return (
    <section id="uli-sdk" className="py-24 bg-white border-b border-gray-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/10 border border-secondary/30 text-secondary text-xs font-bold uppercase tracking-wider mb-4">
              <Layers className="w-3.5 h-3.5" />
              Product Spotlight 01 &bull; Software Infrastructure
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-primary tracking-tight leading-tight">
              Uli SDK: The Self-Configuring Backbone for{' '}
              <span className="text-secondary">Autonomous Fleets</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
              Building multi-robot systems shouldn&apos;t mean rewriting networking glue, custom UIs, and safety watchdogs from scratch. <strong className="text-primary">Uli SDK</strong> gives your engineering team a production-ready, DoD MOSA-aligned software fabric out of the box.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href="https://www.ulisdk.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-secondary hover:bg-secondary/90 text-white font-bold text-sm sm:text-base shadow-lg shadow-secondary/25 transition-all hover:-translate-y-0.5"
            >
              Explore Uli SDK at ulisdk.com
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 3 Visual Teaser Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-14">
          {sdkPillars.map((pillar, index) => {
            const Art = pillar.ArtComponent;
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="rounded-2xl bg-slate-50 border border-gray-200/90 hover:border-secondary/60 hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden group"
              >
                {/* Custom Animated Vector Art Header */}
                <div className="h-48 bg-slate-950 p-3 border-b border-slate-800 relative overflow-hidden">
                  <Art />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900/90 border border-secondary/40 text-secondary text-[11px] font-bold">
                    <Icon className="w-3.5 h-3.5" />
                    {pillar.badge}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-5">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-4 border-t border-gray-200/80 text-xs sm:text-sm text-gray-700">
                    {pillar.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Callout Banner to ulisdk.com */}
        <div className="rounded-2xl bg-gradient-to-r from-primary via-slate-900 to-primary text-white p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-secondary uppercase tracking-wider">
              <Cpu className="w-4 h-4" />
              <span>NVIDIA JetPack 7.2 (Orin / Thor) &amp; JetPack 6.2 (Orin) Ready</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold">
              Want to inspect the Uli SDK architecture diagrams and technical specifications?
            </h3>
            <p className="text-slate-300 text-sm sm:text-base">
              Visit the dedicated Uli SDK portal to interactively read the full engineering documentation—including the Introduction to Uli SDK, User&apos;s Guide &amp; Workflows, Security, Safety &amp; Reliability, Core Services &amp; Messages References, and Core Client Services &amp; Messages References.
            </p>
          </div>

          <a
            href="https://www.ulisdk.com"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-secondary hover:bg-secondary/90 text-white font-bold text-sm sm:text-base shadow-lg shadow-secondary/30 transition-all"
          >
            Dive Deeper at ulisdk.com
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

