import React, { useState } from 'react';
import { MOCK_SITES } from './constants';
import SiteDetail from './components/SiteDetail';
import ComplianceDashboard from './components/ComplianceDashboard';
import RegulatedSiteDetail from './components/RegulatedSiteDetail';
import { BettingSite, RiskLevel, RegulatedSite } from './types';
import { 
  LayoutDashboard, 
  Search, 
  AlertOctagon, 
  ShieldCheck, 
  Settings, 
  Menu,
  ChevronRight
} from 'lucide-react';

type ViewMode = 'illegal' | 'regulated';

const App: React.FC = () => {
  const [selectedSite, setSelectedSite] = useState<BettingSite | null>(null);
  const [selectedRegulatedSite, setSelectedRegulatedSite] = useState<RegulatedSite | null>(null);
  const [currentView, setCurrentView] = useState<ViewMode>('illegal');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSites = MOCK_SITES.filter(site => 
    site.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    site.url.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBackToDashboard = () => {
    setSelectedSite(null);
    setSelectedRegulatedSite(null);
  };

  const renderContent = () => {
    // 1. Show Illegal Site Details
    if (selectedSite) {
      return <SiteDetail site={selectedSite} onBack={handleBackToDashboard} />;
    }

    // 2. Show Regulated Site Details
    if (selectedRegulatedSite) {
      return <RegulatedSiteDetail site={selectedRegulatedSite} onBack={handleBackToDashboard} />;
    }

    // 3. Show Regulated Market Dashboard
    if (currentView === 'regulated') {
      return <ComplianceDashboard onSelectSite={setSelectedRegulatedSite} />;
    }

    // 4. Default: Illegal/Unregulated Dashboard
    return (
      <div className="animate-in fade-in duration-500">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
            <div>
                <h2 className="text-3xl font-bold text-white mb-2">Painel de Infrações</h2>
                <p className="text-slate-400">Detectando e catalogando operações de apostas ilegais em tempo real.</p>
            </div>
            <div className="relative w-full md:w-auto">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                    type="text" 
                    placeholder="Buscar por nome ou URL..." 
                    className="w-full md:w-64 bg-slate-900 border border-slate-700 text-white pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-slate-600"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 backdrop-blur-sm">
                <p className="text-slate-400 text-xs uppercase font-bold tracking-wider">Total Detectado</p>
                <p className="text-2xl font-bold text-white mt-1">1,248</p>
            </div>
            <div className="bg-red-900/10 p-4 rounded-xl border border-red-900/30 backdrop-blur-sm">
                <p className="text-red-400 text-xs uppercase font-bold tracking-wider">Alto Risco</p>
                <p className="text-2xl font-bold text-red-500 mt-1">86</p>
            </div>
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 backdrop-blur-sm">
                <p className="text-slate-400 text-xs uppercase font-bold tracking-wider">Hosts Identificados</p>
                <p className="text-2xl font-bold text-white mt-1">14</p>
            </div>
            <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 backdrop-blur-sm">
                <p className="text-slate-400 text-xs uppercase font-bold tracking-wider">Valor Estimado (Diário)</p>
                <p className="text-2xl font-bold text-emerald-400 mt-1">R$ 4.2M</p>
            </div>
        </div>

        <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-xl">
            <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center">
                <h3 className="font-semibold text-white">Últimas Detecções (Mercado Ilegal)</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-400">
                    <thead className="bg-slate-950 text-slate-500 font-medium uppercase text-xs">
                        <tr>
                            <th className="px-6 py-3">Alvo</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Risco</th>
                            <th className="px-6 py-3">Infraestrutura</th>
                            <th className="px-6 py-3 text-right">Ação</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                        {filteredSites.map((site) => (
                            <tr key={site.id} className="hover:bg-slate-800/50 transition-colors cursor-pointer group" onClick={() => setSelectedSite(site)}>
                                <td className="px-6 py-4">
                                    <div className="flex flex-col">
                                        <span className="font-medium text-white text-base">{site.name}</span>
                                        <span className="text-xs text-slate-500">{site.url}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                                        {site.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${site.riskLevel === RiskLevel.HIGH ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'}`}>
                                        {site.riskLevel}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-xs">
                                        <div className="text-slate-300">{site.technical.hostingProvider}</div>
                                        <div className="text-slate-500">{site.financial.gateway}</div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-blue-400 hover:text-white transition-colors group-hover:translate-x-1 duration-300">
                                        <ChevronRight size={20} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {filteredSites.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                                    Nenhum site encontrado com os termos pesquisados.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col md:flex-row font-sans">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 border-r border-slate-800 flex-shrink-0 flex flex-col h-screen sticky top-0">
        <div className="p-6 border-b border-slate-800 flex items-center gap-2">
            <div className="bg-red-600 p-1.5 rounded">
                <AlertOctagon className="text-white" size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">LegBet</h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          <button 
            onClick={() => {
              setSelectedSite(null);
              setSelectedRegulatedSite(null);
              setCurrentView('illegal');
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${currentView === 'illegal' && !selectedSite && !selectedRegulatedSite ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}
          >
            <LayoutDashboard size={18} />
            Monitoramento
          </button>
          
          <button 
             onClick={() => {
              setSelectedSite(null);
              setSelectedRegulatedSite(null);
              setCurrentView('regulated');
             }}
             className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${currentView === 'regulated' && !selectedRegulatedSite ? 'bg-emerald-900/20 text-emerald-400 border border-emerald-900/30' : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'}`}
          >
            <ShieldCheck size={18} />
            Sites Regulados
          </button>
          
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-slate-800/50 hover:text-white text-sm font-medium transition-colors">
            <Settings size={18} />
            Configurações
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
            <div className="bg-slate-800/50 rounded-lg p-3">
                <p className="text-xs text-slate-400">Status do Crawler</p>
                <div className="flex items-center gap-2 mt-1">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span className="text-xs font-semibold text-emerald-400">ATIVO: Varrendo .io</span>
                </div>
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-screen bg-gradient-to-br from-slate-950 to-slate-900">
        
        {/* Top Header Mobile */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900">
             <div className="flex items-center gap-2">
                <div className="bg-red-600 p-1.5 rounded">
                    <AlertOctagon className="text-white" size={18} />
                </div>
                <h1 className="text-lg font-bold text-white">LegBet</h1>
            </div>
            <button className="text-slate-400"><Menu /></button>
        </div>

        <div className="max-w-7xl mx-auto p-4 md:p-8">
            {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
