
import React from 'react';

interface NavbarProps {
  view: 'patient' | 'doctor';
  onToggleView: () => void;
  onShare: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ view, onToggleView, onShare }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-xl font-black text-slate-900 tracking-tight">CareLink</span>
        </div>

        <div className="flex items-center space-x-3">
          {view === 'patient' && (
            <button 
              onClick={onShare}
              className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all flex items-center"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              Share Link
            </button>
          )}
          <button 
            onClick={onToggleView}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all
              ${view === 'patient' 
                ? 'bg-slate-900 text-white hover:bg-slate-800' 
                : 'bg-blue-600 text-white hover:bg-blue-700'}`}
          >
            {view === 'patient' ? 'Doctor View' : 'Back to Patient View'}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
