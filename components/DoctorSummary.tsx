
import React from 'react';
import { TimelineEntry } from '../types';

interface DoctorSummaryProps {
  entries: TimelineEntry[];
}

const DoctorSummary: React.FC<DoctorSummaryProps> = ({ entries }) => {
  if (entries.length === 0) return null;

  const latest = entries[0];
  const totalEntries = entries.length;
  const painTrend = entries.length > 1 ? latest.painLevel - entries[1].painLevel : 0;

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-6 mb-8 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold flex items-center">
            <span className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </span>
            Clinical Snapshot
          </h2>
          <p className="text-slate-400 text-sm mt-1">Automated analysis based on {totalEntries} visual touchpoints</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-slate-800 px-4 py-2 rounded-xl border border-slate-700">
            <div className="text-[10px] font-bold text-slate-500 uppercase">Recent Pain</div>
            <div className="text-xl font-bold flex items-center">
              {latest.painLevel}/10
              {painTrend !== 0 && (
                <span className={`ml-2 text-xs ${painTrend < 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {painTrend < 0 ? '↓' : '↑'} {Math.abs(painTrend)}
                </span>
              )}
            </div>
          </div>
          <div className="bg-slate-800 px-4 py-2 rounded-xl border border-slate-700">
            <div className="text-[10px] font-bold text-slate-500 uppercase">Overall Trend</div>
            <div className="text-xl font-bold text-blue-400 capitalize">{latest.analysis?.trend || 'Initial'}</div>
          </div>
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
        <h3 className="text-xs font-bold text-slate-400 uppercase mb-3 flex items-center">
          <svg className="w-3 h-3 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" />
          </svg>
          Patient History Summary (Gemini Generated)
        </h3>
        <p className="text-slate-300 leading-relaxed text-sm">
          {latest.analysis?.doctorSummary || 'Awaiting first analysis...'}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between text-[11px] text-slate-500 font-medium">
        <span>CareLink Assist v1.0 • No Diagnosis Provided</span>
        <button 
          onClick={() => window.print()} 
          className="hover:text-white transition-colors flex items-center"
        >
          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 012-2H9a2 2 0 01-2 2v4h10z" />
          </svg>
          Export Summary
        </button>
      </div>
    </div>
  );
};

export default DoctorSummary;
