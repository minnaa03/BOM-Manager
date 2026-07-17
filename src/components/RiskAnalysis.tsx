import React, { useState } from 'react';
import { AlertTriangle, Search, CheckCircle, Info, ShieldAlert } from 'lucide-react';
import { BOMItem, RiskAnalysisResult } from '../types';

interface RiskAnalysisProps {
  items: BOMItem[];
}

export const RiskAnalysis: React.FC<RiskAnalysisProps> = ({ items }) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<RiskAnalysisResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (items.length === 0) return;
    setAnalyzing(true);
    setError(null);

    try {
      const response = await fetch('/api/analyze-risk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items }),
      });

      if (!response.ok) throw new Error('Failed to analyze risk');
      const data = await response.json();
      setResults(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setAnalyzing(false);
    }
  };

  const getRiskColor = (status: string) => {
    switch (status) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-blue-100">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2">AI Part Risk Analysis</h2>
          <p className="text-blue-100 max-w-2xl text-sm leading-relaxed">
            Automatically detect end-of-life (EOL), non-recommended for new design (NRND), and obsolescence risks using Gemini AI.
            We analyze manufacturer status and industry trends for your BOM components.
          </p>
          <button 
            onClick={handleAnalyze}
            disabled={analyzing || items.length === 0}
            className="mt-6 bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 disabled:opacity-50 transition-all flex items-center gap-2 shadow-sm"
          >
            {analyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                Analyzing {items.length} parts...
              </>
            ) : (
              <>
                <ShieldAlert className="w-5 h-5" />
                Start Risk Scan
              </>
            )}
          </button>
        </div>
        <AlertTriangle className="absolute -right-8 -bottom-8 w-64 h-64 text-blue-500 opacity-20 rotate-12" />
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm flex items-center gap-2">
          <AlertTriangle className="w-4 h-4" />
          {error}
        </div>
      )}

      {results.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map((res, i) => (
            <div key={i} className={`p-5 rounded-2xl border ${getRiskColor(res.riskStatus)} transition-all hover:shadow-md`}>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-bold tracking-tight uppercase">MPN: {res.partNumber}</span>
                {res.riskStatus === 'high' ? (
                  <ShieldAlert className="w-5 h-5" />
                ) : res.riskStatus === 'medium' ? (
                  <AlertTriangle className="w-5 h-5" />
                ) : (
                  <CheckCircle className="w-5 h-5" />
                )}
              </div>
              <h4 className="text-sm font-bold capitalize mb-1">{res.riskStatus} Risk</h4>
              <p className="text-xs leading-relaxed opacity-90">{res.reason}</p>
            </div>
          ))}
        </div>
      )}

      {results.length === 0 && !analyzing && (
        <div className="flex flex-col items-center justify-center py-20 text-slate-400">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
            <Search className="w-8 h-8" />
          </div>
          <p className="font-medium">No scan results yet</p>
          <p className="text-sm">Upload a BOM and click "Start Risk Scan" to begin analysis.</p>
        </div>
      )}
    </div>
  );
};
