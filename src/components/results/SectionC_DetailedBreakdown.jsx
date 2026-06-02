import { useState } from 'react';
import { fmt } from '../../utils';
import { NEW_REGIME_SLABS, OLD_REGIME_SLABS_BELOW60, OLD_REGIME_SLABS_SENIOR, OLD_REGIME_SLABS_SUPER_SENIOR } from '../../constants';

function fmtN(n) { return Number(n).toLocaleString('en-IN') }
function fmtL(n) {
  if (n >= 100000) return `${(n / 100000).toFixed(n % 100000 === 0 ? 0 : 1)}L`
  return fmtN(n)
}

function getOldSlabs(ageGroup) {
  if (ageGroup === 'superSenior') return OLD_REGIME_SLABS_SUPER_SENIOR;
  if (ageGroup === 'senior') return OLD_REGIME_SLABS_SENIOR;
  return OLD_REGIME_SLABS_BELOW60;
}

function slabLabel(prev, upTo) {
  if (prev === 0) return upTo === null ? 'All' : `0 – ${fmtL(upTo)}`
  return upTo === null ? `${fmtL(prev)}+` : `${fmtL(prev)} – ${fmtL(upTo)}`
}

function computeSlabRows(taxableIncome, slabs) {
  let prev = 0;
  return slabs.map(slab => {
    const upTo = slab.upTo || Infinity;
    const incomeInBand = Math.max(0, Math.min(taxableIncome, upTo) - prev);
    const tax = Math.round(incomeInBand * slab.rate);
    const active = incomeInBand > 0 && slab.rate > 0;
    const label = slabLabel(prev, slab.upTo);
    prev = upTo;
    return { label, rate: slab.rate, tax, active, incomeInBand };
  });
}

function SectionHeader({ step, label }) {
  return (
    <div className="flex items-center gap-2 pt-4 pb-1">
      <div className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center shrink-0">
        {step}
      </div>
      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</div>
    </div>
  );
}

function Row({ label, newVal, oldVal, deduction, dimNew }) {
  return (
    <div className="flex justify-between items-center py-1.5 text-xs">
      <div className="flex-1 py-1.5 pr-3 text-gray-600 pl-7">{label}</div>
      <div className={`w-[27%] shrink-0 text-right py-1.5 px-2 ${dimNew ? 'text-gray-300' : deduction ? 'text-green-700' : 'text-gray-700'}`}>{newVal}</div>
      <div className={`w-[27%] shrink-0 text-right py-1.5 pl-2 ${deduction ? 'text-green-700' : 'text-gray-700'}`}>{oldVal}</div>
    </div>
  );
}

function ResultRow({ label, newVal, oldVal, isWinner, final }) {
  const bg = final ? 'bg-gray-100' : 'bg-indigo-50';
  return (
    <div className={`rounded-lg flex items-center py-2.5 mt-2 mb-1 ${bg}`}>
      <div className="flex-1 pl-7 pr-3 text-xs font-semibold text-gray-700">= {label}</div>
      <div className={`w-[27%] shrink-0 text-right px-2 font-bold ${isWinner === 'new' && final ? 'text-green-700 text-sm' : 'text-gray-700 text-xs'}`}>{newVal}</div>
      <div className={`w-[27%] shrink-0 text-right pl-2 font-bold ${isWinner === 'old' && final ? 'text-green-700 text-sm' : 'text-gray-700 text-xs'}`}>{oldVal}</div>
    </div>
  );
}

