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

  const getRiskLabel = (status: string) => {
    switch (status) {
      case 'high': return '높음';
      case 'medium': return '중간';
      case 'low': return '낮음';
      default: return '미확인';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-brand rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-brand/10">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2">AI 부품 리스크 분석</h2>
          <p className="text-brand-light/80 max-w-2xl text-sm leading-relaxed">
            Gemini AI를 사용하여 단종(EOL), 신규 설계 비권장(NRND) 및 부품 수명 주기 리스크를 자동으로 감지합니다.
            제조사 상태 및 업계 트렌드를 분석하여 BOM 부품의 위험도를 평가합니다.
          </p>
          <button 
            onClick={handleAnalyze}
            disabled={analyzing || items.length === 0}
            className="mt-6 bg-white text-brand px-6 py-3 rounded-xl font-bold hover:bg-brand-light transition-all flex items-center gap-2 shadow-sm"
          >
            {analyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-brand border-t-transparent rounded-full animate-spin" />
                {items.length}개 부품 분석 중...
              </>
            ) : (
              <>
                <ShieldAlert className="w-5 h-5" />
                리스크 스캔 시작
              </>
            )}
          </button>
        </div>
        <AlertTriangle className="absolute -right-8 -bottom-8 w-64 h-64 text-white opacity-10 rotate-12" />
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
              <h4 className="text-sm font-bold capitalize mb-1">리스크: {getRiskLabel(res.riskStatus)}</h4>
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
          <p className="font-medium">분석 결과가 없습니다</p>
          <p className="text-sm">BOM을 업로드하고 "리스크 스캔 시작"을 클릭하여 분석을 시작하세요.</p>
        </div>
      )}
    </div>
  );
};
