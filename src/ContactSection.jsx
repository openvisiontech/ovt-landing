import React, { useState } from 'react';
import { Send, ExternalLink, Layers, Bot } from 'lucide-react';

const ContactSection = () => {
  const [formState, setFormState] = useState('idle');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormState('loading');

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      const scriptUrl =
        'https://script.google.com/macros/s/AKfycbxwFSQWjR1IkNVtQNfFTWgf_kAc_Tgq4VLy-1eJbaVeNBRjUdZBb_y5fNf-7TH5Y-YUMg/exec';

      await fetch(scriptUrl, {
        method: 'POST',
        // 'no-cors' prevents CORS issues when calling Google Apps Script from a frontend
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(data),
      });

      setTimeout(() => setFormState('success'), 800);
    } catch (error) {
      console.error('Error submitting form:', error);
      setFormState('idle');
      alert('Failed to submit form. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-24 bg-bg-light relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-gray-200 shadow-xl grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Branding & Intent */}
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-wider">
              Partner With Open Vision Technology
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary">
              Ready to Explore <span className="text-secondary">Uli SDK</span> or{' '}
              <span className="text-accent">Uli Kaya</span>?
            </h2>
            <p className="text-gray-600 text-base leading-relaxed">
              Whether you want to license <strong>Uli SDK</strong> for a multi-robot fleet, schedule a live <strong>Uli Kaya</strong> Gemma 4 &amp; Robo-Soccer demonstration, or discuss a DoD / commercial research partnership, our engineering team is ready to help.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href="https://www.ulisdk.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-secondary hover:bg-secondary/90 text-white font-bold text-sm shadow-md transition"
              >
                <Layers className="w-4 h-4" />
                Visit ulisdk.com
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://www.ulikaya.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary hover:bg-slate-800 text-white font-bold text-sm shadow-md transition"
              >
                <Bot className="w-4 h-4 text-accent" />
                Visit ulikaya.com
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-gray-50 border border-gray-200 rounded-3xl p-8 shadow-2xl">
            {formState === 'success' ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                  <Send size={28} />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2">Request Received</h3>
                <p className="text-gray-600">
                  Our technical team will review your details and be in touch shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    name="fullName"
                    required
                    className="bg-white border border-gray-300 p-3 rounded-lg text-primary outline-none focus:border-secondary transition shadow-sm"
                    placeholder="Full Name"
                  />
                  <input
                    name="email"
                    required
                    type="email"
                    className="bg-white border border-gray-300 p-3 rounded-lg text-primary outline-none focus:border-secondary transition shadow-sm"
                    placeholder="Org Email"
                  />
                </div>

                <select
                  name="entityType"
                  className="w-full bg-white border border-gray-300 p-3 rounded-lg text-primary outline-none focus:border-secondary transition shadow-sm"
                >
                  <option>Federal / Defense Entity</option>
                  <option>Commercial Partner</option>
                  <option>Research Institution</option>
                </select>

                <textarea
                  name="message"
                  required
                  className="w-full bg-white border border-gray-300 p-3 rounded-lg text-primary outline-none focus:border-secondary transition shadow-sm"
                  rows="3"
                  placeholder="Primary use case or mission requirements..."
                ></textarea>

                <button
                  disabled={formState === 'loading'}
                  className="w-full py-4 bg-accent text-white rounded-xl font-bold hover:opacity-90 transition cursor-pointer flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(242,148,98,0.4)] disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {formState === 'loading' ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
