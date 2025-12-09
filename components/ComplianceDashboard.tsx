import React, { useState } from 'react';
import { MOCK_REGULATED_SITES } from '../constants';
import { ComplianceStatus, RegulatedSite } from '../types';
import { 
  ShieldCheck, 
  Search, 
  AlertTriangle, 
  FileCheck, 
  Ban, 
  Building2, 
  Calendar,
  ChevronRight,
  Filter
} from 'lucide-react';

interface ComplianceDashboardProps {
  onSelectSite: (site: RegulatedSite) => void;
}

const ComplianceDashboard: React.FC<ComplianceDashboardProps> = ({ onSelectSite }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSites = MOCK_REGULATED_SITES.filter(site => 
    site.brandName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    site.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    site.cnpj.includes(searchTerm)
  );

  return (
    <div className="animate-in fade-in duration-500">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4 border-b border-slate-800 pb-6">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="text-emerald-500" size={28} />
            <h2 className="text-3xl font-bold text-white">Painel de Conformidade</h2>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Monitoramento em tempo real de operadores licenciados conforme portarias <strong className="text-slate-200">MESP 125/2024</strong> e <strong className="text-slate-200">MESP 36/2025</strong>. 
            Este sistema verifica modalidades permitidas e previne a oferta de jogos não autorizados no mercado regulado.
          </p>
        </div>
        
        <div className="relative w-full md:w-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
              type="text" 
              placeholder="Buscar operador, razão social ou CNPJ..." 
              className="w-full md:w-80 bg-slate-900 border border-slate-700 text-white pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder:text-slate-600"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400 text-xs uppercase font-bold tracking-wider">Total Monitorado</p>
                <Building2 size={16} className="text-slate-500"/>
            </div>
            <p className="text-3xl font-bold text-white">177</p>
            <p className="text-xs text-slate-500 mt-1">Empresas licenciadas</p>
        </div>

        <div className="bg-emerald-900/10 p-4 rounded-xl border border-emerald-900/30 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
                <p className="text-emerald-400 text-xs uppercase font-bold tracking-wider">Conformes</p>
                <FileCheck size={16} className="text-emerald-500"/>
            </div>
            <p className="text-3xl font-bold text-emerald-500">175</p>
            <p className="text-xs text-emerald-500/60 mt-1">98.8% do mercado</p>
        </div>

        <div className="bg-amber-900/10 p-4 rounded-xl border border-amber-900/30 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
                <p className="text-amber-400 text-xs uppercase font-bold tracking-wider">Em Atenção</p>
                <AlertTriangle size={16} className="text-amber-500"/>
            </div>
            <p className="text-3xl font-bold text-amber-500">2</p>
            <p className="text-xs text-amber-500/60 mt-1">Irregularidades leves</p>
        </div>

        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 backdrop-blur-sm opacity-60">
            <div className="flex items-center justify-between mb-2">
                <p className="text-red-400 text-xs uppercase font-bold tracking-wider">Violações Graves</p>
                <Ban size={16} className="text-red-500"/>
            </div>
            <p className="text-3xl font-bold text-slate-300">0</p>
            <p className="text-xs text-slate-500 mt-1">Nenhuma infração crítica</p>
        </div>
      </div>

      {/* Main Table */}
      <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-xl">
        <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center bg-slate-900">
            <h3 className="font-semibold text-white flex items-center gap-2">
                <FileCheck size={18} className="text-emerald-500" />
                Status de Operadores
            </h3>
            <button className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-white px-3 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-800 transition-colors">
                <Filter size={14} />
                Filtrar Resultados
            </button>
        </div>
        
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-400">
                <thead className="bg-slate-950 text-slate-500 font-medium uppercase text-xs">
                    <tr>
                        <th className="px-6 py-4">Identidade Corporativa</th>
                        <th className="px-6 py-4">Status de Conformidade</th>
                        <th className="px-6 py-4">Risco</th>
                        <th className="px-6 py-4">Auditoria</th>
                        <th className="px-6 py-4 text-right">Ações</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                    {filteredSites.map((site) => (
                        <tr key={site.id} className="hover:bg-slate-800/50 transition-colors cursor-pointer group" onClick={() => onSelectSite(site)}>
                            <td className="px-6 py-4">
                                <div className="flex flex-col">
                                    <span className="font-bold text-white text-base">{site.brandName}</span>
                                    <span className="text-xs text-slate-400 font-mono mt-0.5">{site.companyName}</span>
                                    <span className="text-[10px] text-slate-500 font-mono">CNPJ: {site.cnpj}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                {site.status === ComplianceStatus.COMPLIANT && (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                                        {site.status}
                                    </span>
                                )}
                                {site.status === ComplianceStatus.WARNING && (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></div>
                                        {site.status}
                                    </span>
                                )}
                                {site.status === ComplianceStatus.VIOLATION && (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-red-500/10 text-red-400 border border-red-500/20">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                                        {site.status}
                                    </span>
                                )}
                            </td>
                            <td className="px-6 py-4">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                                    {site.riskLevel}
                                </span>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-2 text-xs">
                                    <Calendar size={14} className="text-slate-500"/>
                                    <div className="flex flex-col">
                                        <span className="text-slate-300">Última verificação</span>
                                        <span className="text-emerald-400 font-mono">{site.lastAuditDate}</span>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button className="text-emerald-400 hover:text-emerald-300 text-xs font-medium px-3 py-1.5 border border-emerald-500/30 rounded hover:bg-emerald-500/10 transition-colors flex items-center gap-1 ml-auto">
                                    Ver Detalhes
                                    <ChevronRight size={14} />
                                </button>
                            </td>
                        </tr>
                    ))}
                     {filteredSites.length === 0 && (
                        <tr>
                            <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                                Nenhum operador encontrado.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
        <div className="px-6 py-3 bg-slate-950 border-t border-slate-800 text-xs text-slate-500 flex justify-between items-center">
            <span>Mostrando {filteredSites.length} de {MOCK_REGULATED_SITES.length} operadores</span>
            <div className="flex gap-2">
                <span className="px-2 py-1 rounded bg-slate-900 border border-slate-800">MESP 125/2024</span>
                <span className="px-2 py-1 rounded bg-slate-900 border border-slate-800">MESP 36/2025</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ComplianceDashboard;
