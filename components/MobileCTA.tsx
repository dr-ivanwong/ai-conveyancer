import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const HIDDEN_ROUTES = ['/product'];

const MobileCTA: React.FC = () => {
  const location = useLocation();

  if (HIDDEN_ROUTES.includes(location.pathname)) {
    return null;
  }

  return (
    <div className="md:hidden fixed bottom-3 left-0 right-0 px-4 z-40">
      <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-4 shadow-2xl shadow-black/40 flex flex-col gap-3">
        <div>
          <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">Instant review</p>
          <p className="text-base font-semibold text-white">Upload a contract straight from your phone.</p>
        </div>
        <div className="flex gap-3 flex-col">
          <Link 
            to="/product" 
            className="w-full text-center bg-brand-500 hover:bg-brand-400 text-white font-semibold py-3 rounded-2xl transition-colors"
          >
            Start a review
          </Link>
          <Link 
            to="/pricing" 
            className="w-full text-center bg-transparent border border-slate-700 hover:border-slate-500 text-slate-200 font-semibold py-3 rounded-2xl transition-colors"
          >
            Pricing
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MobileCTA;
