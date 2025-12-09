import React, { useState } from 'react';
import { BettingSite, RiskLevel } from '../types';
import PillarCard from './PillarCard';
import EvidenceModal from './EvidenceModal';
import { generateAuditReport } from '../services/geminiService';
import { 
  AlertTriangle, 
  Globe, 
  CreditCard, 
  Server, 
  ShieldAlert, 
  Camera, 
  FileText, 
  Download,
  Terminal,
  BrainCircuit,
  Loader2,
  ExternalLink
} from 'lucide-react';

interface SiteDetailProps {
  site: BettingSite;
  onBack: () => void;
}

const SiteDetail: React.FC<SiteDetailProps> = ({ site, onBack }) => {
  const [activeModal, setActiveModal] = useState<{ isOpen: boolean; img: string; title: string }>({ isOpen: false, img: '', title: '' });
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  const openEvidence = (img: string, title: string) => {
    setActiveModal({ isOpen: true, img, title });
  };

  const handleGenerateReport = async () => {
    setLoadingAi(true);
    const report = await generateAuditReport(site);
    setAiReport(report);
    setLoadingAi(false);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <EvidenceModal 
        isOpen={activeModal.isOpen} 
        onClose={() => setActiveModal({ ...activeModal, isOpen: false })} 
        imageUrl={activeModal.img}
        title={activeModal.title}
      />

      {/* Header / Navigation */}
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="text-slate-400 hover:text-white transition-colors text-sm">
          &larr; Voltar para Dashboard
        </button>
        <div className="h-4 w-[1px] bg-slate-700"></div>
        <span className="text-slate-400 text-sm font-mono">CASE ID: #{site.id.toUpperCase()}</span>
      </div>

      {/* Pillar A: The Target (Identification) */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-3xl font-bold text-white tracking-tight">{site.name}</h1>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-red-500 text-white animate-pulse border border-red-400">
              {site.riskLevel} RISCO
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-700 text-slate-300 border border-slate-600">
              {site.status}
            </span>
          </div>
          <a href={site.url} target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 flex items-center gap-2 text-sm">
            <Globe size={14} />
            {site.url}
          </a>
        </div>
        
        <div className="flex gap-3">
             <button 
                onClick={handleGenerateReport}
                disabled={loadingAi}
                className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors border border-purple-500 shadow-lg shadow-purple-900/20 disabled:opacity-50"
             >
                {loadingAi ? <Loader2 className="animate-spin" size={18} /> : <BrainCircuit size={18} />}
                {loadingAi ? 'Analisando...' : 'Gerar Laudo AI'}
             </button>
             <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors border border-slate-700">
                <Download size={18} />
                Exportar PDF
             </button>
        </div>
      </div>

      {/* AI Report Section */}
      {aiReport && (
          <div className="mb-8 bg-purple-900/10 border border-purple-500/30 rounded-xl p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
              <h3 className="text-purple-400 font-semibold mb-3 flex items-center gap-2">
                  <BrainCircuit size={20} />
                  Análise de Inteligência (Gemini 2.5)
              </h3>
              <div className="prose prose-invert text-slate-300 max-w-none text-sm leading-relaxed whitespace-pre-line">
                  {aiReport}
              </div>
          </div>
      )}

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: Visual Evidence */}
        <div className="space-y-6">
            <PillarCard title="Evidência Visual (Materialidade)" icon={<Camera className="text-amber-400" />} accentColor="amber">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* General Print */}
                    <div className="group relative aspect-video bg-slate-900 rounded-lg overflow-hidden border border-slate-700 hover:border-amber-500/50 transition-colors cursor-pointer"
                         onClick={() => openEvidence(site.evidence.generalPrintUrl, "Homepage Geral")}>
                        <img 
                            src={site.evidence.generalPrintUrl} 
                            alt="Site Screenshot" 
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                        />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 transition-opacity">
                            <span className="bg-black/80 text-white px-3 py-1 rounded text-xs flex items-center gap-2">
                                <ExternalLink size={12} /> Ampliar
                            </span>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3">
                            <p className="text-xs font-medium text-slate-300">Home Page</p>
                            <p className="text-[10px] text-slate-500 font-mono">{site.evidence.timestamp}</p>
                        </div>
                    </div>

                    {/* PIX Print */}
                    <div className="group relative aspect-video bg-slate-900 rounded-lg overflow-hidden border border-slate-700 hover:border-amber-500/50 transition-colors cursor-pointer"
                        onClick={() => openEvidence(site.evidence.pixPrintUrl, "Checkout PIX")}>
                        <img 
                            src={site.evidence.pixPrintUrl} 
                            alt="Pix Screenshot" 
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                        />
                         <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 transition-opacity">
                            <span className="bg-black/80 text-white px-3 py-1 rounded text-xs flex items-center gap-2">
                                <ExternalLink size={12} /> Ampliar
                            </span>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3">
                            <p className="text-xs font-medium text-slate-300">Checkout PIX</p>
                            <p className="text-[10px] text-slate-500 font-mono">Capturado no depósito</p>
                        </div>
                    </div>
                </div>
                <div className="mt-4 p-3 bg-amber-900/10 border border-amber-900/30 rounded text-xs text-amber-200/70 flex gap-2">
                    <ShieldAlert size={16} className="shrink-0" />
                    Estas imagens comprovam a oferta pública de jogos de azar e a facilitação de pagamento via sistema bancário nacional.
                </div>
            </PillarCard>
            
            {/* Raw Data (JSON snippet) */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
                <div className="flex items-center gap-2 mb-3 text-slate-400">
                    <Terminal size={18} />
                    <span className="text-sm font-semibold">Crawler Logs</span>
                </div>
                <pre className="text-[10px] text-emerald-400 font-mono bg-black/50 p-3 rounded overflow-x-auto border border-slate-800">
                    {JSON.stringify({
                        target: site.url,
                        detected_at: site.evidence.timestamp,
                        modules: ["payment_sniffer", "dns_resolver", "screenshot"],
                        status: "SUCCESS"
                    }, null, 2)}
                </pre>
            </div>
        </div>

        {/* Right Column: Intelligence Trails */}
        <div className="space-y-6">
            
            {/* Pillar C: Financial Trail */}
            <PillarCard title="Rastro Financeiro (Follow the Money)" icon={<CreditCard className="text-red-400" />} accentColor="red">
                <div className="space-y-4">
                    <div className="p-4 bg-slate-900 rounded-lg border-l-4 border-red-500 flex flex-col gap-1">
                        <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Beneficiário Final (PIX)</span>
                        <div className="text-xl font-bold text-white tracking-wide font-mono">{site.financial.recipientName}</div>
                        <div className="text-sm text-slate-400 font-mono">DOC: {site.financial.recipientDocument}</div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-slate-900 rounded border border-slate-700">
                             <span className="text-xs text-slate-500 block mb-1">Gateway de Pagamento</span>
                             <span className="text-sm font-medium text-slate-200">{site.financial.gateway}</span>
                        </div>
                         <div className="p-3 bg-slate-900 rounded border border-slate-700">
                             <span className="text-xs text-slate-500 block mb-1">Instituição Bancária</span>
                             <span className="text-sm font-medium text-slate-200">{site.financial.bankName}</span>
                        </div>
                    </div>

                    <div className="flex items-start gap-2 text-xs text-slate-400 mt-2">
                        <AlertTriangle size={14} className="text-red-500 shrink-0 mt-0.5" />
                        <p>A identificação do beneficiário permite o bloqueio judicial de ativos e contas vinculadas ao documento {site.financial.recipientDocument}.</p>
                    </div>
                </div>
            </PillarCard>

            {/* Pillar D: Technical Trail */}
            <PillarCard title="Rastro Técnico (Infraestrutura)" icon={<Server className="text-blue-400" />} accentColor="blue">
                 <div className="space-y-4 text-sm">
                    <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                        <span className="text-slate-400">Provedor de Hospedagem</span>
                        <span className="font-mono text-blue-300">{site.technical.hostingProvider}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                        <span className="text-slate-400">Endereço IP</span>
                        <span className="font-mono text-slate-200">{site.technical.ipAddress}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                        <span className="text-slate-400">Registrar (Domínio)</span>
                        <span className="font-mono text-slate-200">{site.technical.registrar}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-slate-700/50">
                        <span className="text-slate-400">Data de Registro</span>
                        <span className="font-mono text-slate-200">{site.technical.registeredAt}</span>
                    </div>
                    
                    <div className="bg-slate-900 p-3 rounded border border-slate-700 mt-2">
                        <span className="text-xs text-slate-500 block mb-1">Nameservers (DNS)</span>
                        <div className="flex flex-wrap gap-2">
                            {site.technical.nameservers.map((ns, idx) => (
                                <span key={idx} className="px-2 py-0.5 bg-slate-800 rounded text-xs font-mono text-slate-300 border border-slate-600">
                                    {ns}
                                </span>
                            ))}
                        </div>
                    </div>

                    <button className="w-full mt-2 py-2 text-xs text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 border border-blue-500/30 rounded transition-colors flex justify-center items-center gap-2">
                        <FileText size={14} />
                        Gerar Template de Takedown (DMCA/Abuse)
                    </button>
                </div>
            </PillarCard>
        </div>
      </div>
    </div>
  );
};

export default SiteDetail;