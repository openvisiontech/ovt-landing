### **Capability Statement: Open Vision Technology, LLC.**

**CAGE:** 18NH2 | **UEI:** U6GJVDKFSYG1 | **SBA Certifications:** EDWOSB, WOSB | **Point of Contact:** Denise Lin | **Email:** denise@openvisiontech.com | **Website:** openvisiontech.com | **Address:** 8 Thompson Pond Road, Stoneham, MA 02180

---

#### **Company Overview — Accelerating Autonomous & Physical AI Missions**

**Open Vision Technology, LLC (OVT)** delivers production-ready software infrastructure and embodied Physical AI platforms that turn isolated drones, ground vehicles, manipulators, tactical sensors, operator stations, and AI agents into unified, collaborative teams.

Our flagship software product, **Uli (Unified Link Interface) SDK**, builds upon battle-tested **SAE AS4-C** and **U.S. Army Interoperability Profiles (IOP)** architectural principles—modernized for the Physical AI era—to eliminate the need for defense and commercial engineering teams to build complex, non-differentiating middleware plumbing from scratch. By providing a self-configuring, **DoD MOSA-compliant** software backbone with radio-adaptive payload transport, unified discovery, Behavior Tree mission control, certificate-based Zero-Trust access governance, redundant safety, and an AI Knowledge Layer, **Uli SDK** enables customers to **shorten development lifecycles, reduce integration and field risk, eliminate vendor lock-in, and deploy human-machine teaming at the tactical edge**.

---

#### **Core Customer Benefits & Technical Competencies**

* **Plug-and-Play Fleet Expansion with Zero Network Reconfiguration:**
  * **Customer Benefit:** Deploy new unmanned vehicles, payloads, operator units, or AI compute nodes into active missions at runtime without manual IP tables or network re-engineering.
  * **Uli SDK Technology:** Organizes assets into a 3-tier hierarchy (**Subsystem → Node → Component**) with DHCP-like dynamic ID allocation (`Id Allocator` & `Subsystem Manager`), self-learning message routing (`Node Manager`), logical network partitions, and high-performance **Cap'n Proto** serialization over local sockets, UDP unicast, and UDP multicast.

* **Reliable Rich-Media & AI Tensor Delivery Across Tactical Radios:**
  * **Customer Benefit:** Transmit heavy visual, spatial, and machine-learning payloads reliably across both fast internal vehicle networks and bandwidth-constrained tactical mesh or satcom radios without custom packetization code.
  * **Uli SDK Technology:** **Radio-Adaptive Large-Payload Transport** automatically fragments and reassembles multi-buffer binary payloads—including **images**, **video/audio clips**, **3D/AI models**, and **multi-dimensional tensors**—into MTU-safe (`1400`-byte) UDP packages (`PackageAssembler`), with reassembly windows tuned independently for intra-subsystem and inter-subsystem links across `LAN`, `BR_MESH`, `MR_MESH`, and `LR_MESH` profiles.

* **One Controller for Any Asset & Seamless Human ↔ AI Handover:**
  * **Customer Benefit:** Operate heterogeneous multi-vendor fleets from a single universal operator station and transfer mission authority smoothly between human operators and onboard/remote AI agents without command conflicts.
  * **Uli SDK Technology:** Enforces certificate-authenticated **Exclusive Control** (`Operator`, `Maintainer`, `Administrator`) over subsystems and commandable **Agents**, with authority-based preemption (levels 1–255) and standardized parameter/configuration schemas.

* **Runtime Mission Control Over Behavior Trees & Autonomous Task Planners:**
  * **Customer Benefit:** Execute, pause, resume, or abort complex autonomous ground navigation, aerial flight, and robotic manipulation tasks in real time without building custom autonomy bridges.
  * **Uli SDK Technology:** Interfaces Uli SDK **Agents** directly with **Behavior Tree** and task-planning frameworks—including **Nav2**, **Aerostack2**, and **MoveIt Pro / MoveIt 2**—with built-in **`Pause`**, **`Resume`**, and **`Cancel`** commands for runtime mission control.

* **Turnkey AI Agent Grounding via a Live Knowledge Graph:**
  * **Customer Benefit:** Empower LLM and Agentic AI frameworks to autonomously reason across the fleet, select capable and healthy assets, generate valid mission commands, and maintain accurate situational state estimation without brittle custom glue code.
  * **Uli SDK Technology:** Unified discovery services automatically export semantically rich **Markdown context** covering asset identity, functional capabilities, telemetries, digital resources, and health status—synthesizing a live **Knowledge Graph-driven Context Layer** alongside shared **MCP (Model Context Protocol)** servers.

* **Shared Multi-Domain Situational Awareness (Telemetry, Digital Resources & CoT Events):**
  * **Customer Benefit:** Give operators, data loggers, and multimodal AI agents simultaneous, real-time visibility across air, ground, and industrial domains while protecting sensitive mission data.
  * **Uli SDK Technology:** Combines non-exclusive publish-subscribe **Data Topics** (`Data Topic Discovery`), shared **Digital Resources** (live audio/video streams, web endpoints, and MCP servers via `Resource Discovery`), and **Cursor-on-Target (CoT)** event broadcasting (**When**, **Where**, **What** with embedded **images**, **video/audio clips**, **3D/AI models**, and **multi-dimensional tensors** via `Event Broadcaster`).

