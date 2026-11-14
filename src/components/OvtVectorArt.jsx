import React from 'react';

/**
 * Hero Card 1 Art: Uli SDK — Self-Configuring Software Backbone
 */
export const HeroUliSdkArt = () => (
  <svg viewBox="0 0 360 150" className="w-full h-36 select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ovt-sdk-hero" x1="0" y1="0" x2="360" y2="150" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00ADB5" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0.65" />
      </linearGradient>
    </defs>
    <rect width="360" height="150" rx="14" fill="url(#ovt-sdk-hero)" />
    <path d="M0 38H360M0 75H360M0 112H360M72 0V150M144 0V150M216 0V150M288 0V150" stroke="#ffffff" strokeOpacity="0.04" />

    {/* Connecting Mesh Lines */}
    <path d="M82 42 L180 75 L278 42" stroke="#00ADB5" strokeWidth="2" strokeDasharray="4 3" />
    <path d="M82 112 L180 75 L278 112" stroke="#F29462" strokeWidth="2" strokeDasharray="4 3" />

    <circle r="3.5" fill="#00ADB5">
      <animateMotion dur="2s" repeatCount="indefinite" path="M82 42 L180 75 L278 42" />
    </circle>
    <circle r="3.5" fill="#F29462">
      <animateMotion dur="2.2s" repeatCount="indefinite" path="M82 112 L180 75 L278 112" />
    </circle>

    {/* Top-Left: UAV / Air */}
    <g transform="translate(22, 20)">
      <rect width="84" height="36" rx="8" fill="#182029" stroke="#00ADB5" strokeWidth="1.5" />
      <text x="42" y="16" textAnchor="middle" fill="#00ADB5" fontSize="8" fontFamily="monospace" fontWeight="bold">UAV / DRONES</text>
      <text x="42" y="27" textAnchor="middle" fill="#cbd5e1" fontSize="6.5" fontFamily="monospace">AUTO-DISCOVERY</text>
    </g>

    {/* Top-Right: UGV & Arms */}
    <g transform="translate(254, 20)">
      <rect width="84" height="36" rx="8" fill="#182029" stroke="#00ADB5" strokeWidth="1.5" />
      <text x="42" y="16" textAnchor="middle" fill="#00ADB5" fontSize="8" fontFamily="monospace" fontWeight="bold">UGV &amp; ARMS</text>
      <text x="42" y="27" textAnchor="middle" fill="#cbd5e1" fontSize="6.5" fontFamily="monospace">ZERO IP CONFIG</text>
    </g>

    {/* Bottom-Left: 1 Universal Controller */}
    <g transform="translate(22, 94)">
      <rect width="84" height="36" rx="8" fill="#182029" stroke="#F29462" strokeWidth="1.5" />
      <text x="42" y="16" textAnchor="middle" fill="#F29462" fontSize="8" fontFamily="monospace" fontWeight="bold">1 CONTROLLER</text>
      <text x="42" y="27" textAnchor="middle" fill="#cbd5e1" fontSize="6.5" fontFamily="monospace">ANY ASSET</text>
    </g>

    {/* Bottom-Right: Agentic AI & A2UI */}
    <g transform="translate(254, 94)">
      <rect width="84" height="36" rx="8" fill="#182029" stroke="#F29462" strokeWidth="1.5" />
      <text x="42" y="16" textAnchor="middle" fill="#F29462" fontSize="8" fontFamily="monospace" fontWeight="bold">AGENTIC AI</text>
      <text x="42" y="27" textAnchor="middle" fill="#cbd5e1" fontSize="6.5" fontFamily="monospace">KNOWLEDGE GRAPH</text>
    </g>

    {/* Center Hub: Uli SDK */}
    <g transform="translate(124, 51)">
      <rect width="112" height="48" rx="12" fill="#0f172a" stroke="#00ADB5" strokeWidth="2.2" />
      <text x="56" y="22" textAnchor="middle" fill="#ffffff" fontSize="10" fontFamily="monospace" fontWeight="bold">ULI SDK</text>
      <text x="56" y="36" textAnchor="middle" fill="#00ADB5" fontSize="7.5" fontFamily="monospace">DYNAMIC BACKBONE</text>
    </g>
  </svg>
);

