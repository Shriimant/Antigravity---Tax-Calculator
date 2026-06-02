import * as C from './constants';
import { toNum, calc80CTotal } from './utils';

export function applySlabs(income, slabs) {
  if (income <= 0) return 0;
  let tax = 0, prev = 0;
  for (const { upTo, rate } of slabs) {
    if (upTo === null) { tax += (income - prev) * rate; break; }
    if (income <= upTo) { tax += (income - prev) * rate; break; }
    tax += (upTo - prev) * rate;
    prev = upTo;
  }
  return Math.round(tax);
}

export function calculateGrossIncome(data) {
  return (toNum(data.takeHomeSalaryMonthly) * 12) +
         (data.hasBonus ? toNum(data.bonus) : 0) +
         (data.hasOtherIncome ? toNum(data.fdInterest) : 0) +
         (data.hasOtherIncome ? toNum(data.savingsInterest) : 0);
}

export function calculateHRAExemption(data) {
  if (!data.paysRent || !data.hasHRA || toNum(data.hraMonthly) <= 0) return 0;
  const annualHRAReceived = toNum(data.hraMonthly) * 12;
  const annualBasic = toNum(data.basicSalaryMonthly) * 12;
  const hraPct = data.cityType === 'metro' ? C.HRA_METRO_PCT : C.HRA_NONMETRO_PCT;
  const annualRentPaid = toNum(data.monthlyRent) * 12;
  
  const condition1 = annualHRAReceived;
  const condition2 = hraPct * annualBasic;
  const condition3 = annualRentPaid - (0.10 * annualBasic);
  
  return Math.max(0, Math.min(condition1, condition2, condition3));
}

export function calculateNewRegimeTax(data) {
  const grossIncome = calculateGrossIncome(data);
  const annualBasic = toNum(data.basicSalaryMonthly) * 12;
  const employerNPS = data.hasEmployerNPS ? Math.min(toNum(data.employerNPS), C.EMPLOYER_NPS_PCT_OF_BASIC * annualBasic) : 0;
  
  const taxableIncome = Math.max(0, grossIncome - C.STANDARD_DEDUCTION_NEW - employerNPS);
  const slabTax = applySlabs(taxableIncome, C.NEW_REGIME_SLABS);
  
  const rebate = (taxableIncome <= C.REBATE_87A_NEW_INCOME_LIMIT) ? Math.min(slabTax, C.REBATE_87A_NEW_MAX) : 0;
  const taxAfterRebateRaw = slabTax - rebate;
  
  const excess = taxableIncome - C.MARGINAL_RELIEF_THRESHOLD;
  const marginalRelief = (taxableIncome > C.MARGINAL_RELIEF_THRESHOLD && rebate === 0 && taxAfterRebateRaw > excess) 
    ? taxAfterRebateRaw - excess 
    : 0;
    
  const taxAfterRebate = Math.max(0, taxAfterRebateRaw - marginalRelief);
  const cess = Math.round(taxAfterRebate * C.CESS_RATE);
  const totalTax = taxAfterRebate + cess;
  
  return {
    grossIncome,
    taxableIncome,
    standardDeduction: C.STANDARD_DEDUCTION_NEW,
    professionalTaxDeduction: 0,
    hraExemption: 0,
    deduction80C: 0,
    deduction80D: 0,
    deductionPersonalNPS: 0,
    employerNPSDeduction: employerNPS,
    deductionHomeLoanInterest: 0,
    deduction80TTA_TTB: 0,
    slabTax,
    rebate,
    marginalRelief,
    cess,
    totalTax
  };
}

export function getOldSlabs(ageGroup) {
  if (ageGroup === 'superSenior') return C.OLD_REGIME_SLABS_SUPER_SENIOR;
  if (ageGroup === 'senior') return C.OLD_REGIME_SLABS_SENIOR;
  return C.OLD_REGIME_SLABS_BELOW60;
}

