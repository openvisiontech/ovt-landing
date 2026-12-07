# **Technical Whitepaper: Uli (Unified Link Interface) SDK**

## **Answering the Common Controller Challenge: A MOSA-Compliant Architecture Grounded in SAE AS4-C & U.S. Army IOP—Extended for Agentic AI**

**Published by:** Open Vision Technology, LLC  
**Website:** [openvisiontech.com](https://www.openvisiontech.com) | **Uli SDK Portal:** [ulisdk.com](https://www.ulisdk.com) | **Demo Showcase:** [ulikaya.com](https://www.ulikaya.com)

---

### **Executive Overview**

Modern defense and commercial unmanned operations face a critical **Common Controller** challenge: heterogeneous physical assets—**drones, autonomous ground vehicles (UGVs), robot arms, industrial process tools, and tactical sensors**—often require separate, vendor-locked operator stations and cannot natively collaborate with **AI agents**. Meanwhile, engineering teams routinely spend months building non-differentiating middleware plumbing for networking, packet fragmentation, custom UIs, and safety interlocks.

**Uli (Unified Link Interface) SDK** is purpose-built to answer the **U.S. Army and multi-domain Common Controller requirement**—grounded on the battle-tested architectural principles of **SAE AS4-C** and **U.S. Army Interoperability Profiles (IOP)**, and **extended from the ground up to be Agentic AI ready**. Whereas legacy Common Controller standards focused solely on human teleoperation and carried heavy XML/protocol complexity, Uli SDK modernizes that proven unmanned C2 discipline into a high-performance software fabric where **a single universal operator unit—or an autonomous AI agent—can dynamically discover, configure, and command any authorized asset**.

By providing turnkey libraries for **self-configuring infrastructure, radio-adaptive large-payload transport, unified runtime discovery, a dynamically built AI Knowledge Layer, Behavior Tree mission control, certificate-based Zero-Trust access governance, redundant multi-path safety, two-tiered lifecycle reliability, and native Flutter A2UI visualization**, Uli SDK delivers five transformative user benefits:

1. **Answers the Common Controller Mandate (Human & AI):** A single universal operator unit dynamically renders controls via **Flutter A2UI** and commands any authorized drone, UGV, or manipulator—with `Nav2`, `Aerostack2`, and `MoveIt 2` Behavior Tree mission control (`Pause`, `Resume`, `Cancel`) and seamless **Human ↔ AI handover**.
2. **Extends SAE AS4-C & Army IOP with a Dynamically Built AI Knowledge Layer:** Assets automatically export semantically rich Markdown context at runtime to dynamically build a live **Knowledge Layer (Knowledge Graph)**, enabling LLM and ReAct/MCP agents to step directly into the Common Controller loop for fleet reasoning, validated execution, and state estimation.
3. **Delivers Rich Media & AI Tensors Over Any Tactical Link:** Multi-buffer images, video/audio clips, 3D/AI models, and tensors are automatically packetized and reassembled across high-speed LANs and constrained tactical mesh or satcom radios.
4. **Shortens Development Lifecycles by 40%+:** Engineers focus 100% on core robotics and AI algorithms instead of writing networking, packet fragmentation, serialization, and UI glue code.
5. **Eliminates Vendor Lock-In with DoD MOSA Rigor:** Preserves the formal state-machine determinism and `Subsystem → Node → Component` governance of **SAE AS4-C** and **U.S. Army IOP** while eliminating legacy protocol bloat.

---

### **1. Dynamic, Self-Configuring Infrastructure & Radio-Adaptive Transport**

#### **User Benefit: Plug-and-Play Fleet Expansion & Reliable Large-Payload Delivery Over Contested Radios**
When a new unmanned vehicle, sensor payload, operator controller, or AI compute node is powered on, it joins active operations automatically at runtime—without static IP tables or manual routing files. Furthermore, engineering teams can transmit large binary payloads (imagery, 3D models, neural tensors) across both fast internal vehicle networks and low-bandwidth tactical radios without writing custom fragmentation or retransmission logic.

#### **Technical Architecture**
Uli SDK organizes distributed computing resources into a three-tier hierarchy addressed by a unique identifier tuple `(Subsystem ID, Node ID, Comp ID)`:

* **Subsystem:** A logical grouping of one or more nodes representing a complete robotic asset, operator control station, or AI system.
* **Node:** A physical or virtual computing device within a subsystem (e.g., an NVIDIA Jetson Orin module or an `x86_64` mission computer).
* **Component:** An application hosted on a node that packages related **Services**.

Runtime connectivity and radio-adaptive delivery are automated through four core mechanisms:

* **DHCP-Like Dynamic ID Allocation:** The SDK's **Id Allocator** service dynamically assigns unique IDs to subsystems at runtime, while each subsystem's **Subsystem Manager** allocates unique IDs to its internal nodes.
* **High-Performance Cap'n Proto Transport & Network Partitions:** Messages are serialized with zero-copy **Cap'n Proto** schemas and transmitted over local sockets, UDP unicast, or UDP multicast. Logical network **partitions** isolate traffic so only services within the same partition communicate.
* **Self-Learning Zero-Config Routing:** A **Node Manager** service on each node dynamically learns routes from processed traffic and forwards messages based solely on Uli identifiers, abstracting away underlying IP addresses and changing network topologies.
* **Radio-Adaptive Large-Payload Packetization:** Messages can attach multi-buffer binary payloads—including **images**, **video/audio clips**, **3D/AI models**, and **multi-dimensional tensors**—alongside structured metadata. Payloads are automatically fragmented into MTU-safe (`1400`-byte) UDP packages and reassembled out-of-order by **PackageAssembler**. Because robotic assets typically pair a fast internal bus with a constrained external radio, **Node Manager** independently configures reassembly time-slot windows for inter-subsystem (`GLOBALLINKTYPE`) and intra-subsystem (`SUBSYSLINKTYPE`) UDP links:

| Link Profile | Target Network / Radio | Effective Throughput | Reassembly Slots (Min Window) |
| :--- | :--- | :--- | :--- |
| `LAN` | Ethernet / Wi-Fi / 5G / Local | ≥ 10 Mbps | `8` (~6.5 s, default) |
| `BR_MESH` | Broadband Tactical / Mesh Radio | ~1 Mbps | `10` (~8.5 s) |
| `MR_MESH` | Mid-Rate / Multi-Hop Mesh Radio | ~256 kbps | `20` (~18.5 s) |
| `LR_MESH` | Low-Rate Tactical / UHF / Satcom | ~64 kbps | `60` (~58.5 s) |

---

### **2. Modular State-Machine Services, SAE AS4-C / Army IOP Lineage & DoD MOSA**

#### **User Benefit: Battle-Tested Unmanned C2 Rigor Without Legacy Protocol Bloat**
System integrators gain the proven multi-vendor C2 governance, authority preemption, and safety determinism established by **SAE AS4-C** and **U.S. Army IOP**—modernized for zero-copy **Cap'n Proto** messaging, **ROS 2** autonomy, and **Agentic AI** so teams can insert new payloads or swap autonomy stacks without breaking existing mission software.

#### **Technical Architecture**
Carrying forward the hierarchical discipline (`Subsystem → Node → Component → Service`) and formal state-machine rigor of **SAE AS4-C** and **U.S. Army IOP** in full alignment with **DoD MOSA**, a **Service** is the fundamental building block of Uli SDK. Every service is formally specified by its input/output messages, internal events, governing state machine, and configurable parameters. To guarantee system-wide discoverability and observability, every Component implements two mandatory services:

* **Service Register:** Enables dynamic runtime discovery so other services and clients locate and interact with the component automatically.
* **Status Reporter:** Provides a standardized interface for reporting the component's operational state, health status, and semantic context.

Above internal infrastructure services, Uli SDK elevates four primary interfaces for asset interaction: **Agents**, **Data Topics**, **Digital Resources**, and **CoT-Style Events**.

---

### **3. Universal Common Controller, Handover & Behavior Tree Mission Control**

#### **User Benefit: One Common Controller Interface for Human Operators & Agentic AI**
Answering the U.S. Army Common Controller requirement, operators no longer need a dedicated ground control station for each robot vendor. A single authorized common controller—or an autonomous AI agent—can discover any asset, inspect its capabilities, acquire exclusive control, supervise complex Behavior Tree and task-planning missions (`Pause`, `Resume`, `Cancel`), and hand control over to another operator or AI agent without command collisions.

#### **Technical Architecture**
**Agents** represent the active, commandable capabilities of a robotic asset (e.g., waypoint navigation, aerial flight, robotic arm manipulation, visual target tracking).

* **Single-Client Exclusive Control:** Through the **Agent Discovery** and **Subsystem Control** services, only one authorized client (`Operator`, `Maintainer`, or `Administrator`) can command a subsystem and its agents at any given time.
* **Authority-Based Preemption & Handover:** Control sessions support authority levels (`1–255`), allowing a higher-authority supervisor to preempt control immediately or enabling smooth, cooperative **control handover** between human operators and AI agents.
* **Behavior Tree & Task-Planning Mission Control:** Uli SDK **Agents** interface directly with industry-standard **Behavior Tree** and task-planning frameworks—including **Nav2** (ground navigation), **Aerostack2** (aerial autonomy), and **MoveIt Pro / MoveIt 2** (robotic manipulation)—providing built-in support for **`Pause`**, **`Resume`**, and **`Cancel`** commands during live mission execution.
* **Standardized 6-Step Agent Control Workflow:**
  1. Request authenticated exclusive control of the target subsystem.
  2. Discover authorized agents, their capabilities, readiness, and parameter/configuration templates.
  3. Request exclusive control of the specific agent.
  4. Configure the agent using its discovered schema.
  5. Command the agent (`Resume` / `Run`, `Pause`, `Cancel`) and update runtime parameters.
  6. Monitor real-time agent execution status or hand over control upon completion.

---

### **4. Shared Data Topics, Digital Resources & CoT-Style Event Broadcasting**

#### **User Benefit: Real-Time Multi-Domain Situational Awareness**
Multiple operator dashboards, mission recorders, and multimodal AI agents can concurrently consume live sensor telemetry, low-latency audio/video streams, MCP tool servers, and tactical alerts without disrupting exclusive asset control.

#### **Technical Architecture**

* **Shared Data Topics (Publish-Subscribe Telemetry):** Publishers register real-time sensor and telemetry streams with the **Data Topic Discovery** service. Authorized clients (`Classified`, `Controlled`, `Unclassified`) dynamically discover topic schemas, telemetry context templates, and stream URLs, subscribing non-exclusively to real-time feeds.
* **Shared Digital Resources:** Through the **Resource Discovery** service, assets dynamically expose and share:
  * **Audio & Video Streams** for live operator situational awareness and multimodal AI perception.
  * **Web Endpoints** for asset documentation, diagnostics, and REST/HTTP interfaces.
  * **MCP (Model Context Protocol) Servers** for direct tool and context integration with LLM agents.
* **CoT-Style Event Broadcasting:** The **Event Broadcaster** service enables assets and clients to broadcast asynchronous, system-wide situational events structured around the **Cursor-on-Target (CoT)** paradigm:
  * **When:** Precise event timestamps and validity intervals.
  * **Where:** Geodetic or local coordinate frame location of the event.
  * **What:** Structured event type, severity, and semantic description.
  * **Embedded Media, Models & Tensors:** Events natively embed **images** (e.g., target snapshots, anomaly captures), **video/audio clips**, **3D/AI models**, and **multi-dimensional tensors** (e.g., 3D point clouds, feature embeddings) to provide immediate visual, spatial, and machine-consumable context to operators and AI agents.

---

### **5. Dynamically Built AI Knowledge Layer & Native Flutter A2UI Framework**

#### **User Benefit: Turnkey Agentic AI Reasoning & Dynamic Operator Dashboards**
Instead of hard-coding LLM prompts or building custom operator UI screens for every new robot, Uli SDK dynamically builds a runtime Knowledge Layer that makes every asset self-describing to both AI cognitive engines and user interfaces.

#### **Technical Architecture**

#### **Dynamically Built Knowledge Layer (Contextual Knowledge Graph)**
Through its unified discovery services, Uli SDK exports semantically rich **Markdown context** covering **asset identity**, **capabilities**, **telemetries**, **digital resources**, and **health status**. As assets join or change state on the network, this exported context dynamically builds a live **Knowledge Graph-driven Context Layer** that powers the three stages of the AI cognitive cycle:

* **Reasoning:** AI agents query the Knowledge Graph to select assets with the required capabilities, health status, data clearance, and control availability.
* **Execution:** Agents retrieve exact capability and parameter schemas from the graph to generate valid configurations and mission commands without hallucinating parameters.
* **State Estimation:** Agents fuse telemetry context with live data streams and CoT events to maintain an accurate, real-time world model of fleet status and environment state.

#### **A2UI (Agent-to-UI) Framework**
Using native **Dart-FFI** bindings, Uli SDK bridges its C++ core directly with **Flutter**. Embedded context metadata identifies the appropriate **Flutter UI Widgets** for rendering live video, 3D point clouds, occupancy grids, and interactive agent configuration controls—allowing AI agents and discovered assets to dynamically drive the operator user interface (**A2UI**) without RViz or custom frontend code.

---

### **6. Zero-Trust Security, Redundant Safety & Two-Tiered Reliability**

#### **User Benefit: Mission-Grade Data Protection & Deterministic Fail-Safe Halting**
Organizations can deploy autonomous fleets in sensitive defense and industrial environments knowing that unauthorized clients cannot access restricted data or command interfaces, and that any hardware/software fault or emergency trigger immediately brings the fleet to a safe state.

#### **Technical Architecture**

* **Certificate-Based Zero-Trust Security:**
  * **Certificate Validation Before Access:** Every client must present a valid cryptographic certificate before being granted access to any subsystem.
  * **Segregated Data & Control Tiers:** Strictly separates **Shared Data Access**—segregating information into **`Classified`**, **`Controlled`**, and **`Unclassified`** tiers based on the client's certificate privileges—from **Exclusive Control Access** (`Operator`, `Maintainer`, `Administrator`). Distinct, time-limited session UUIDs govern data subscriptions and agent commands.
* **Redundant Multi-Path Safety Management:**
  * Critical application faults (detected via `Status Reporter` and `Health Monitor`) or manual operator **Emergency Stop (E-Stop)** triggers propagate across redundant paths (`Safety Client`, `Safety`, and `Subsystem State Client`) to immediately transition all safety-critical modules into a predefined **EMERGENCY** safe state.
* **Two-Tiered Lifecycle Reliability:**
  * A top-level **Subsystem State** machine (`INITIALIZE`, `OPERATIONAL`, `PAUSE`, `EMERGENCY`, `SHUTDOWN`, `RENDER USELESS`) orchestrates individual module **Lifecycle Management** state machines, complemented by granular **Operating Modes** (`Standard`, `Reduced`, `Training`, `Maintenance`).

---

### **7. Development Ecosystem, Supported Platforms & Live Demo Showcase**

#### **User Benefit: Build Once, Deploy Across Workstations, Edge AI & Physical Robots**
Engineering teams use automated code generation and reproducible cross-compilation to move from desktop simulation to embedded NVIDIA Jetson hardware in minutes.

#### **Build & Integration Toolchain**

* **Automated Code Generation:** Generates concise C++ code for records, Cap'n Proto messages, state-machine services, and component applications, alongside **Python** and **Dart-FFI** bindings.
* **Turnkey ROS 2 & AI Ecosystem Integration:** Out-of-the-box integration with **ROS 2**, **NVIDIA Isaac ROS**, **Nav2**, **Aerostack2**, **MoveIt Pro / MoveIt 2**, **Physical AI**, **Simulations**, **ReAct / MCP Agents**, and **Flutter A2UI** applications.
* **Cross-Platform Bazel Build System:** Fast, reproducible **Bazel** builds with seamless cross-compilation across `x86_64` and `ARM64` architectures, paired with multi-device staging and deployment scripts.
* **AI-Assisted Development:** Built-in project skills and context allow **Google Antigravity IDE** and **Claude CLI** to assist engineers with service generation and application development.

#### **Supported Target & Host Platforms**

| OS / JetPack | Target Device | Development Host (`x86_64`) |
| :--- | :--- | :--- |
| **JetPack 7.2** | NVIDIA Jetson Orin Nano/NX, Thor | Ubuntu 24.04 |
| **JetPack 6.2** | NVIDIA Jetson Orin Nano/NX, AGX | Ubuntu 22.04 |
| **Ubuntu 22.04 – 24.04** | `x86_64` Systems | Ubuntu 22.04 – 24.04 |

#### **Uli SDK Live Demonstration Platform: Uli Kaya (`ulikaya.com`)**
To showcase **Uli SDK** capabilities in real-world autonomous missions, Open Vision Technology developed **Uli Kaya**—a 3-wheel omnidirectional demonstration robot architected as a 2-node Uli SDK subsystem powered by **two NVIDIA Jetson Orin Nano** computers (an AI/Vision Computer running **NVIDIA Isaac ROS** and an onboard **Gemma 4 LLM**, paired with a Real-Time Navigation & Control Computer). As a live Uli SDK showcase, Uli Kaya demonstrates:

* **Offline Gemma 4 Customer Concierge:** Conversational product Q&A, 360° acoustic localization, and expressive mechanical eye animations.
* **60 FPS Dynamic Target Tracking & Robotic Soccer:** Real-time ball detection, holonomic strafing, and motorized front-kicker actuation.
* **Zero-RViz Live Telemetry & A2UI Control:** Seamless multi-node coordination, live video/telemetry streaming, and human-to-AI control handover over Uli SDK.

---

### **Conclusion**

**Uli SDK** answers the U.S. Army and multi-domain **Common Controller** challenge for the Agentic AI era. By grounding its **DoD MOSA-compliant** architecture in proven **SAE AS4-C** and **U.S. Army IOP** principles—and extending that foundation to **Agentic AI** through self-configuring 3-tier networking, radio-adaptive large-payload transport, exclusive agent control with seamless handover, Behavior Tree mission control, certificate-based 3-tier data segregation, redundant E-Stop safety, a dynamically built AI Knowledge Layer, and native Flutter A2UI interfaces—Uli SDK empowers defense and commercial organizations to field intelligent, interoperable multi-domain robotics faster and with lower risk.

For interactive architecture diagrams, full engineering specifications, and evaluation inquiries, visit **[ulisdk.com](https://www.ulisdk.com)**, and explore the live Uli SDK demonstration showcase at **[ulikaya.com](https://www.ulikaya.com)**.
