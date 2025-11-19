import React from 'react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-[calc(100vh-56px)] flex items-center pt-28 pb-16 md:pt-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/80 to-slate-950"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-900/20 via-slate-950/50 to-slate-950"></div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center w-full">
        <div className="space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-500 text-xs font-bold tracking-wider uppercase mx-auto lg:mx-0">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
            Now Available for NSW
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight">
            Review your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-purple-500">
              contracts of sale
            </span>{' '}
            using AI.
          </h1>
          
          <p className="text-base md:text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Secure, instant legal analysis for NSW property contracts. 
            Identify risks, spot deviations from the Conveyancing Act 1919, 
            and buy with confidence.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto">
            <Link 
              to="/product"
              className="px-8 py-4 bg-brand-600 hover:bg-brand-500 text-white rounded-full font-semibold text-lg transition-all shadow-xl shadow-brand-600/20 hover:shadow-brand-600/40 hover:-translate-y-1 text-center w-full sm:w-auto"
            >
              Review your contracts of sale using AI
            </Link>
            <Link 
              to="/about"
              className="px-8 py-4 bg-slate-800/60 hover:bg-slate-800 text-white border border-slate-700 rounded-full font-semibold text-lg transition-all text-center w-full sm:w-auto"
            >
              How it works
            </Link>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-8 text-sm text-slate-500 mx-auto lg:mx-0">
            <div className="flex -space-x-2">
              {[1,2,3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-950 overflow-hidden">
                   <img src={`https://picsum.photos/32/32?random=${i}`} alt="User" />
                </div>
              ))}
            </div>
            <p className="text-center sm:text-left">Trusted by 1,000+ homebuyers this month</p>
          </div>
        </div>

        {/* Visual / Abstract Representation of Analysis */}
        <div className="relative hidden lg:block">
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-500 to-purple-600 rounded-2xl blur opacity-30 animate-pulse"></div>
          <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-4 border-b border-slate-800 pb-4 mb-4">
              <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                 <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                 </svg>
              </div>
              <div>
                <h3 className="font-semibold text-white">Contract_Sale_Unit402.pdf</h3>
                <p className="text-xs text-slate-400">Processed in 4.2s</p>
              </div>
              <div className="ml-auto px-3 py-1 bg-green-500/10 text-green-400 text-xs font-medium rounded-full">
                Analysis Complete
              </div>
            </div>
            
            <div className="space-y-3">
              {[
                { title: "Cooling-off rights waived", risk: "High" },
                { title: "Deposit release clause", risk: "Medium" },
                { title: "Standard NSW compliance", risk: "Low" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded bg-slate-950/50 border border-slate-800/50">
                  <span className="text-sm text-slate-300">{item.title}</span>
                  <span className={`text-xs px-2 py-1 rounded font-medium ${
                    item.risk === 'High' ? 'bg-red-500/20 text-red-400' :
                    item.risk === 'Medium' ? 'bg-amber-500/20 text-amber-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>{item.risk} Risk</span>
                </div>
              ))}
              <div className="h-24 bg-slate-950/30 rounded animate-pulse mt-4"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