export function calculateOldRegimeTax(data) {
  const grossIncome = calculateGrossIncome(data);
  const annualBasic = toNum(data.basicSalaryMonthly) * 12;
  
  const professionalTax = data.hasProfTax ? Math.min(toNum(data.professionalTax), C.PROF_TAX_CAP) : 0;
  const hraExemption = calculateHRAExemption(data);
  const deduction80C = Math.min(calc80CTotal(data), C.CAP_80C);
  
  let deduction80D = 0;
  if (data.hasSelfInsurance) {
      const capSelf = (data.ageGroup === 'senior' || data.ageGroup === 'superSenior') ? C.CAP_80D_SELF_ABOVE60 : C.CAP_80D_SELF_BELOW60;
      deduction80D += Math.min(toNum(data.selfInsurancePremium), capSelf);
  }
  if (data.hasParentInsurance) {
      const capParents = data.parentsAbove60 ? C.CAP_80D_PARENTS_ABOVE60 : C.CAP_80D_PARENTS_BELOW60;
      deduction80D += Math.min(toNum(data.parentInsurancePremium), capParents);
  }
  
  const deductionHomeLoanInterest = (data.hasHomeLoan && (data.loanOwnership === 'own' || data.loanOwnership === 'joint')) 
    ? Math.min(toNum(data.homeLoanInterest), C.CAP_24B) 
    : 0;
    
  let deduction80TTA_TTB = 0;
  if (data.hasOtherIncome) {
      if (data.ageGroup === 'senior' || data.ageGroup === 'superSenior') {
          deduction80TTA_TTB = Math.min(toNum(data.fdInterest) + toNum(data.savingsInterest), C.CAP_80TTB);
      } else {
          deduction80TTA_TTB = Math.min(toNum(data.savingsInterest), C.CAP_80TTA);
      }
  }
  
  const personalNPS = data.hasPersonalNPS ? Math.min(toNum(data.personalNPS), C.CAP_80CCD1B) : 0;
  const employerNPS = data.hasEmployerNPS ? Math.min(toNum(data.employerNPS), C.EMPLOYER_NPS_PCT_OF_BASIC * annualBasic) : 0;
  
  const totalDeductions = C.STANDARD_DEDUCTION_OLD + professionalTax + hraExemption + deduction80C + 
                          deduction80D + deductionHomeLoanInterest + deduction80TTA_TTB + personalNPS + employerNPS;
                          
  const taxableIncome = Math.max(0, grossIncome - totalDeductions);
  const slabTax = applySlabs(taxableIncome, getOldSlabs(data.ageGroup));
  
  const rebate = (data.ageGroup !== 'superSenior' && taxableIncome <= C.REBATE_87A_OLD_INCOME_LIMIT) 
    ? Math.min(slabTax, C.REBATE_87A_OLD_MAX) 
    : 0;
    
  const taxAfterRebate = Math.max(0, slabTax - rebate);
  const cess = Math.round(taxAfterRebate * C.CESS_RATE);
  const totalTax = taxAfterRebate + cess;
  
  return {
    grossIncome,
    taxableIncome,
    standardDeduction: C.STANDARD_DEDUCTION_OLD,
    professionalTaxDeduction: professionalTax,
    hraExemption,
    deduction80C,
    deduction80D,
    deductionPersonalNPS: personalNPS,
    employerNPSDeduction: employerNPS,
    deductionHomeLoanInterest,
    deduction80TTA_TTB,
    slabTax,
    rebate,
    marginalRelief: 0,
    cess,
    totalTax
  };
}

export function compareRegimes(newResult, oldResult) {
  if (newResult.totalTax <= oldResult.totalTax) {
    return { recommended: 'new', savings: oldResult.totalTax - newResult.totalTax };
  } else {
    return { recommended: 'old', savings: newResult.totalTax - oldResult.totalTax };
  }
}

export function calculateTDSPosition(totalTax, tdsDeducted) {
  if (tdsDeducted > totalTax) return { type: 'refund', amount: tdsDeducted - totalTax };
  if (tdsDeducted < totalTax) return { type: 'payable', amount: totalTax - tdsDeducted };
  return { type: 'settled', amount: 0 };
}

export function computeTax(data) {
  const newRegime = calculateNewRegimeTax(data);
  const oldRegime = calculateOldRegimeTax(data);
  const { recommended, savings } = compareRegimes(newRegime, oldRegime);
  
  const employerTDS = data.hasTDS ? toNum(data.tdsDeducted) : 0;
  const bankTDS = (data.hasOtherIncome && data.hasTDS) ? toNum(data.bankTDS) : 0;
  const totalTDS = employerTDS + bankTDS;
  
  const activeTax = recommended === 'new' ? newRegime.totalTax : oldRegime.totalTax;
  const tds = calculateTDSPosition(activeTax, totalTDS);
  
  return {
    newRegime,
    oldRegime,
    recommended,
    savings,
    tds,
    tdsDeducted: totalTDS,
    employerTDS,
    bankTDS
  };
}
