import React from 'react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 px-6 max-w-7xl mx-auto">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-bold text-white mb-6">About ContractAI</h1>
        <p className="text-slate-300 text-lg leading-relaxed mb-8">
          ContractAI is designed to democratize access to legal insights for property buyers in New South Wales.
          Buying a home is often the biggest financial decision of a person's life, yet the legal contracts governing
          these transactions are dense, complex, and filled with jargon.
        </p>
        <p className="text-slate-300 text-lg leading-relaxed mb-8">
          Our AI-powered engine leverages state-of-the-art Large Language Models to analyze Contracts of Sale against the
          standard provisions of the <span className="text-brand-500">Conveyancing Act 1919 (NSW)</span>. We highlight deviations, risks, and special conditions that may detrimentally affect you.
        </p>
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
          <h3 className="text-xl font-semibold text-white mb-2">Disclaimer</h3>
          <p className="text-slate-400">
            ContractAI provides automated analysis for informational purposes only. We are not a law firm and do not provide legal advice.
            Always consult with a qualified solicitor or conveyancer before signing any legal documents.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;