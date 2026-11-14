# Open Vision Technology, LLC (`ovt-landing`)

Official corporate and product presenter website for **Open Vision Technology, LLC**, built with **React 19**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

`ovt-landing` serves as the unified product showcase introducing Open Vision Technology's two flagship Physical AI products and guiding visitors to explore each product portal in depth:

1. **Uli SDK (`https://www.ulisdk.com`)** — Universal Robotics & Agentic AI Software Backbone
2. **Uli Kaya (`https://www.ulikaya.com`)** — Embodied Gemma 4 Product Concierge & Autonomous Robotic Soccer Platform

---

## 🌟 Page Structure & Highlights

- **Dual-Product Presenter Hero (`src/components/Hero.jsx`)**
  - Introduces Open Vision Technology's mission (*"Where Physical Robotics Meets Agentic AI"*) and presents interactive visual teaser cards for both **Uli SDK** and **Uli Kaya** side by side with custom animated SVG vector art.
  - Includes built-in modal readers and PDF downloads for the **OVT Technical Whitepaper** (`public/technical_whitepaper.md` / `.pdf`) and **Corporate Capability Statement** (`public/capability_statement.md` / `.pdf`).
  - Bottom trust strip highlighting **SBA Certified WOSB / EDWOSB**, **ROS 2 & NVIDIA Isaac ROS**, and **DoD MOSA Compliant** architecture.

- **Product Spotlight 01 — Uli SDK (`src/components/UliSdkSpotlight.jsx`)**
  - Highlights the 3 core engineering pillars with custom SVG illustrations (`src/components/OvtVectorArt.jsx`):
    1. *One Controller, Any Asset & Seamless Human ↔ AI Handover*
    2. *Cross-Domain Intelligence, Knowledge Graph & Dynamic UI* — Knowledge Graph synthesized from exported Markdown context (`identity`, `capabilities`, `telemetries`, `digital resources`, and `health status`), cross-domain sharing (`topics`, `streams`, `MCP`, `CoT`), and native Dart-FFI Flutter A2UI widgets.
    3. *Zero-Config Mesh, Certificate-Based Security & Redundant E-Stop* — Certificate validation before access, segregation of information into `Classified`, `Controlled`, and `Unclassified` tiers based on client certificates, and redundant multi-path E-Stop safety.
  - Highlights **NVIDIA JetPack 7.2 (Orin / DGX) & JetPack 6.2 (Orin)** readiness and previews the full engineering documentation suite available on `https://www.ulisdk.com` (*Introduction to Uli SDK*, *User's Guide & Workflows*, *Security, Safety & Reliability*, *Core Services & Messages References*, and *Core Client Services & Messages References*).

- **Product Spotlight 02 — Uli Kaya (`src/components/UliKayaSpotlight.jsx`)**
  - Showcases the dual NVIDIA Jetson Orin Nano holonomic robot (`public/uli-kaya.png`) across 3 high-impact real-world benefits:
    1. *Onboard Gemma 4 Customer Concierge & Brand Ambassador* (100% offline product RAG, 360° acoustic localization, expressive mechanical eyes)
    2. *Autonomous Robotic Soccer & Dynamic 60 FPS Target Tracking* (3-wheel holonomic drive + front kicker)
    3. *Living Reference Showcase for Uli SDK + NVIDIA Isaac ROS* (2-node Uli SDK subsystem)
  - Direct portal CTAs to `https://www.ulikaya.com` (including its interactive Gemma 4 & Robo-Soccer web playground).

- **Unified Ecosystem Architecture (`src/components/EcosystemSection.jsx`)**
  - Wide custom SVG diagram (`EcosystemSynergyArt` in `src/components/OvtVectorArt.jsx`) illustrating how the Uli SDK mesh connects Operator C2, Agentic AI/LLMs, and Flutter A2UI to both **Uli Kaya** and customer multi-domain fleets (UAVs, UGVs, manipulators, and sensors).
  - Side-by-side product chooser cards explaining how **Uli SDK** replaces legacy defense protocols (`JAUS` and `AS4`) and connects `ROS 2 / Isaac ROS` nodes, peer-to-peer telemetry, and LLM agents into a single zero-trust mesh, while **Uli Kaya** delivers an embodied AI robot ready to engage and perform.

- **Defense & Federal Credentials (`src/FederalSection.jsx`)**
  - Highlights U.S. DoD Programs of Record (PoR) engineering heritage, **DoD MOSA Compliance**, **Zero-Trust Tactical Edge** (certificate validation before access and `Classified` / `Controlled` / `Unclassified` segregation by client certificate), **Low-SWaP Edge Optimization** (`NVIDIA Jetson Orin & DGX`), and **Streamlined Federal Contracting** (**SBA Certified WOSB & EDWOSB**, CAGE Code `18NH2`, UEI `U6GJVDKFSYG1`, NAICS `541511, 541715, 334511`).

- **Partner & Contact Form (`src/ContactSection.jsx`)**
  - Pairs direct portal links (`ulisdk.com` and `ulikaya.com`) with an integrated contact inquiry form for Federal/Defense entities, Commercial partners, and Research institutions.

---

## 🛠️ Getting Started

### Prerequisites
- **Node.js**: v20+ or v22+ (e.g., NVM `v22.21.0`)
- **npm**: v10+

### Install Dependencies
```bash
cd /home/ovt/develop/node_dev/ovt-landing
npm install
```

### Run Development Server
```bash
npm run dev
```

### Lint & Build for Production
```bash
npm run lint
npm run build
npm run preview
```

---

## 📁 Key Project Files

- `src/App.jsx` — Main page layout assembling all sections
- `src/components/Navbar.jsx` — Sticky navigation bar with direct product portals (`ulisdk.com` & `ulikaya.com`)
- `src/components/Hero.jsx` — Corporate headline, dual flagship product cards, and Whitepaper / Capability Statement reader modal
- `src/components/OvtVectorArt.jsx` — 6 custom animated SVG illustrations (`HeroUliSdkArt`, `HeroUliKayaArt`, `SdkTeaserControlArt`, `SdkTeaserIntelArt`, `SdkTeaserTrustArt`, `EcosystemSynergyArt`)
- `src/components/UliSdkSpotlight.jsx` — Uli SDK product showcase section
- `src/components/UliKayaSpotlight.jsx` — Uli Kaya product showcase section
- `src/components/EcosystemSection.jsx` — Uli SDK + Uli Kaya synergy diagram and product selector
- `src/FederalSection.jsx` — DoD heritage, SBA WOSB/EDWOSB credentials, and procurement data
- `src/ContactSection.jsx` — Partner inquiry form and direct product portal links
- `src/components/Footer.jsx` — Clean corporate footer with CAGE, UEI, and SBA certifications