/**
 * Hero Card 2 Art: Uli Kaya — Conversational & Soccer-Playing Physical AI Robot
 */
export const HeroUliKayaArt = () => (
  <svg viewBox="0 0 360 150" className="w-full h-36 select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ovt-kaya-hero" x1="0" y1="0" x2="360" y2="150" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F29462" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#00ADB5" stopOpacity="0.18" />
      </linearGradient>
    </defs>
    <rect width="360" height="150" rx="14" fill="url(#ovt-kaya-hero)" />

    {/* Left: Uli Kaya Mechanical Eyes & Gemma 4 Voice */}
    <g transform="translate(22, 24)">
      <rect width="104" height="102" rx="16" fill="#182029" stroke="#00ADB5" strokeWidth="2" />
      <circle cx="35" cy="38" r="14" fill="#0f172a" stroke="#00ADB5" strokeWidth="2" />
      <circle cx="69" cy="38" r="14" fill="#0f172a" stroke="#00ADB5" strokeWidth="2" />
      <circle cx="37" cy="38" r="6" fill="#00ADB5">
        <animate attributeName="cx" values="34;39;34" dur="2.6s" repeatCount="indefinite" />
      </circle>
      <circle cx="71" cy="38" r="6" fill="#00ADB5">
        <animate attributeName="cx" values="68;73;68" dur="2.6s" repeatCount="indefinite" />
      </circle>
      <circle cx="39" cy="36" r="2" fill="#ffffff" />
      <circle cx="73" cy="36" r="2" fill="#ffffff" />

      <rect x="18" y="64" width="68" height="24" rx="8" fill="#0f172a" stroke="#F29462" strokeWidth="1.2" />
      <text x="52" y="79" textAnchor="middle" fill="#F29462" fontSize="8" fontFamily="monospace" fontWeight="bold">
        GEMMA 4 LLM
      </text>
    </g>

    {/* Right: Soccer Pursuit & Isaac ROS */}
    <g transform="translate(146, 22)">
      <rect width="192" height="48" rx="10" fill="#0f172a" stroke="#00ADB5" strokeWidth="1.6" />
      <text x="96" y="20" textAnchor="middle" fill="#ffffff" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
        CUSTOMER VOICE CONCIERGE
      </text>
      <text x="96" y="35" textAnchor="middle" fill="#00ADB5" fontSize="7.5" fontFamily="monospace">
        Trained on Your Product Catalog
      </text>
    </g>

    <g transform="translate(146, 80)">
      <rect width="192" height="48" rx="10" fill="#0f172a" stroke="#F29462" strokeWidth="1.6" />
      <circle cx="30" cy="24" r="11" fill="#ffffff" stroke="#182029" strokeWidth="1.8" />
      <polygon points="30,19 35,23 33,28 27,28 25,23" fill="#182029" />
      <text x="112" y="20" textAnchor="middle" fill="#F29462" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
        ROBO-SOCCER STRIKER
      </text>
      <text x="112" y="35" textAnchor="middle" fill="#cbd5e1" fontSize="7.5" fontFamily="monospace">
        360° Omni + NVIDIA Isaac ROS
      </text>
    </g>
  </svg>
);

/**
 * Uli SDK Teaser 1: Universal Command & Handover
 */
export const SdkTeaserControlArt = () => (
  <svg viewBox="0 0 320 140" className="w-full h-36 select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="140" rx="12" fill="#0f172a" />
    <path d="M72 48 C115 14, 205 14, 248 48" stroke="#00ADB5" strokeWidth="2.2" strokeDasharray="5 3" />
    <circle r="4.5" fill="#F29462">
      <animateMotion dur="2.2s" repeatCount="indefinite" path="M72 48 C115 14, 205 14, 248 48" />
    </circle>

    <g transform="translate(20, 44)">
      <rect width="84" height="42" rx="9" fill="#182029" stroke="#00ADB5" strokeWidth="1.6" />
      <text x="42" y="19" textAnchor="middle" fill="#ffffff" fontSize="8" fontFamily="monospace" fontWeight="bold">1 CONTROLLER</text>
      <text x="42" y="31" textAnchor="middle" fill="#00ADB5" fontSize="7" fontFamily="monospace">HUMAN OPERATOR</text>
    </g>

    <g transform="translate(216, 44)">
      <rect width="84" height="42" rx="9" fill="#182029" stroke="#F29462" strokeWidth="1.6" />
      <text x="42" y="19" textAnchor="middle" fill="#ffffff" fontSize="8" fontFamily="monospace" fontWeight="bold">AI AGENT</text>
      <text x="42" y="31" textAnchor="middle" fill="#F29462" fontSize="7" fontFamily="monospace">AUTO HANDOVER</text>
    </g>

    <g transform="translate(86, 98)">
      <rect width="148" height="30" rx="8" fill="#182029" stroke="#10b981" strokeWidth="1.5" />
      <text x="74" y="19" textAnchor="middle" fill="#10b981" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
        ANY DRONE • UGV • ROBOT ARM
      </text>
    </g>
  </svg>
);

