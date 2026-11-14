import React, { useState } from 'react';
import {
  Shield,
  Target,
  Share2,
  Award,
  FileText,
  X,
  Download,
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'framer-motion';

const FederalSection = () => {
  const [showCapabilityStatement, setShowCapabilityStatement] = useState(false);
  const [capabilityContent, setCapabilityContent] = useState('');

  const handleOpenCapability = async () => {
    setShowCapabilityStatement(true);
    if (!capabilityContent) {
      try {
        const res = await fetch('/capability_statement.md');
        const text = await res.text();
        setCapabilityContent(text);
      } catch {
        setCapabilityContent('Failed to load capability statement.');
      }
    }
  };

  return (
    <section id="federal" className="py-24 bg-white border-b border-gray-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Defense & Commercial Heritage */}
          <div className="lg:col-span-7 space-y-7">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/10 border border-secondary/30 text-secondary text-xs font-bold uppercase tracking-wider mb-4">
                <Award className="w-3.5 h-3.5" />
                Proven Engineering Heritage &bull; Defense &amp; Commercial
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight">
                Built by the Architects behind U.S. DoD{' '}
                <span className="text-secondary">Programs of Record</span>
              </h2>
              <p className="mt-4 text-gray-600 text-base sm:text-lg leading-relaxed">
                Both <strong className="text-primary">Uli SDK</strong> and <strong className="text-primary">Uli Kaya</strong> are engineered by <strong className="text-primary">Open Vision Technology, LLC</strong>—combining decades of tactical unmanned ground/aerial systems integration with modern Agentic AI and hardware-accelerated edge compute.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'DoD MOSA Compliant',
                  desc: 'Modular Open Systems Approach for vendor-neutral multi-domain interoperability and rapid payload insertion.',
                  icon: <Share2 size={20} />,
                },
                {
                  title: 'Zero-Trust Tactical Edge',
                  desc: 'Certificate validation before access and segregation of information into Classified, Controlled, and Unclassified tiers—with access rights granted based on client certificates.',
                  icon: <Shield size={20} />,
                },
                {
                  title: 'Low-SWaP Edge Optimization',
                  desc: 'Engineered for NVIDIA Jetson Orin & DGX platforms with deterministic real-time execution.',
                  icon: <Target size={20} />,
                },
                {
                  title: 'Streamlined Federal Contracting',
                  desc: 'SBA Certified WOSB & EDWOSB enabling sole-source and set-aside procurement pathways.',
                  icon: <Award size={20} />,
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-5 rounded-xl bg-slate-50 border border-gray-200 hover:border-secondary/40 transition shadow-sm"
                >
                  <div className="text-secondary mb-2.5">{item.icon}</div>
                  <h3 className="text-primary font-bold text-base mb-1">{item.title}</h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Procurement & SBA Credentials Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-slate-900 text-white p-7 sm:p-8 border border-slate-800 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Corporate &amp; Procurement Data</h3>
                  <p className="text-xs text-slate-400">Open Vision Technology, LLC.</p>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-secondary/20 border border-secondary/40 text-secondary font-mono text-xs font-bold">
                  SAM.GOV ACTIVE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                    CAGE Code
                  </div>
                  <div className="text-2xl font-mono text-secondary font-extrabold tracking-wider mt-1">
                    18NH2
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                    UEI Number
                  </div>
                  <div className="text-base sm:text-lg font-mono text-white font-bold tracking-wide mt-1.5">
                    U6GJVDKFSYG1
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">Socio-Economic Status</span>
                  <span className="font-semibold text-white">SBA Certified EDWOSB &amp; WOSB</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">Primary NAICS</span>
                  <span className="font-mono text-slate-200">541511, 541715, 334511</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-800/80">
                  <span className="text-slate-400">Flagship Products</span>
                  <span className="font-semibold text-secondary">Uli SDK &bull; Uli Kaya</span>
                </div>
              </div>

              {/* SBA Certification Badges */}
              <div className="flex items-center justify-center gap-6 py-3 bg-white rounded-xl px-4">
                <img
                  src="/EDWOSB-Certified.png"
                  alt="SBA EDWOSB Certified"
                  className="h-14 w-auto object-contain"
                />
                <img
                  src="/WOSB-Certified.png"
                  alt="SBA WOSB Certified"
                  className="h-14 w-auto object-contain"
                />
              </div>

              {/* Capability Statement Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={handleOpenCapability}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm border border-white/15 transition cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-secondary" />
                  View Capability Statement
                </button>
                <a
                  href="/capability_statement.pdf"
                  download="OVT_Capability_Statement.pdf"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-secondary hover:bg-secondary/90 text-white font-bold text-xs sm:text-sm transition"
                >
                  <Download className="w-4 h-4" />
                  PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showCapabilityStatement && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-primary/80 backdrop-blur-sm p-4 md:p-8"
          onClick={() => setShowCapabilityStatement(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl overflow-hidden border border-gray-200 flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-gray-50 shrink-0">
              <div className="flex items-center gap-2 text-primary">
                <FileText size={20} className="text-secondary" />
                <h3 className="text-lg font-bold">Corporate Capability Statement</h3>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href="/capability_statement.pdf"
                  download="OVT_Capability_Statement.pdf"
                  className="flex items-center gap-2 text-sm font-semibold bg-secondary hover:opacity-90 text-white px-4 py-2 rounded-lg transition"
                >
                  <Download size={16} /> Download PDF
                </a>
                <button
                  onClick={() => setShowCapabilityStatement(false)}
                  className="text-gray-500 hover:text-primary transition p-2 hover:bg-gray-200 rounded-full cursor-pointer ml-2"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className="flex-1 w-full bg-white relative overflow-y-auto p-6 md:p-10">
              <div className="prose prose-slate max-w-none text-primary">
                <ReactMarkdown>{capabilityContent}</ReactMarkdown>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default FederalSection;