function SlabTable({ label, slabRows, totalTax, isWinner }) {
  return (
    <div className={`rounded-lg border overflow-hidden flex flex-col ${isWinner ? 'border-indigo-200 bg-indigo-50/30' : 'border-gray-200 bg-gray-50/50'}`}>
      <div className="px-2.5 py-1.5 bg-white border-b border-gray-200 text-[10px] font-bold text-gray-700 flex justify-between items-center">
        {label}
        {isWinner && <svg className="w-3 h-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
      </div>
      <div className="divide-y divide-gray-100 flex-1">
        {slabRows.map((row, i) => (
          <div key={i} className={`flex items-center px-2 py-1.5 text-[10px] gap-1 ${row.active ? 'bg-indigo-50/60 text-indigo-700 font-medium' : 'text-gray-400'}`}>
            <div className="flex-1 whitespace-nowrap">{row.label}</div>
            <div className="w-8 text-center">{row.rate * 100}%</div>
            <div className="w-16 text-right">{row.tax > 0 ? fmt(row.tax) : '₹0'}</div>
          </div>
        ))}
      </div>
      <div className="px-2 py-1.5 border-t-2 border-gray-100 flex justify-between items-center bg-white mt-auto">
        <div className="text-[10px] font-bold text-gray-600">Slab Tax</div>
        <div className="text-xs font-bold text-gray-900">{fmt(totalTax)}</div>
      </div>
    </div>
  );
}

export default function SectionC_DetailedBreakdown({ results, data }) {
  const [open, setOpen] = useState(false);
  const n = results.newRegime;
  const o = results.oldRegime;
  const isNew = results.recommended === 'new';

  const newTaxAfterRebate = Math.max(0, n.slabTax - n.rebate - (n.marginalRelief || 0));
  const oldTaxAfterRebate = Math.max(0, o.slabTax - o.rebate);

  const newSlabRows = computeSlabRows(n.taxableIncome, NEW_REGIME_SLABS);
  const oldSlabRows = computeSlabRows(o.taxableIncome, getOldSlabs(data?.ageGroup));

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden mb-6 bg-white">
      <button 
        onClick={() => setOpen(!open)}
        className="w-full px-5 py-4 bg-gray-50 hover:bg-gray-100 transition-colors flex items-center justify-between"
      >
        <div className="font-semibold text-gray-800 text-sm">See detailed comparison</div>
        <svg className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="px-5 pb-5">
          <div className="flex mt-3 mb-1 text-[11px] font-bold uppercase tracking-wider">
            <div className="flex-1 pl-7"></div>
            <div className={`w-[27%] shrink-0 text-right px-2 flex items-center justify-end gap-1 ${isNew ? 'text-indigo-600' : 'text-gray-400'}`}>
              New Regime {isNew && <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
            </div>
            <div className={`w-[27%] shrink-0 text-right pl-2 flex items-center justify-end gap-1 ${!isNew ? 'text-indigo-600' : 'text-gray-400'}`}>
              Old Regime {!isNew && <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
            </div>
          </div>

          <SectionHeader step="1" label="Your total income" />
          <Row label="Gross Income" newVal={fmt(n.grossIncome)} oldVal={fmt(o.grossIncome)} />

          <SectionHeader step="2" label="Subtract deductions" />
          <Row label="Standard deduction" newVal="− ₹75,000" oldVal="− ₹50,000" deduction />
          
          {o.professionalTaxDeduction > 0 && <Row label="Professional tax" newVal="——" oldVal={`− ${fmt(o.professionalTaxDeduction)}`} deduction dimNew />}
          <Row label="HRA exemption" newVal="——" oldVal={o.hraExemption > 0 ? `− ${fmt(o.hraExemption)}` : '₹0'} deduction dimNew />
          <Row label="80C investments" newVal="——" oldVal={o.deduction80C > 0 ? `− ${fmt(o.deduction80C)}` : '₹0'} deduction dimNew />
          
          {o.deduction80D > 0 && <Row label="80D health insurance" newVal="——" oldVal={`− ${fmt(o.deduction80D)}`} deduction dimNew />}
          {o.deductionPersonalNPS > 0 && <Row label="80CCD(1B) NPS" newVal="——" oldVal={`− ${fmt(o.deductionPersonalNPS)}`} deduction dimNew />}
          {(n.employerNPSDeduction > 0 || o.employerNPSDeduction > 0) && <Row label="80CCD(2) Employer NPS" newVal={`− ${fmt(n.employerNPSDeduction)}`} oldVal={`− ${fmt(o.employerNPSDeduction)}`} deduction />}
          {o.deductionHomeLoanInterest > 0 && <Row label="24(b) Home loan interest" newVal="——" oldVal={`− ${fmt(o.deductionHomeLoanInterest)}`} deduction dimNew />}
          {o.deduction80TTA_TTB > 0 && <Row label="80TTA/TTB Bank interest" newVal="——" oldVal={`− ${fmt(o.deduction80TTA_TTB)}`} deduction dimNew />}

          <SectionHeader step="3" label="Taxable income" />
          <ResultRow label="Taxable Income" newVal={fmt(n.taxableIncome)} oldVal={fmt(o.taxableIncome)} />

          <SectionHeader step="4" label="Apply tax slabs" />
          <div className="grid grid-cols-2 gap-2 mt-2 mb-3 pl-7">
            <SlabTable label="New Slabs" slabRows={newSlabRows} totalTax={n.slabTax} isWinner={isNew} />
            <SlabTable label="Old Slabs" slabRows={oldSlabRows} totalTax={o.slabTax} isWinner={!isNew} />
          </div>

          <Row label="87A Rebate" newVal={n.rebate > 0 ? `− ${fmt(n.rebate)}` : '₹0'} oldVal={o.rebate > 0 ? `− ${fmt(o.rebate)}` : '₹0'} deduction />
          {n.marginalRelief > 0 && <Row label="Marginal relief" newVal={`− ${fmt(n.marginalRelief)}`} oldVal="——" deduction />}

          {(n.rebate > 0 || o.rebate > 0) && (
            <div className="flex justify-between items-center py-2 text-xs font-semibold">
              <div className="flex-1 pl-7 pr-3 text-gray-700">Tax after rebate</div>
              <div className={`w-[27%] shrink-0 text-right px-2 ${newTaxAfterRebate === 0 ? 'text-green-600' : 'text-gray-900'}`}>{newTaxAfterRebate === 0 ? '₹0 — no tax' : fmt(newTaxAfterRebate)}</div>
              <div className={`w-[27%] shrink-0 text-right pl-2 ${oldTaxAfterRebate === 0 ? 'text-green-600' : 'text-gray-900'}`}>{oldTaxAfterRebate === 0 ? '₹0 — no tax' : fmt(oldTaxAfterRebate)}</div>
            </div>
          )}

          <Row label="4% Health & Education Cess" newVal={`+ ${fmt(n.cess)}`} oldVal={`+ ${fmt(o.cess)}`} />
          {(newTaxAfterRebate === 0 || oldTaxAfterRebate === 0) && (
            <div className="text-xs text-gray-400 italic pl-7 py-1 mb-1">
              Cess is 4% of tax after rebate — when tax is zero, cess is also zero.
            </div>
          )}

          <ResultRow label="Total Tax Payable" newVal={fmt(n.totalTax)} oldVal={fmt(o.totalTax)} final isWinner={results.recommended} />

          <div className="text-[10px] text-gray-400 mt-4 leading-relaxed bg-gray-50 p-2.5 rounded-lg border border-gray-100">
            Green amounts (−) reduce your taxable income. Deduction caps have already been applied where relevant. "——" means that deduction is not available in that tax regime.
          </div>
        </div>
      )}
    </div>
  );
}
