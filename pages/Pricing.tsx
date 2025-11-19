import React from 'react';

const PricingCard: React.FC<{
  title: string;
  price: string;
  features: string[];
  recommended?: boolean;
}> = ({ title, price, features, recommended }) => (
  <div className={`p-8 rounded-2xl border flex flex-col ${
    recommended 
      ? 'bg-slate-900 border-brand-500 shadow-2xl shadow-brand-500/10 relative overflow-hidden' 
      : 'bg-slate-950 border-slate-800'
  }`}>
    {recommended && (
      <div className="absolute top-0 right-0 bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
        POPULAR
      </div>
    )}
    <h3 className="text-xl font-medium text-slate-300 mb-2">{title}</h3>
    <div className="flex items-end gap-1 mb-6">
      <span className="text-4xl font-bold text-white">{price}</span>
      <span className="text-slate-500 text-sm mb-1">/ document</span>
    </div>
    <ul className="space-y-4 mb-8 flex-1">
      {features.map((feature, i) => (
        <li key={i} className="flex items-center gap-3 text-slate-400 text-sm">
          <svg className="w-5 h-5 text-brand-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          {feature}
        </li>
      ))}
    </ul>
    <button className={`w-full py-3 rounded-lg font-semibold transition-all ${
      recommended
        ? 'bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-500/25'
        : 'bg-slate-800 hover:bg-slate-700 text-white'
    }`}>
      Get Started
    </button>
  </div>
);

const Pricing: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 px-6">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold text-white mb-4">Simple, transparent pricing</h1>
        <p className="text-slate-400">Pay only when you need a review. No subscriptions.</p>
      </div>
      
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
        <PricingCard 
          title="Basic Review" 
          price="$0" 
          features={[
            "Standard NSW Contract Check",
            "Risk Identification",
            "Summary Report",
            "Limited to 1st 5 pages"
          ]} 
        />
        <PricingCard 
          title="Full Analysis" 
          price="$19" 
          features={[
            "Complete Document Analysis",
            "Special Conditions Review",
            "Conveyancing Act Compliance",
            "Downloadable PDF Report",
            "Email Support"
          ]}
          recommended
        />
        <PricingCard 
          title="Professional" 
          price="$49" 
          features={[
            "Everything in Full Analysis",
            "Priority Processing",
            "Comparison with last 5 versions",
            "Agent Negotiation Tips",
            "Phone Consultation (15m)"
          ]} 
        />
      </div>
    </div>
  );
};

export default Pricing;