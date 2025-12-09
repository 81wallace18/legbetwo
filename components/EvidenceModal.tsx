import React from 'react';
import { X, ExternalLink } from 'lucide-react';

interface EvidenceModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  title: string;
}

const EvidenceModal: React.FC<EvidenceModalProps> = ({ isOpen, onClose, imageUrl, title }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-5xl bg-slate-900 rounded-xl border border-slate-700 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center p-4 border-b border-slate-700 bg-slate-800">
          <h3 className="text-xl font-semibold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            Evidência: {title}
          </h3>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors">
                <ExternalLink size={20} />
            </button>
            <button 
                onClick={onClose}
                className="p-2 hover:bg-red-500/20 hover:text-red-500 rounded-lg text-slate-400 transition-colors"
            >
                <X size={20} />
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-auto bg-black p-4 flex justify-center">
             <img src={imageUrl} alt={title} className="max-w-full h-auto object-contain rounded-sm border border-slate-800" />
        </div>
        <div className="p-3 bg-slate-800 border-t border-slate-700 text-xs text-slate-400 flex justify-between">
            <span>Hash: sha256-8a9d8f...</span>
            <span>Carimbo de tempo: {new Date().toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default EvidenceModal;