/**
 * Uli SDK Teaser 2: Exported Markdown Context -> Knowledge Graph -> Flutter A2UI & Cross-Domain Intelligence
 */
export const SdkTeaserIntelArt = () => (
  <svg viewBox="0 0 320 140" className="w-full h-36 select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="140" rx="12" fill="#0f172a" />

    {/* Connecting Flows */}
    <line x1="94" y1="65" x2="124" y2="65" stroke="#00ADB5" strokeWidth="1.8" strokeDasharray="3 2" />
    <line x1="196" y1="65" x2="226" y2="65" stroke="#F29462" strokeWidth="1.8" strokeDasharray="3 2" />
    <line x1="160" y1="92" x2="160" y2="104" stroke="#10b981" strokeWidth="1.8" />

    {/* Animated Context -> Knowledge Graph -> A2UI Pulses */}
    <circle r="2.8" fill="#00ADB5">
      <animateMotion dur="2s" repeatCount="indefinite" path="M94 65 L128 65" />
    </circle>
    <circle r="2.8" fill="#F29462">
      <animateMotion dur="2s" repeatCount="indefinite" path="M192 65 L226 65" />
    </circle>

    {/* Left: Exported Markdown Context */}
    <g transform="translate(12, 38)">
      <rect width="82" height="54" rx="8" fill="#182029" stroke="#00ADB5" strokeWidth="1.5" />
      <text x="41" y="17" textAnchor="middle" fill="#00ADB5" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
        EXPORTED .MD
      </text>
      <text x="41" y="30" textAnchor="middle" fill="#ffffff" fontSize="6.5" fontFamily="monospace">
        Identity • Skills
      </text>
      <text x="41" y="42" textAnchor="middle" fill="#94a3b8" fontSize="6" fontFamily="monospace">
        Telemetry • Health
      </text>
    </g>

    {/* Center: Live Knowledge Graph Hub */}
    <g>
      <circle cx="160" cy="65" r="32" stroke="#00ADB5" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="3 3" />
      {/* Graph Constellation Lines & Nodes */}
      <line x1="142" y1="48" x2="178" y2="48" stroke="#00ADB5" strokeOpacity="0.45" strokeWidth="1" />
      <line x1="142" y1="48" x2="144" y2="82" stroke="#00ADB5" strokeOpacity="0.45" strokeWidth="1" />
      <line x1="178" y1="48" x2="176" y2="82" stroke="#F29462" strokeOpacity="0.45" strokeWidth="1" />
      <circle cx="142" cy="48" r="2.5" fill="#00ADB5" />
      <circle cx="178" cy="48" r="2.5" fill="#F29462" />
      <circle cx="144" cy="82" r="2.5" fill="#10b981" />
      <circle cx="176" cy="82" r="2.5" fill="#00ADB5" />

      <circle cx="160" cy="65" r="24" fill="#182029" stroke="#F29462" strokeWidth="1.6" />
      <text x="160" y="62" textAnchor="middle" fill="#ffffff" fontSize="7" fontFamily="monospace" fontWeight="bold">
        KNOWLEDGE
      </text>
      <text x="160" y="72" textAnchor="middle" fill="#F29462" fontSize="6.5" fontFamily="monospace" fontWeight="bold">
        GRAPH (AI)
      </text>
    </g>

    {/* Right: Native Dart-FFI Flutter A2UI */}
    <g transform="translate(226, 38)">
      <rect width="82" height="54" rx="8" fill="#182029" stroke="#F29462" strokeWidth="1.5" />
      <text x="41" y="17" textAnchor="middle" fill="#F29462" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
        FLUTTER A2UI
      </text>
      <text x="41" y="30" textAnchor="middle" fill="#ffffff" fontSize="6.5" fontFamily="monospace">
        Dart-FFI Widgets
      </text>
      <text x="41" y="42" textAnchor="middle" fill="#94a3b8" fontSize="6" fontFamily="monospace">
        3D • Video • UI
      </text>
    </g>

    {/* Bottom: Cross-Domain Intelligence Bus */}
    <g transform="translate(44, 104)">
      <rect width="232" height="26" rx="7" fill="#182029" stroke="#10b981" strokeWidth="1.5" />
      <text x="116" y="16.5" textAnchor="middle" fill="#10b981" fontSize="7" fontFamily="monospace" fontWeight="bold">
        CROSS-DOMAIN: TOPICS • STREAMS • MCP • CoT
      </text>
    </g>
  </svg>
);

