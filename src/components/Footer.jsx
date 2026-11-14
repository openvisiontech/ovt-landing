import React from 'react';

const Footer = () => {
  return (
    <footer className="py-12 bg-primary border-t border-white/10 text-gray-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="font-bold text-white text-base">Open Vision Technology, LLC.</p>
          <p className="text-xs text-gray-400 mt-1">
            CAGE: <span className="font-mono text-secondary font-bold">18NH2</span> | UEI:{' '}
            <span className="font-mono text-white">U6GJVDKFSYG1</span> | SBA Certified EDWOSB &amp; WOSB
          </p>
        </div>

        <div className="text-center md:text-right text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Open Vision Technology, LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
