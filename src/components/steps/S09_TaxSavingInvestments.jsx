import { useState } from 'react';
import StepWrapper from '../StepWrapper';
import NumberInput from '../NumberInput';
import ConfusedLink from '../ConfusedLink';
import { CAP_80C } from '../../constants';

const INVESTMENT_ITEMS = [
  { key: 'epf', label: 'EPF — money deducted from my salary every month', emoji: '💼', tag: '80C', description: 'Employee Provident Fund. Your employer deducts ~12% of your basic pay every month...' },
  { key: 'lic', label: 'LIC or other life insurance premiums', emoji: '🛡️', tag: '80C', description: 'Premiums you personally pay for a term plan, endowment plan, or any life insurance policy...' },
  { key: 'ppf', label: 'PPF — Public Provident Fund', emoji: '📮', tag: '80C', description: 'A government savings scheme with a 15-year lock-in...' },
  { key: 'elss', label: 'ELSS — Tax saving mutual funds (SIP)', emoji: '📈', tag: '80C', description: 'Equity Linked Savings Scheme. A type of mutual fund with a 3-year lock-in...' },
  { key: 'tuition', label: "Children's school or college tuition fees", emoji: '🎓', tag: '80C', description: 'Tuition fees you paid for up to 2 children...' },
  { key: 'homeLoanPrincipal', label: 'Home loan — principal repayment', emoji: '🏡', tag: '80C', description: 'The principal portion of your home loan EMI...' },
  { key: 'nsc', label: 'NSC or Post Office time deposit', emoji: '📬', tag: '80C', description: 'National Savings Certificate (NSC) or Post Office Fixed Deposits (5-year)...' }
];

const FREQ_DEFAULTS = { epf: 'monthly', elss: 'monthly', homeLoanPrincipal: 'monthly', ppf: 'annual', lic: 'annual' };

function FreqToggle({ freq, onChange }) {
  return (
    <div className="inline-flex rounded-lg border border-indigo-200 overflow-hidden bg-indigo-50/50 p-0.5 gap-0.5">
      <button 
        onClick={() => onChange('monthly')} 
        className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${freq === 'monthly' ? 'bg-white text-indigo-700 shadow-sm' : 'text-indigo-400 hover:text-indigo-600'}`}
      >
        Per month
      </button>
      <button 
        onClick={() => onChange('annual')} 
        className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${freq === 'annual' ? 'bg-white text-indigo-700 shadow-sm' : 'text-indigo-400 hover:text-indigo-600'}`}
      >
        Per year
      </button>
    </div>
  );
}