/**
 * Uli SDK Teaser 3: Zero-Config Mesh, Zero-Trust Security & Safety
 */
export const SdkTeaserTrustArt = () => (
  <svg viewBox="0 0 320 140" className="w-full h-36 select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="140" rx="12" fill="#0f172a" />

    <path d="M84 52 C120 34, 200 34, 236 52" stroke="#00ADB5" strokeWidth="2" />
    <path d="M84 88 C120 106, 200 106, 236 88" stroke="#F29462" strokeWidth="2" strokeDasharray="4 3" />

    <g transform="translate(18, 42)">
      <rect width="78" height="56" rx="8" fill="#182029" stroke="#00ADB5" strokeWidth="1.5" />
      <text x="39" y="19" textAnchor="middle" fill="#00ADB5" fontSize="7.5" fontFamily="monospace" fontWeight="bold">ZERO-TRUST</text>
      <text x="39" y="32" textAnchor="middle" fill="#ffffff" fontSize="7" fontFamily="monospace">CERT AUTH</text>
      <text x="39" y="44" textAnchor="middle" fill="#94a3b8" fontSize="6.5" fontFamily="monospace">3 DATA TIERS</text>
    </g>

    <g transform="translate(132, 40)">
      <path d="M28 4 L52 14 V32 C52 46 41 56 28 60 C15 56 4 46 4 32 V14 L28 4Z" fill="#182029" stroke="#00ADB5" strokeWidth="2" />
      <path d="M21 31 L26 36 L36 25" stroke="#F29462" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>

    <g transform="translate(224, 42)">
      <rect width="78" height="56" rx="8" fill="#182029" stroke="#F29462" strokeWidth="1.5" />
      <text x="39" y="19" textAnchor="middle" fill="#F29462" fontSize="7.5" fontFamily="monospace" fontWeight="bold">REDUNDANT</text>
      <text x="39" y="32" textAnchor="middle" fill="#ffffff" fontSize="7" fontFamily="monospace">FLEET E-STOP</text>
      <text x="39" y="44" textAnchor="middle" fill="#10b981" fontSize="6.5" fontFamily="monospace">2-TIER STATE</text>
    </g>
  </svg>
);

/**
 * Ecosystem Synergy Diagram: How Uli SDK Powers Uli Kaya & Customer Multi-Domain Fleets
 */