* **Dynamic Operator Interfaces & Turnkey ROS 2 / AI Ecosystem Integration:**
  * **Customer Benefit:** Automatically present operators with tailored visualizations and controls for any newly discovered robot or payload while integrating effortlessly with existing robotics and simulation stacks.
  * **Uli SDK Technology:** Auto-generates **Python** and native **Dart-FFI** bindings for out-of-the-box integration with **ROS 2**, **NVIDIA Isaac ROS**, **AI Agents**, **Simulations**, and **Flutter A2UI**—using embedded context metadata to dynamically render live video, 3D point clouds, occupancy grids, and agent controls.

* **Vendor-Neutral MOSA Modularity, Zero-Trust Security & Redundant Safety:**
  * **Customer Benefit:** Eliminate vendor lock-in with swappable capabilities grounded in proven defense unmanned standards while protecting high-value physical assets and sensitive intelligence in contested environments with no single point of failure.
  * **Uli SDK Technology:** Carries forward proven **SAE AS4-C** and **U.S. Army IOP** architectural discipline in full alignment with the **DoD Modular Open Systems Approach (MOSA)** via formal state-machine services (`Service Register` & `Status Reporter`). Enforces **certificate validation before access**—segregating shared data into **`Classified`**, **`Controlled`**, and **`Unclassified`** tiers based on client certificates—paired with redundant multi-path **Emergency Stop (E-Stop)** propagation (`Safety Client`, `Safety`, `Subsystem State Client`) and **Two-Tiered Lifecycle Reliability**.

---

#### **Key Differentiators**

* **40%+ Faster Multi-Domain Integration:** Automated code generation (C++, Python, and Dart-FFI bindings), mandatory self-describing services (`Service Register` and `Status Reporter`), and cross-platform **Bazel** builds drastically reduce onboarding time for new sensors, payloads, and robotic platforms.
* **SAE AS4-C & U.S. Army IOP Heritage, Modernized for DoD MOSA:** Evolves the proven multi-vendor C2 governance, `Subsystem → Node → Component` hierarchy, and formal state-machine rigor of **SAE AS4-C** and **U.S. Army IOP** for modern **Cap'n Proto**, **ROS 2**, and **Agentic AI**—eliminating legacy protocol bloat and preventing vendor lock-in.
* **Out-of-the-Box ROS 2, Autonomy Planners & Edge AI Interoperability:** Seamlessly bridges **ROS / ROS 2**, **NVIDIA Isaac ROS**, **Nav2**, **Aerostack2**, **MoveIt Pro / MoveIt 2**, **Physical AI**, **Simulations**, and **ReAct / MCP Agents** across **NVIDIA JetPack 7.2** (Jetson Orin Nano/NX, Thor), **JetPack 6.2** (Jetson Orin Nano/NX, AGX), and `x86_64` Linux hosts.
* **Streamlined Federal Procurement:** As an SBA-certified **EDWOSB** and **WOSB**, Open Vision Technology offers federal agencies and defense primes agile set-aside and sole-source contracting pathways.

---

#### **Past Performance & Reference Platforms**

* **Uli SDK Production Middleware & Engineering Suite (`ulisdk.com`):**
  * Architected and deployed the complete Uli SDK software ecosystem—spanning 26 core subsystem/node/component services and 18 client services—enabling zero-config runtime discovery, certificate-based Zero-Trust data/control governance, live Knowledge Graph synthesis, and native Flutter A2UI visualization.
* **Uli Kaya Autonomous Reference Platform (`ulikaya.com`):**
  * Designed, built, and deployed **Uli Kaya**, a dual **NVIDIA Jetson Orin Nano** 3-wheel omnidirectional robot architected as a 2-node Uli SDK subsystem (AI/Vision Computer + Real-Time Navigation & Control Computer).
  * Demonstrates hardware-accelerated **NVIDIA Isaac ROS** visual perception, 60 FPS dynamic target tracking and robotic soccer actuation, an offline **Gemma 4 LLM** voice concierge, and zero-RViz real-time telemetry streaming over Uli SDK.
* **DoD Programs of Record (PoR) C2 & Interoperability Experience:**
  * Served as a specialized software subcontractor to major defense primes on multiple U.S. Department of Defense **Programs of Record (PoR)**, delivering mission-critical Command and Control (C2) and unmanned systems software across **SAE AS4 / AS4-C (JAUS)**, **U.S. Army IOP**, **SAE J1939**, **OMG DDS**, and **ROS / ROS 2** environments.

---

#### **Corporate Data**

* **Socio-Economic Status:** SBA Certified Economically Disadvantaged Woman-Owned Small Business (**EDWOSB**) & Woman-Owned Small Business (**WOSB**)
* **CAGE Code:** `18NH2` | **UEI:** `U6GJVDKFSYG1`
* **Flagship Products:** **Uli SDK** ([www.ulisdk.com](https://www.ulisdk.com)) | **Uli Kaya** ([www.ulikaya.com](https://www.ulikaya.com))
* **Primary NAICS Codes:**
  * **541511:** Custom Computer Programming Services *(Primary)*
  * **541715:** Research and Development in the Physical, Engineering, and Life Sciences
  * **334511:** Search, Detection, Navigation, Guidance, Aeronautical, and Nautical System/Instrument Manufacturing
* **PSC Codes:**
  * **DA01:** IT and Telecom — Business Application/Application Development Support
  * **AC13:** R&D — Defense System: Electronics/Communication Equipment (Advanced Development)
