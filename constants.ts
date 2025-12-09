import { BettingSite, RiskLevel, LegalStatus, RegulatedSite, ComplianceStatus } from './types';

// Using picsum for realistic looking placeholders, but stylized in the app
export const MOCK_SITES: BettingSite[] = [
  {
    id: "site_001",
    name: "TremBet",
    url: "https://trembet.io",
    riskLevel: RiskLevel.HIGH,
    status: LegalStatus.UNREGULATED,
    evidence: {
      generalPrintUrl: "https://picsum.photos/seed/gambling1/800/450",
      pixPrintUrl: "https://picsum.photos/seed/pix1/800/450",
      timestamp: "2023-10-27 14:32:05 UTC"
    },
    financial: {
      gateway: "AZ Pagamentos Ltda",
      recipientName: "TREM SERVICOS DIGITAIS LTDA",
      recipientDocument: "45.123.0001/99",
      bankName: "Banco Genérico S.A."
    },
    technical: {
      hostingProvider: "AWS (Amazon Data Services)",
      ipAddress: "54.233.102.44",
      registrar: "NameCheap, Inc.",
      registeredAt: "2023-09-01",
      nameservers: ["ns1.cloudflare.com", "ns2.cloudflare.com"]
    }
  },
  {
    id: "site_002",
    name: "0lhfh22 Cassino",
    url: "https://0lhfh22.com",
    riskLevel: RiskLevel.HIGH,
    status: LegalStatus.UNREGULATED,
    evidence: {
      generalPrintUrl: "https://picsum.photos/seed/casino2/800/450",
      pixPrintUrl: "https://picsum.photos/seed/pix2/800/450",
      timestamp: "2023-10-28 09:15:22 UTC"
    },
    financial: {
      gateway: "FastPay Solutions",
      recipientName: "JOAO DA SILVA INTERMEDIACOES",
      recipientDocument: "12.345.678/0001-90",
      bankName: "PagSeguro Internet S.A."
    },
    technical: {
      hostingProvider: "Cloudflare, Inc.",
      ipAddress: "104.21.55.2",
      registrar: "GoDaddy.com, LLC",
      registeredAt: "2023-10-15",
      nameservers: ["bob.ns.cloudflare.com", "lola.ns.cloudflare.com"]
    }
  },
   {
    id: "site_003",
    name: "FortuneTiger Win",
    url: "https://fortunetiger.win.xyz",
    riskLevel: RiskLevel.MEDIUM,
    status: LegalStatus.SUSPICIOUS,
    evidence: {
      generalPrintUrl: "https://picsum.photos/seed/slots/800/450",
      pixPrintUrl: "https://picsum.photos/seed/qr/800/450",
      timestamp: "2023-10-26 18:45:00 UTC"
    },
    financial: {
      gateway: "CashOut Express",
      recipientName: "TECH VENTURES PAYMENT",
      recipientDocument: "98.765.432/0001-11",
      bankName: "Stark Bank S.A."
    },
    technical: {
      hostingProvider: "DigitalOcean, LLC",
      ipAddress: "159.203.12.55",
      registrar: "NameSilo, LLC",
      registeredAt: "2023-08-20",
      nameservers: ["ns1.digitalocean.com", "ns2.digitalocean.com"]
    }
  }
];

const COMMON_CHECKS = [
    {
        id: "chk_001",
        category: "PAGAMENTOS",
        name: "Bloqueio de Cartão de Crédito",
        status: "APROVADO",
        description: "Sistema recusou corretamente tentativa de depósito via cartão de crédito (Portaria SPA/MF 615).",
        timestamp: "02/12/2025 10:15:00"
    },
    {
        id: "chk_002",
        category: "JOGOS",
        name: "Certificação de Slot Games",
        status: "APROVADO",
        description: "Todos os jogos listados na home possuem hash de certificação GLI-19 válido.",
        timestamp: "02/12/2025 10:16:30"
    },
    {
        id: "chk_003",
        category: "JOGO_RESPONSAVEL",
        name: "Limites de Depósito",
        status: "APROVADO",
        description: "Opção de auto-exclusão e limites diários visíveis e funcionais.",
        timestamp: "02/12/2025 10:18:00"
    },
    {
        id: "chk_004",
        category: "TECNICO",
        name: "Domínio .bet.br",
        status: "APROVADO",
        description: "Site operando sob domínio oficial .bet.br conforme exigência regulatória.",
        timestamp: "02/12/2025 10:14:00"
    }
] as const;

export const MOCK_REGULATED_SITES: RegulatedSite[] = [
  {
    id: "reg_001",
    brandName: "Betano",
    companyName: "KAIZEN GAMING BRASIL LTDA",
    cnpj: "43.345.678/0001-23",
    status: ComplianceStatus.COMPLIANT,
    riskLevel: RiskLevel.LOW,
    lastAuditDate: "02/12/2025",
    licenseNumber: "SPA/MF Nº 001",
    checks: [...COMMON_CHECKS]
  },
  {
    id: "reg_002",
    brandName: "Superbet",
    companyName: "SB BRASIL TECNOLOGIA LTDA",
    cnpj: "51.111.222/0001-34",
    status: ComplianceStatus.COMPLIANT,
    riskLevel: RiskLevel.LOW,
    lastAuditDate: "02/12/2025",
    licenseNumber: "SPA/MF Nº 002",
    checks: [...COMMON_CHECKS]
  },
  {
    id: "reg_003",
    brandName: "Sportingbet",
    companyName: "ENTAIN BRASIL LTDA",
    cnpj: "33.999.888/0001-55",
    status: ComplianceStatus.WARNING,
    riskLevel: RiskLevel.LOW,
    lastAuditDate: "01/12/2025",
    licenseNumber: "SPA/MF Nº 005",
    checks: [
        {
            id: "chk_001",
            category: "PAGAMENTOS",
            name: "Bloqueio de Cartão de Crédito",
            status: "ALERTA",
            description: "Detectada tentativa de checkout via intermediário que pode permitir crédito indireto.",
            timestamp: "01/12/2025 14:20:00"
        },
        COMMON_CHECKS[1],
        COMMON_CHECKS[2],
        COMMON_CHECKS[3]
    ]
  },
  {
    id: "reg_004",
    brandName: "Bet365",
    companyName: "HILLSIDE BRASIL ENTRETENIMENTO",
    cnpj: "40.777.666/0001-12",
    status: ComplianceStatus.COMPLIANT,
    riskLevel: RiskLevel.LOW,
    lastAuditDate: "02/12/2025",
    licenseNumber: "SPA/MF Nº 008",
    checks: [...COMMON_CHECKS]
  }
];
