import React, { useState, useRef } from 'react';
import { analyzeContract } from '../services/geminiService';
import { AnalysisResponse, RiskLevel } from '../types';

enum AppState {
  UPLOAD,
  ANALYZING,
  RESULTS,
  ERROR
}

const quickSteps = [
  {
    title: 'Upload PDF',
    detail: 'Drag or tap to add the contract (≤10MB).',
  },
  {
    title: 'AI Screening',
    detail: 'Gemini compares clauses to NSW requirements.',
  },
  {
    title: 'Actionable Output',
    detail: 'Shareable summary with risks & references.',
  },
];

const Product: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.UPLOAD);
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setErrorMsg('');
    }
  };

  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        // Remove "data:application/pdf;base64," prefix
        const result = reader.result as string;
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = error => reject(error);
    });
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setState(AppState.ANALYZING);

    try {
      const base64Data = await convertFileToBase64(file);
      const analysis = await analyzeContract(base64Data, file.type);
      setResult(analysis);
      setState(AppState.RESULTS);
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to analyze document. Please ensure it is a valid PDF and try again.');
      setState(AppState.ERROR);
    }
  };

  const reset = () => {
    setFile(null);
    setResult(null);
    setState(AppState.UPLOAD);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const RiskBadge: React.FC<{ level: RiskLevel }> = ({ level }) => {
    const colors = {
      [RiskLevel.HIGH]: 'bg-red-500/10 text-red-400 border-red-500/20',
      [RiskLevel.MEDIUM]: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      [RiskLevel.LOW]: 'bg-green-500/10 text-green-400 border-green-500/20',
      [RiskLevel.INFO]: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${colors[level]}`}>
        {level}
      </span>
    );
  };

  return (
    <div className="min-h-screen pt-24 px-4 pb-32 sm:px-6 bg-slate-950">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-3">Contract Analysis Studio</h1>
          <p className="text-slate-400 px-4">NSW Conveyancing Act 1919 Compliance Check</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-3 mb-8">
          {quickSteps.map((step, idx) => (
            <div key={step.title} className="rounded-2xl border border-slate-800/80 bg-slate-900/40 p-4">
              <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">Step {idx + 1}</p>
              <h4 className="text-white font-semibold text-base">{step.title}</h4>
              <p className="text-slate-400 text-sm mt-1">{step.detail}</p>
            </div>
          ))}
        </div>

        {/* UPLOAD STATE */}
        {state === AppState.UPLOAD && (
          <div className="bg-slate-900/60 border border-dashed border-slate-700 rounded-3xl p-6 sm:p-10 text-center hover:border-brand-500/50 transition-colors group">
            <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-xl shadow-black/20">
              <svg className="w-10 h-10 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            
            <h3 className="text-xl font-semibold text-white mb-2">Upload Contract</h3>
            <p className="text-slate-400 mb-6 max-w-md mx-auto">
              Drag and drop your contract file (PDF) here, or click to browse. 
              We support standard NSW Sale of Land contracts.
            </p>

            <div className="relative max-w-xs mx-auto">
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="application/pdf,.pdf"
                className="block w-full text-sm text-slate-400
                  file:mr-4 file:py-3 file:px-6
                  file:rounded-full file:border-0
                  file:text-sm file:font-semibold
                  file:bg-brand-600 file:text-white
                  hover:file:bg-brand-500
                  cursor-pointer
                "
              />
            </div>

            {file && (
              <div className="mt-8 animate-fade-in">
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-slate-800 rounded-lg border border-slate-700 text-slate-200">
                  <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                </div>
                
                <div className="mt-6">
                  <button 
                    onClick={handleAnalyze}
                    className="px-8 py-3 bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white rounded-full font-bold text-lg shadow-lg shadow-brand-600/25 transition-all transform hover:-translate-y-0.5 w-full sm:w-auto"
                  >
                    Analyse Contract
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ANALYZING STATE */}
        {state === AppState.ANALYZING && (
          <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-center border border-slate-800">
            <div className="relative w-24 h-24 mx-auto mb-8">
              <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-brand-500 rounded-full border-t-transparent animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg className="w-8 h-8 text-white animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Analyzing Document</h3>
            <p className="text-slate-400 animate-pulse text-sm sm:text-base">
              Comparing against Conveyancing Act 1919 regulations...
            </p>
            <div className="mt-6 h-2 rounded-full bg-slate-800 overflow-hidden">
              <div className="w-2/3 h-full bg-gradient-to-r from-brand-500 to-purple-500 animate-pulse"></div>
            </div>
          </div>
        )}

        {/* RESULTS STATE */}
        {state === AppState.RESULTS && result && (
          <div className="space-y-8 animate-fade-in-up">
            
            {/* Summary Card */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-900 border border-slate-700 rounded-2xl p-6 sm:p-8 shadow-2xl">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                <span className="text-brand-400">★</span> Executive Summary
              </h2>
              <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
                {result.summary}
              </p>
            </div>

            {/* Detailed List */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white px-2">Identified Risks & Concerns</h3>
              
              {result.items.map((item, idx) => (
                <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-5 sm:p-6 hover:border-slate-600 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 font-mono text-sm">
                        {idx + 1}
                      </div>
                      <h4 className="font-bold text-white text-lg">{item.section}</h4>
                    </div>
                    <RiskBadge level={item.riskLevel as RiskLevel} />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold mb-2">Concern</p>
                      <p className="text-slate-300">{item.concern}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-brand-500 font-semibold mb-2">Recommendation</p>
                      <p className="text-slate-300">{item.recommendation}</p>
                    </div>
                  </div>
                  
                  {item.referenceToAct && (
                     <div className="mt-4 pt-4 border-t border-slate-800">
                       <p className="text-xs text-slate-500">Reference: <span className="text-slate-400 italic">{item.referenceToAct}</span></p>
                     </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-center pt-8">
              <button 
                onClick={reset}
                className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-medium transition-colors border border-slate-700 w-full sm:w-auto"
              >
                Analyze Another Contract
              </button>
            </div>
          </div>
        )}

        {/* ERROR STATE */}
        {state === AppState.ERROR && (
          <div className="bg-red-900/20 border border-red-500/50 rounded-3xl p-8 sm:p-12 text-center">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Analysis Failed</h3>
            <p className="text-red-200 mb-8">{errorMsg || "Something went wrong processing your request."}</p>
            <button 
              onClick={() => setState(AppState.UPLOAD)}
              className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-lg font-semibold transition-colors w-full sm:w-auto"
            >
              Try Again
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Product;