export const EcosystemSynergyArt = () => (
  <svg viewBox="0 0 860 280" className="w-full h-auto select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="eco-bg" x1="0" y1="0" x2="860" y2="280" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0f172a" />
        <stop offset="50%" stopColor="#182029" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
      <linearGradient id="eco-bar" x1="0" y1="0" x2="860" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00ADB5" />
        <stop offset="50%" stopColor="#F29462" />
        <stop offset="100%" stopColor="#00ADB5" />
      </linearGradient>
    </defs>

    <rect width="860" height="280" rx="20" fill="url(#eco-bg)" />
    <path d="M0 70H860M0 140H860M0 210H860M172 0V280M344 0V280M516 0V280M688 0V280" stroke="#ffffff" strokeOpacity="0.04" />

    {/* Center Horizontal Backbone: ULI SDK */}
    <rect x="40" y="114" width="780" height="52" rx="14" fill="#0f172a" stroke="url(#eco-bar)" strokeWidth="2.5" />
    <text x="430" y="137" textAnchor="middle" fill="#ffffff" fontSize="13" fontFamily="monospace" fontWeight="bold">
      ULI SDK — SELF-CONFIGURING INFRASTRUCTURE, DISCOVERY, SECURITY &amp; SAFETY
    </text>
    <text x="430" y="154" textAnchor="middle" fill="#00ADB5" fontSize="10" fontFamily="monospace">
      Cap&apos;n Proto Zero-Copy Transport • Live AI Knowledge Graph • CoT Events • Native Flutter A2UI
    </text>

    {/* Animated Backbone Pulses */}
    <circle r="4.5" fill="#F29462">
      <animateMotion dur="3.2s" repeatCount="indefinite" path="M60 140 L800 140" />
    </circle>
    <circle r="4.5" fill="#00ADB5">
      <animateMotion dur="3.2s" repeatCount="indefinite" path="M800 140 L60 140" />
    </circle>

    {/* Top Row: Operator Controllers, AI Agents & Viewers */}
    <line x1="160" y1="78" x2="160" y2="114" stroke="#00ADB5" strokeWidth="2" />
    <line x1="430" y1="78" x2="430" y2="114" stroke="#F29462" strokeWidth="2" />
    <line x1="700" y1="78" x2="700" y2="114" stroke="#00ADB5" strokeWidth="2" />

    <g transform="translate(50, 22)">
      <rect width="220" height="56" rx="12" fill="#182029" stroke="#00ADB5" strokeWidth="1.8" />
      <text x="110" y="25" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="monospace" fontWeight="bold">
        UNIVERSAL OPERATOR C2
      </text>
      <text x="110" y="42" textAnchor="middle" fill="#00ADB5" fontSize="9.5" fontFamily="monospace">
        Exclusive Control &amp; Handover
      </text>
    </g>

    <g transform="translate(320, 22)">
      <rect width="220" height="56" rx="12" fill="#182029" stroke="#F29462" strokeWidth="1.8" />
      <text x="110" y="25" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="monospace" fontWeight="bold">
        AGENTIC AI &amp; LLMs
      </text>
      <text x="110" y="42" textAnchor="middle" fill="#F29462" fontSize="9.5" fontFamily="monospace">
        Gemma 4 • MCP • Tool Calling
      </text>
    </g>

    <g transform="translate(590, 22)">
      <rect width="220" height="56" rx="12" fill="#182029" stroke="#00ADB5" strokeWidth="1.8" />
      <text x="110" y="25" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="monospace" fontWeight="bold">
        FLUTTER A2UI &amp; LOGGERS
      </text>
      <text x="110" y="42" textAnchor="middle" fill="#00ADB5" fontSize="9.5" fontFamily="monospace">
        Zero-RViz Live Telemetry
      </text>
    </g>

    {/* Bottom Row: Uli Kaya Reference Platform + Customer Multi-Domain Fleets */}
    <line x1="235" y1="166" x2="235" y2="202" stroke="#F29462" strokeWidth="2.5" />
    <line x1="625" y1="166" x2="625" y2="202" stroke="#00ADB5" strokeWidth="2.5" />

    <g transform="translate(50, 202)">
      <rect width="370" height="58" rx="12" fill="#182029" stroke="#F29462" strokeWidth="2" />
      <text x="185" y="24" textAnchor="middle" fill="#F29462" fontSize="11.5" fontFamily="monospace" fontWeight="bold">
        ULI KAYA — EMBODIED AI REFERENCE ROBOT
      </text>
      <text x="185" y="43" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">
        Dual Jetson Orin Nano • Gemma 4 • Isaac ROS • Omni Soccer
      </text>
    </g>

    <g transform="translate(440, 202)">
      <rect width="370" height="58" rx="12" fill="#182029" stroke="#00ADB5" strokeWidth="2" />
      <text x="185" y="24" textAnchor="middle" fill="#00ADB5" fontSize="11.5" fontFamily="monospace" fontWeight="bold">
        YOUR MULTI-DOMAIN CUSTOMER FLEETS
      </text>
      <text x="185" y="43" textAnchor="middle" fill="#cbd5e1" fontSize="9.5" fontFamily="monospace">
        Drones (UAV) • Ground Vehicles (UGV) • Robot Arms • Sensors
      </text>
    </g>
  </svg>
);