export default function S09_TaxSavingInvestments(props) {
  const { data, update, goNext, goBack } = props;
  const [errors, setErrors] = useState({});
  const [frequencies, setFrequencies] = useState(() => {
    const init = {};
    INVESTMENT_ITEMS.forEach(({ key }) => { init[key] = FREQ_DEFAULTS[key] || 'annual'; });
    return init;
  });
  const [npsFreq, setNpsFreq] = useState('annual');

  const handleNext = () => {
    const newErrors = {};
    
    data.has80CItems.forEach(key => {
      if (!data.investments80C[key]) newErrors[key] = 'Please enter an amount';
    });

    if (data.hasPersonalNPS === null) newErrors.hasPersonalNPS = 'Please specify if you invest in NPS';
    if (data.hasPersonalNPS && !data.personalNPS) newErrors.personalNPS = 'Please enter your NPS investment';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    goNext();
  };

  const handleBack = () => {
    if (data.paysRent === false) props.skipTo(7);
    else goBack();
  };

  const toggleItem = (key) => {
    const isChecked = data.has80CItems.includes(key);
    let newItems = isChecked ? data.has80CItems.filter(k => k !== key) : [...data.has80CItems, key];
    
    const newInvestments = { ...data.investments80C };
    if (isChecked) newInvestments[key] = ''; // clear amount if unchecked
    
    update({ has80CItems: newItems, investments80C: newInvestments });
    setErrors(prev => ({ ...prev, [key]: undefined }));
  };

  const handleItemChange = (key, val) => {
    const num = Number(val) || 0;
    const isMonthly = frequencies[key] === 'monthly';
    const annualVal = isMonthly ? String(num * 12) : val;
    
    update({ investments80C: { ...data.investments80C, [key]: annualVal } });
    setErrors(prev => ({ ...prev, [key]: undefined }));
  };

  const displayVal = (key) => {
    const stored = Number(data.investments80C[key]) || 0;
    if (!stored) return '';
    return frequencies[key] === 'monthly' ? String(Math.round(stored / 12)) : String(stored);
  };

  const handleNpsChange = (val) => {
    const num = Number(val) || 0;
    const isMonthly = npsFreq === 'monthly';
    const annualVal = isMonthly ? String(num * 12) : val;
    update({ personalNPS: annualVal });
    setErrors(prev => ({ ...prev, personalNPS: undefined }));
  };

  const npsDisplayVal = () => {
    const stored = Number(data.personalNPS) || 0;
    if (!stored) return '';
    return npsFreq === 'monthly' ? String(Math.round(stored / 12)) : String(stored);
  };

  // calculate 80C total
  const total80C = data.has80CItems.reduce((sum, key) => sum + (Number(data.investments80C[key]) || 0), 0);
  const cappedTotal = Math.min(total80C, CAP_80C);
  const remaining = CAP_80C - total80C;

  return (
    <StepWrapper {...props} goBack={handleBack} stepName="Investments">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-sm">📊</div>
          <div className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Tax Saving Investments</div>
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          Do you make any of these investments?
        </h2>
        <p className="text-sm text-gray-500">
          These reduce your tax under the old regime only. Tick all that apply. <ConfusedLink label="What are these?" />
        </p>

        <div className="space-y-4">
          {INVESTMENT_ITEMS.map(({ key, label, emoji, tag, description }) => {
            const isChecked = data.has80CItems.includes(key);
            const hasFreq = !!FREQ_DEFAULTS[key];
            
            return (
              <div key={key} className={`rounded-xl border-2 transition-all overflow-hidden ${isChecked ? 'border-indigo-600 bg-white' : 'border-gray-200 bg-white hover:border-indigo-300'}`}>
                <label className="flex items-start gap-3 p-4 cursor-pointer">
                  <div className="flex items-center justify-center pt-0.5">
                    <input 
                      type="checkbox" 
                      checked={isChecked}
                      onChange={() => toggleItem(key)}
                      className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded cursor-pointer"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{emoji}</span>
                        <span className={`text-sm font-bold ${isChecked ? 'text-indigo-900' : 'text-gray-900'}`}>
                          {label}
                        </span>
                      </div>
                      <div className="text-[10px] font-semibold text-gray-500 bg-gray-100 border border-gray-200 rounded-md px-2 py-0.5">
                        {tag}
                      </div>
                    </div>
                    <div className={`text-xs mt-1.5 ${isChecked ? 'text-gray-600' : 'text-gray-500'}`}>
                      {description}
                    </div>
                  </div>
                </label>
                
                {isChecked && (
                  <div className="px-3 pb-3 bg-indigo-50 border-t border-indigo-100 reveal pt-3 space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="text-xs text-indigo-600 font-medium">
                        {hasFreq ? "How are you entering this?" : "Enter the annual total."}
                      </div>
                      {hasFreq && (
                        <FreqToggle 
                          freq={frequencies[key]} 
                          onChange={(f) => setFrequencies(prev => ({ ...prev, [key]: f }))} 
                        />
                      )}
                    </div>
                    <NumberInput 
                      id={`input-${key}`}
                      label={hasFreq ? (frequencies[key] === 'monthly' ? "Amount per month" : "Amount per year") : "Amount per year"}
                      value={displayVal(key)}
                      onChange={(val) => handleItemChange(key, val)}
                    />
                    {hasFreq && frequencies[key] === 'monthly' && Number(data.investments80C[key]) > 0 && (
                      <div className="text-xs text-indigo-600 mt-1">
                        = ₹{Number(data.investments80C[key]).toLocaleString('en-IN')} per year (what we use for tax calculation)
                      </div>
                    )}
                    {errors[key] && <div className="text-xs text-red-600">{errors[key]}</div>}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {data.has80CItems.length > 0 && (
          <div className="reveal p-4 bg-white border-2 border-gray-200 rounded-xl space-y-2">
            <div className="flex justify-between text-sm font-bold">
              <span>Your 80C total</span>
              <span className={cappedTotal === CAP_80C ? 'text-green-600' : 'text-gray-900'}>
                ₹{cappedTotal.toLocaleString('en-IN')} / ₹1,50,000
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
              <div 
                className={`h-full transition-all duration-300 ${cappedTotal === CAP_80C ? 'bg-green-500' : 'bg-indigo-600'}`}
                style={{ width: `${Math.min(100, (total80C / CAP_80C) * 100)}%` }}
              ></div>
            </div>
            {cappedTotal === CAP_80C ? (
              <div className="text-xs text-green-700 font-medium">You've hit the ₹1,50,000 cap! Additional 80C investments won't reduce your tax further.</div>
            ) : (
              <div className="text-xs text-gray-500">₹{remaining.toLocaleString('en-IN')} more can still earn a tax benefit.</div>
            )}
          </div>
        )}

        <div className="pt-2 border-t border-gray-100">
          <div className="text-sm font-semibold text-gray-800 mb-1">Do you personally invest in NPS?</div>
          <div className="text-xs text-gray-500 mb-3">NPS = National Pension System. A government retirement scheme...</div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => { update({ hasPersonalNPS: true }); setErrors(prev => ({ ...prev, hasPersonalNPS: undefined })); }}
              className={`flex-1 py-2 px-4 rounded-xl border-2 font-semibold transition-colors text-sm ${data.hasPersonalNPS === true ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => { update({ hasPersonalNPS: false }); setErrors(prev => ({ ...prev, hasPersonalNPS: undefined })); }}
              className={`flex-1 py-2 px-4 rounded-xl border-2 font-semibold transition-colors text-sm ${data.hasPersonalNPS === false ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}
            >
              No
            </button>
          </div>
          {errors.hasPersonalNPS && <div className="text-xs text-red-600 mt-1">{errors.hasPersonalNPS}</div>}
        </div>

        {data.hasPersonalNPS === true && (
          <div className="reveal space-y-3 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
            <div className="flex justify-between items-center">
              <div className="text-xs text-indigo-600 font-medium">How are you entering this?</div>
              <FreqToggle freq={npsFreq} onChange={setNpsFreq} />
            </div>
            <NumberInput 
              id="personalNPS"
              label={npsFreq === 'monthly' ? "Amount per month" : "Amount per year"}
              value={npsDisplayVal()}
              onChange={handleNpsChange}
            />
            {npsFreq === 'monthly' && Number(data.personalNPS) > 0 && (
              <div className="text-xs text-indigo-600">
                = ₹{Number(data.personalNPS).toLocaleString('en-IN')} per year
              </div>
            )}
            <div className="text-[11px] text-gray-500 mt-1">Capped at ₹50,000 for deduction. Any extra doesn't reduce tax further.</div>
            {errors.personalNPS && <div className="text-xs text-red-600 mt-1">{errors.personalNPS}</div>}
          </div>
        )}

        <div className="pt-4 border-t border-gray-100">
          <button 
            onClick={handleNext}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 active:from-indigo-800 active:to-purple-800 text-white font-bold py-3 px-6 rounded-xl text-sm transition-all shadow-md shadow-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 flex justify-between items-center"
          >
            Continue <span>→</span>
          </button>
        </div>
      </div>
    </StepWrapper>
  );
}
