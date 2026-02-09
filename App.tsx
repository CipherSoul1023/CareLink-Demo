
import React, { useState, useEffect, useCallback } from 'react';
import { TimelineEntry } from './types';
import { analyzeHealthEntry } from './services/geminiService';
import Navbar from './components/Navbar';
import UploadSection from './components/UploadSection';
import EntryCard from './components/EntryCard';
import DoctorSummary from './components/DoctorSummary';

const App: React.FC = () => {
  const [entries, setEntries] = useState<TimelineEntry[]>([]);
  const [view, setView] = useState<'patient' | 'doctor'>('patient');

  // Load from local storage for demo persistence
  useEffect(() => {
    const saved = localStorage.getItem('carelink_entries');
    if (saved) {
      try {
        setEntries(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved entries");
      }
    }

    // Check hash for doctor view simulation
    const handleHashChange = () => {
      if (window.location.hash === '#/doctor') {
        setView('doctor');
      } else {
        setView('patient');
      }
    };
    
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNewUpload = async (data: { imageUrl: string; notes: string; painLevel: number }) => {
    // Generate AI analysis
    const analysis = await analyzeHealthEntry(data, entries);
    
    const newEntry: TimelineEntry = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      imageUrl: data.imageUrl,
      notes: data.notes,
      painLevel: data.painLevel,
      analysis
    };

    const updatedEntries = [newEntry, ...entries];
    setEntries(updatedEntries);
    localStorage.setItem('carelink_entries', JSON.stringify(updatedEntries));
  };

  const handleToggleView = () => {
    const nextView = view === 'patient' ? 'doctor' : 'patient';
    window.location.hash = nextView === 'doctor' ? '/doctor' : '';
  };

  const shareLink = () => {
    const url = `${window.location.origin}${window.location.pathname}#/doctor`;
    navigator.clipboard.writeText(url);
    alert('Shareable link copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Navbar 
        view={view} 
        onToggleView={handleToggleView} 
        onShare={shareLink} 
      />

      <main className="max-w-4xl mx-auto px-4 pt-24">
        {view === 'patient' ? (
          <>
            <section className="mb-12">
              <header className="mb-8">
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Your Health Timeline</h1>
                <p className="text-slate-500 mt-2">Document changes visually to help your medical team provide better care.</p>
              </header>
              <UploadSection onUpload={handleNewUpload} />
            </section>

            <section>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-200 pb-2">
                History
              </h3>
              {entries.length === 0 ? (
                <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">No entries yet</h4>
                  <p className="text-slate-500 max-w-xs mx-auto mt-1">Start by uploading a photo of your health condition above.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {entries.map(entry => (
                    <EntryCard key={entry.id} entry={entry} isDoctorView={false} />
                  ))}
                </div>
              )}
            </section>
          </>
        ) : (
          <>
            <header className="mb-8">
              <div className="flex items-center space-x-2 text-blue-600 font-bold text-sm uppercase tracking-wider mb-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                <span>Healthcare Provider Portal</span>
              </div>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Clinical Review</h1>
              <p className="text-slate-500 mt-2">Secure, read-only view of patient-submitted visual data and pain levels.</p>
            </header>

            <DoctorSummary entries={entries} />

            <section>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 border-b border-slate-200 pb-2">
                Full Visual Record
              </h3>
              <div className="space-y-4">
                {entries.map(entry => (
                  <EntryCard key={entry.id} entry={entry} isDoctorView={true} />
                ))}
              </div>
            </section>
          </>
        )}
      </main>

      {/* Disclaimers footer */}
      <footer className="max-w-4xl mx-auto px-4 mt-20 pt-8 border-t border-slate-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-slate-400">
          <div>
            <h5 className="font-bold text-slate-500 uppercase mb-2">AI Disclaimer</h5>
            <p>CareLink analysis is generated by Artificial Intelligence for observational purposes only. These observations are not medical diagnoses, professional medical advice, or treatment plans. Always consult with a qualified healthcare professional.</p>
          </div>
          <div className="md:text-right">
             <h5 className="font-bold text-slate-500 uppercase mb-2">Efficiency Focus</h5>
             <p>Reducing manual documentation through automated summarization. CareLink helps healthcare providers save time by providing a summarized history of changes between appointments.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
