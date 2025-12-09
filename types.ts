export enum RiskLevel {
  HIGH = 'ALTO',
  MEDIUM = 'MÉDIO',
  LOW = 'BAIXO'
}

export enum LegalStatus {
  UNREGULATED = 'NÃO REGULAMENTADA',
  SUSPICIOUS = 'SUSPEITA',
  UNDER_REVIEW = 'EM ANÁLISE'
}

export enum ComplianceStatus {
  COMPLIANT = 'CONFORME',
  WARNING = 'ATENÇÃO',
  VIOLATION = 'VIOLAÇÃO'
}

export interface Evidence {
  generalPrintUrl: string;
  pixPrintUrl: string;
  timestamp: string;
}

export interface FinancialTrail {
  gateway: string;
  recipientName: string;
  recipientDocument: string; // CNPJ/CPF
  bankName: string;
}

export interface TechnicalTrail {
  hostingProvider: string;
  ipAddress: string;
  registrar: string;
  registeredAt: string;
  nameservers: string[];
}

export interface BettingSite {
  id: string;
  name: string;
  url: string;
  riskLevel: RiskLevel;
  status: LegalStatus;
  evidence: Evidence;
  financial: FinancialTrail;
  technical: TechnicalTrail;
  notes?: string;
}

export interface ComplianceCheck {
  id: string;
  category: 'PAGAMENTOS' | 'JOGOS' | 'JOGO_RESPONSAVEL' | 'TECNICO';
  name: string;
  status: 'APROVADO' | 'REPROVADO' | 'ALERTA';
  description: string;
  timestamp: string;
}

export interface RegulatedSite {
  id: string;
  brandName: string;
  companyName: string; // Razão Social
  cnpj: string;
  status: ComplianceStatus;
  riskLevel: RiskLevel;
  lastAuditDate: string;
  licenseNumber: string;
  checks: ComplianceCheck[];
}
