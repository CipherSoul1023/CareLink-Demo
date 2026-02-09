
import React from 'react';
import { TimelineEntry } from '../types';

interface EntryCardProps {
  entry: TimelineEntry;
  isDoctorView?: boolean;
}

const EntryCard: React.FC<EntryCardProps> = ({ entry, isDoctorView = false }) => {
  const dateStr = new Date(entry.timestamp).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const getTrendColor = (trend?: string) => {
    switch (trend) {
      case 'improving': return 'text-emerald-600 bg-emerald-50 border-emerald-100';
      case 'worsening': return 'text-rose-600 bg-rose-50 border-rose-100';
      case 'stable': return 'text-blue-600 bg-blue-50 border-blue-100';
      default: return 'text-slate-600 bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mb-6 flex flex-col md:flex-row">
      <div className="w-full md:w-64 h-64 flex-shrink-0">
        <img 
          src={entry.imageUrl} 
          alt="Medical status" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">{dateStr}</span>
            <div className="flex items-center mt-1">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${getTrendColor(entry.analysis?.trend)}`}>
                {entry.analysis?.trend?.toUpperCase() || 'INITIAL'}
              </span>
              <span className="ml-3 text-sm text-slate-600">
                Pain Level: <span className="font-bold text-slate-900">{entry.painLevel}/10</span>
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <section>
            <h4 className="text-xs font-bold text-slate-400 uppercase mb-1">Patient Notes</h4>
            <p className="text-slate-700 leading-relaxed">{entry.notes || 'No notes provided.'}</p>
          </section>

          {entry.analysis && (
            <section className="bg-slate-50 p-4 rounded-lg border border-slate-100">
              <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">
                {isDoctorView ? 'Clinical Observation (AI)' : 'CareLink Summary'}
              </h4>
              <p className="text-slate-800 italic leading-relaxed">
                {isDoctorView ? entry.analysis.doctorSummary : entry.analysis.patientExplanation}
              </p>
              
              <div className="mt-3">
                 <h5 className="text-[10px] font-bold text-slate-400 uppercase mb-1">Visual Indicators</h5>
                 <div className="flex flex-wrap gap-2">
                   {entry.analysis.keyObservations.map((obs, idx) => (
                     <span key={idx} className="bg-white px-2 py-1 rounded border border-slate-200 text-xs text-slate-600">
                       • {obs}
                     </span>
                   ))}
                 </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};

export default EntryCard;
