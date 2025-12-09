import React from 'react';
import { RegulatedSite, ComplianceStatus } from '../types';
import { 
  ShieldCheck, 
  Building2, 
  FileText, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle,
  CreditCard,
  Gamepad2,
  UserCheck,
  Server,
  ArrowLeft,
  Download
} from 'lucide-react';

interface RegulatedSiteDetailProps {
  site: RegulatedSite;
  onBack: () => void;
}

const RegulatedSiteDetail: React.FC<RegulatedSiteDetailProps> = ({ site, onBack }) => {

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'APROVADO': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      case 'REPROVADO': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'ALERTA': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      default: return 'text-slate-500';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch(category) {
        case 'PAGAMENTOS': return <CreditCard size={18} />;
        case 'JOGOS': return <Gamepad2 size={18} />;
        case 'JOGO_RESPONSAVEL': return <UserCheck size={18} />;
        case 'TECNICO': return <Server size={18} />;
        default: return <FileText size={18} />;
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
      
      {/* Header Navigation */}
      <div className="flex items-center gap-4 mb-6">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm px-3 py-2 rounded-lg hover:bg-slate-800">
          <ArrowLeft size={16} />
          Voltar para Lista
        </button>
        <div className="h-4 w-[1px] bg-slate-700"></div>
        <span className="text-emerald-500 text-sm font-semibold tracking-wider flex items-center gap-2">
            <ShieldCheck size={14} />
            AUDITORIA DE CONFORMIDADE
        </span>
      </div>

      {/* Main Header Card */}
      <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 mb-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
            <Building2 size={150} />
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative z-10 gap-6">
            <div>
                <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold text-white">{site.brandName}</h1>
                    {site.status === ComplianceStatus.COMPLIANT && (
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white shadow shadow-emerald-500/20">
                            100% CONFORME
                        </span>
                    )}
                    {site.status === ComplianceStatus.WARNING && (
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-black">
                            REQUER ATENÇÃO
                        </span>
                    )}
                </div>
                <div className="flex flex-col gap-1 text-slate-400 text-sm">
                    <span className="flex items-center gap-2">
                        <Building2 size={14} />
                        {site.companyName}
                    </span>
                    <span className="flex items-center gap-2 font-mono text-slate-500">
                        <FileText size={14} />
                        CNPJ: {site.cnpj}
                    </span>
                </div>
            </div>

            <div className="flex flex-col items-end gap-3">
                <div className="text-right">
                    <p className="text-xs text-slate-500 uppercase font-semibold">Licença Operacional</p>
                    <p className="text-xl font-mono text-white tracking-tight">{site.licenseNumber}</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg text-sm transition-colors">
                    <Download size={16} />
                    Relatório Completo (PDF)
                </button>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Compliance Matrix (Left - 2/3 width) */}
        <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
                    <h3 className="font-semibold text-white flex items-center gap-2">
                        <CheckCircle2 size={18} className="text-emerald-500" />
                        Matriz de Verificação Regulatória
                    </h3>
                    <span className="text-xs text-slate-500">Última varredura: {site.lastAuditDate}</span>
                </div>
                
                <div className="divide-y divide-slate-800">
                    {site.checks.map((check) => (
                        <div key={check.id} className="p-5 hover:bg-slate-800/30 transition-colors">
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex items-start gap-4">
                                    <div className={`p-2 rounded-lg bg-slate-800 text-slate-400`}>
                                        {getCategoryIcon(check.category)}
                                    </div>
                                    <div>
                                        <h4 className="text-white font-medium mb-1">{check.name}</h4>
                                        <p className="text-sm text-slate-400 leading-relaxed">{check.description}</p>
                                        <div className="flex items-center gap-2 mt-2 text-xs text-slate-500">
                                            <span className="font-mono bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">{check.category}</span>
                                            <span>•</span>
                                            <span>Verificado em: {check.timestamp}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className={`px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${getStatusColor(check.status)}`}>
                                    {check.status === 'APROVADO' && <CheckCircle2 size={12} />}
                                    {check.status === 'REPROVADO' && <XCircle size={12} />}
                                    {check.status === 'ALERTA' && <AlertTriangle size={12} />}
                                    {check.status}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Info Sidebar (Right - 1/3 width) */}
        <div className="space-y-6">
            {/* Risk Score */}
            <div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
                <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Pontuação de Risco</h3>
                <div className="flex items-center justify-center py-4">
                    <div className="relative h-32 w-32 flex items-center justify-center">
                        <svg className="h-full w-full rotate-[-90deg]" viewBox="0 0 36 36">
                            <path
                                className="text-slate-800"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                            />
                            <path
                                className={`${site.status === ComplianceStatus.COMPLIANT ? 'text-emerald-500' : 'text-amber-500'}`}
                                strokeDasharray={`${site.status === ComplianceStatus.COMPLIANT ? '98, 100' : '85, 100'}`}
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                            />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                            <span className="text-3xl font-bold text-white">
                                {site.status === ComplianceStatus.COMPLIANT ? '98' : '85'}
                            </span>
                            <span className="text-[10px] text-slate-500 uppercase">Score</span>
                        </div>
                    </div>
                </div>
                <div className="text-center">
                    <p className="text-sm text-slate-300">
                        Classificação: <strong className="text-white">{site.riskLevel}</strong>
                    </p>
                    <p className="text-xs text-slate-500 mt-1">Baseado em histórico de 30 dias</p>
                </div>
            </div>

            {/* Audit History */}
            <div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
                <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider flex items-center gap-2">
                    <Calendar size={16} />
                    Histórico de Auditoria
                </h3>
                <ul className="space-y-4 relative before:absolute before:left-[17px] before:top-2 before:h-full before:w-[1px] before:bg-slate-800">
                    <li className="relative pl-8">
                        <div className="absolute left-3 top-1.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-slate-900"></div>
                        <p className="text-sm text-white font-medium">Auditoria Automática</p>
                        <p className="text-xs text-slate-500">02 Dez 2025 • 10:15</p>
                        <span className="inline-block mt-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Sem irregularidades</span>
                    </li>
                    <li className="relative pl-8">
                        <div className="absolute left-3 top-1.5 w-2.5 h-2.5 rounded-full bg-slate-600 border-2 border-slate-900"></div>
                        <p className="text-sm text-slate-300">Varredura de Domínios</p>
                        <p className="text-xs text-slate-500">01 Dez 2025 • 08:30</p>
                    </li>
                    <li className="relative pl-8">
                        <div className="absolute left-3 top-1.5 w-2.5 h-2.5 rounded-full bg-slate-600 border-2 border-slate-900"></div>
                        <p className="text-sm text-slate-300">Verificação de Pagamentos</p>
                        <p className="text-xs text-slate-500">30 Nov 2025 • 14:00</p>
                    </li>
                </ul>
            </div>
        </div>
      </div>
    </div>
  );
};

export default RegulatedSiteDetail;
