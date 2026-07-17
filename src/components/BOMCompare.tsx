import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, ArrowRight, Download, Search, Filter } from 'lucide-react';
import { parseBOMExcel } from '../utils/bomParser';
import { compareBOMs } from '../utils/bomComparison';
import { BOMItem, BOMComparisonResult } from '../types';
import { motion } from 'motion/react';

export const BOMCompare: React.FC = () => {
  const [revA, setRevA] = useState<{ name: string; items: BOMItem[] } | null>(null);
  const [revB, setRevB] = useState<{ name: string; items: BOMItem[] } | null>(null);
  const [results, setResults] = useState<BOMComparisonResult[] | null>(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string>('all');

  const onDropA = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    const items = await parseBOMExcel(file);
    setRevA({ name: file.name, items });
  }, []);

  const onDropB = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    const items = await parseBOMExcel(file);
    setRevB({ name: file.name, items });
  }, []);

  const { getRootProps: getRootA, getInputProps: getInputA, isDragActive: activeA } = useDropzone({ onDrop: onDropA } as any);
  const { getRootProps: getRootB, getInputProps: getInputB, isDragActive: activeB } = useDropzone({ onDrop: onDropB } as any);

  const handleCompare = () => {
    if (revA && revB) {
      const compResults = compareBOMs(revA.items, revB.items);
      setResults(compResults);
    }
  };

  const filteredResults = results?.filter(res => {
    const item = res.after || res.before;
    const matchesSearch = item?.partNumber.toLowerCase().includes(search.toLowerCase()) ||
                        item?.manufacturer.toLowerCase().includes(search.toLowerCase()) ||
                        item?.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || res.changeType === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8">
      {/* Upload Section */}
      {!results && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Base Revision (Rev.A)</h3>
            <div 
              {...getRootA()} 
              className={`border-2 border-dashed rounded-3xl p-12 text-center transition-all cursor-pointer ${
                activeA ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50'
              }`}
            >
              <input {...getInputA()} />
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-4">
                  <Upload className="w-8 h-8 text-slate-400" />
                </div>
                {revA ? (
                  <p className="text-blue-600 font-semibold">{revA.name}</p>
                ) : (
                  <>
                    <p className="font-semibold text-slate-700">Drop Rev.A Excel here</p>
                    <p className="text-sm text-slate-400 mt-1">or click to browse files</p>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">New Revision (Rev.B)</h3>
            <div 
              {...getRootB()} 
              className={`border-2 border-dashed rounded-3xl p-12 text-center transition-all cursor-pointer ${
                activeB ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50'
              }`}
            >
              <input {...getInputB()} />
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center mb-4">
                  <Upload className="w-8 h-8 text-slate-400" />
                </div>
                {revB ? (
                  <p className="text-blue-600 font-semibold">{revB.name}</p>
                ) : (
                  <>
                    <p className="font-semibold text-slate-700">Drop Rev.B Excel here</p>
                    <p className="text-sm text-slate-400 mt-1">or click to browse files</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {!results && revA && revB && (
        <div className="flex justify-center">
          <button 
            onClick={handleCompare}
            className="bg-brand text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-brand/20 hover:bg-brand-dark hover:-translate-y-0.5 transition-all flex items-center gap-2"
          >
            Run Comparison
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Results Table */}
      {results && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  placeholder="Search by MPN, Manufacturer..." 
                  className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-slate-500" />
                <select 
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="all">All Changes</option>
                  <option value="new">New Parts</option>
                  <option value="deleted">Deleted Parts</option>
                  <option value="modified">Modified Parts</option>
                  <option value="unchanged">Unchanged</option>
                </select>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
                <Download className="w-4 h-4" />
                Excel
              </button>
              <button 
                onClick={() => setResults(null)}
                className="px-4 py-2.5 text-sm font-semibold text-brand bg-brand-light rounded-xl hover:bg-brand-light/70 transition-colors"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Type</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Ref Des</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Part Number (MPN)</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Manufacturer</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Qty</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredResults?.map((res, i) => {
                  const item = res.after || res.before;
                  const isNew = res.changeType === 'new';
                  const isDeleted = res.changeType === 'deleted';
                  const isModified = res.changeType === 'modified';

                  return (
                    <tr key={i} className={`hover:bg-slate-50/50 transition-colors ${isNew ? 'bg-green-50/20' : isDeleted ? 'bg-red-50/20' : ''}`}>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          isNew ? 'bg-green-100 text-green-700' : 
                          isDeleted ? 'bg-red-100 text-red-700' : 
                          isModified ? 'bg-yellow-100 text-yellow-700' : 
                          'bg-slate-100 text-slate-500'
                        }`}>
                          {res.changeType}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-900">{item?.refDes}</td>
                      <td className="px-6 py-4 text-sm text-slate-600 font-mono">
                        {isModified && res.diffFields.includes('partNumber') ? (
                          <div className="flex flex-col">
                            <span className="text-red-400 line-through scale-90 -ml-1 origin-left">{res.before?.partNumber}</span>
                            <span className="text-yellow-700 font-bold">{res.after?.partNumber}</span>
                          </div>
                        ) : (
                          item?.partNumber
                        )}
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">{item?.manufacturer}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{item?.quantity}</td>
                      <td className="px-6 py-4 text-sm text-slate-500 max-w-xs truncate">{item?.description}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
