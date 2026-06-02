export const STANDARD_DEDUCTION_NEW = 75000;
export const STANDARD_DEDUCTION_OLD = 50000;
export const PROF_TAX_CAP = 2500;
export const EMPLOYER_NPS_PCT_OF_BASIC = 0.14;
export const CAP_80C = 150000;
export const CAP_80CCD1B = 50000;
export const CAP_80D_SELF_BELOW60 = 25000;
export const CAP_80D_SELF_ABOVE60 = 50000;
export const CAP_80D_PARENTS_BELOW60 = 25000;
export const CAP_80D_PARENTS_ABOVE60 = 50000;
export const CAP_24B = 200000;
export const CAP_80TTA = 10000;
export const CAP_80TTB = 50000;
export const REBATE_87A_NEW_INCOME_LIMIT = 1200000;
export const REBATE_87A_NEW_MAX = 60000;
export const MARGINAL_RELIEF_THRESHOLD = 1200000;
export const REBATE_87A_OLD_INCOME_LIMIT = 500000;
export const REBATE_87A_OLD_MAX = 12500;
export const CESS_RATE = 0.04;
export const HRA_METRO_PCT = 0.50;
export const HRA_NONMETRO_PCT = 0.40;

export const NEW_REGIME_SLABS = [
  { upTo: 400000,  rate: 0.00 },
  { upTo: 800000,  rate: 0.05 },
  { upTo: 1200000, rate: 0.10 },
  { upTo: 1600000, rate: 0.15 },
  { upTo: 2000000, rate: 0.20 },
  { upTo: 2400000, rate: 0.25 },
  { upTo: null,      rate: 0.30 },
];

export const OLD_REGIME_SLABS_BELOW60 = [
  { upTo: 250000, rate: 0.00 },
  { upTo: 500000, rate: 0.05 },
  { upTo: 1000000, rate: 0.20 },
  { upTo: null, rate: 0.30 },
];
export const OLD_REGIME_SLABS_SENIOR = [
  { upTo: 300000, rate: 0.00 },
  { upTo: 500000, rate: 0.05 },
  { upTo: 1000000, rate: 0.20 },
  { upTo: null, rate: 0.30 },
];
export const OLD_REGIME_SLABS_SUPER_SENIOR = [
  { upTo: 500000, rate: 0.00 },
  { upTo: 1000000, rate: 0.20 },
  { upTo: null, rate: 0.30 },
];

export const INITIAL_STATE = {
  fy: '2025-26',
  ageGroup: null,              // 'below60' | 'senior' | 'superSenior'
  basicSalaryMonthly: '',
  takeHomeSalaryMonthly: '',
  hasBonus: null,              // boolean | null
  bonus: '',                   // annual figure (FrequencyInput handles conversion)
  hasHRA: false,
  hraMonthly: '',
  hasProfTax: false,
  professionalTax: '',         // annual, capped at 2500 in engine
  hasEmployerNPS: false,
  employerNPS: '',             // annual, capped at 14% of basic in engine
  hasOtherIncome: null,        // boolean | null
  fdInterest: '',
  savingsInterest: '',
  paysRent: null,              // boolean | null
  monthlyRent: '',
  cityType: null,              // 'metro' | 'nonMetro'
  hasHRAInSalary: null,        // boolean | null
  investments80C: {
    epf: '',
    lic: '',
    ppf: '',
    elss: '',
    tuition: '',
    homeLoanPrincipal: '',
    nsc: '',
  },
  has80CItems: [],             // array of selected 80C keys e.g. ['epf', 'ppf']
  hasPersonalNPS: null,        // boolean | null
  personalNPS: '',             // annual
  hasSelfInsurance: null,      // boolean | null
  selfInsurancePremium: '',    // annual
  hasParentInsurance: null,    // boolean | null
  parentInsurancePremium: '',  // annual
  parentsAbove60: null,        // boolean | null
  hasHomeLoan: null,           // boolean | null
  loanOwnership: null,         // 'own' | 'joint' | 'other'
  homeLoanInterest: '',        // annual
  hasTDS: null,                // boolean | null
  tdsDeducted: '',             // employer TDS for the year
  bankTDS: '',                 // bank TDS on FD interest
};
