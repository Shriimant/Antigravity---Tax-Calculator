import { useState } from 'react';
import StepWrapper from '../StepWrapper';
import NumberInput from '../NumberInput';

function InsuranceCard({ title, subtitle, cap, checked, onToggle, amount, onAmountChange, amountError, badge, children }) {
  return (
    <div className="rounded-xl border-2 overflow-hidden border-gray-200 transition-all">
      <div className={`px-4 py-3 ${checked === true ? 'bg-indigo-50 border-b-2 border-indigo-100' : 'bg-gray-50'}`}>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-5 h-5 rounded-full bg-indigo-200 text-indigo-800 flex items-center justify-center text-[10px] font-bold">
            {badge}
          </div>
          <div className="text-sm font-semibold text-gray-900">{title}</div>
        </div>
        <div className="text-xs text-gray-500 pl-7">{subtitle}</div>
      </div>
      
      <div className="px-4 py-3 bg-white border-b border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="text-sm font-semibold text-gray-700">Do you personally pay a premium for this group?</div>
        <div className="flex gap-2 w-full sm:w-auto shrink-0">
          <button
            type="button"
            onClick={() => onToggle(true)}
            className={`flex-1 sm:flex-none py-1.5 px-4 rounded-lg border text-sm font-medium transition-colors ${checked === true ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm' : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}`}
          >
            Yes, I pay
          </button>
          <button
            type="button"
            onClick={() => onToggle(false)}
            className={`flex-1 sm:flex-none py-1.5 px-4 rounded-lg border text-sm font-medium transition-colors ${checked === false ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm' : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}`}
          >
            No
          </button>
        </div>
      </div>
      
      {checked === true && (
        <div className="px-4 pb-4 pt-3 bg-indigo-50 space-y-3 reveal">
          {children}
          <NumberInput 
            id={`amount-${badge}`}
            label="How much do you pay per year?"
            value={amount}
            onChange={onAmountChange}
          />
          <div className="text-[11px] text-gray-500 mt-1">
            Tax benefit capped at ₹{cap.toLocaleString('en-IN')} per year for this group.
          </div>
          {amountError && <div className="text-xs text-red-600">{amountError}</div>}
        </div>
      )}
    </div>
  );
}

export default function S10_HealthInsurance(props) {
  const { data, update, goNext } = props;
  const [errors, setErrors] = useState({});

  const isSenior = data.ageGroup === 'senior' || data.ageGroup === 'superSenior';
  const selfCap = isSenior ? 50000 : 25000;
  const parentCap = data.parentsAbove60 ? 50000 : 25000;

  const handleNext = () => {
    const newErrors = {};
    if (data.hasSelfInsurance === null) newErrors.selfToggle = 'Required';
    if (data.hasSelfInsurance && !data.selfInsurancePremium) newErrors.selfAmount = 'Please enter your premium';
    
    if (data.hasParentInsurance === null) newErrors.parentToggle = 'Required';
    if (data.hasParentInsurance && data.parentsAbove60 === null) newErrors.parentAge = 'Please specify if parents are above 60';
    if (data.hasParentInsurance && !data.parentInsurancePremium) newErrors.parentAmount = 'Please enter your parents\' premium';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    goNext();
  };

  const handleSelfToggle = (val) => {
    update({ 
      hasSelfInsurance: val, 
      selfInsurancePremium: val ? data.selfInsurancePremium : '' 
    });
    setErrors(prev => ({ ...prev, selfToggle: undefined, selfAmount: undefined }));
  };

  const handleParentToggle = (val) => {
    update({ 
      hasParentInsurance: val, 
      parentInsurancePremium: val ? data.parentInsurancePremium : '',
      parentsAbove60: val ? data.parentsAbove60 : null
    });
    setErrors(prev => ({ ...prev, parentToggle: undefined, parentAmount: undefined, parentAge: undefined }));
  };

  return (
    <StepWrapper {...props} stepName="Health Insurance">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-sm">🏥</div>
          <div className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Health Insurance</div>
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          Do you pay for health insurance?
        </h2>
        <p className="text-sm text-gray-500">
          There are <b>two separate tax benefits</b> here — one for insuring yourself and one for insuring your parents. Answer both cards below.
          <span className="block mt-1 text-xs text-gray-400">Section 80D — old regime only</span>
        </p>

        <div className="space-y-4">
          <div>
            <InsuranceCard
              badge="1"
              title="For you, your spouse or children"
              subtitle="Any health insurance policy that covers you or your immediate family"
              cap={selfCap}
              checked={data.hasSelfInsurance}
              onToggle={handleSelfToggle}
              amount={data.selfInsurancePremium}
              onAmountChange={(val) => { update({ selfInsurancePremium: val }); setErrors(prev => ({ ...prev, selfAmount: undefined })); }}
              amountError={errors.selfAmount}
            />
            {errors.selfToggle && <div className="text-xs text-red-600 mt-1 text-right">{errors.selfToggle}</div>}
          </div>

          <div>
            <InsuranceCard
              badge="2"
              title="For your mother or father"
              subtitle="A separate policy covering your own parents (not in-laws)"
              cap={parentCap}
              checked={data.hasParentInsurance}
              onToggle={handleParentToggle}
              amount={data.parentInsurancePremium}
              onAmountChange={(val) => { update({ parentInsurancePremium: val }); setErrors(prev => ({ ...prev, parentAmount: undefined })); }}
              amountError={errors.parentAmount}
            >
              <div className="bg-white p-3 rounded-lg border border-indigo-100 mb-4">
                <div className="text-sm font-semibold text-gray-800 mb-1">How old are your parents?</div>
                <div className="text-[11px] text-gray-500 mb-2">This changes the cap — ₹50,000 if above 60, ₹25,000 if below 60.</div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => { update({ parentsAbove60: true }); setErrors(prev => ({ ...prev, parentAge: undefined })); }}
                    className={`flex-1 py-1.5 px-3 rounded-lg border text-xs font-semibold transition-colors ${data.parentsAbove60 === true ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-gray-200 bg-gray-50 text-gray-600'}`}
                  >
                    Above 60
                  </button>
                  <button
                    type="button"
                    onClick={() => { update({ parentsAbove60: false }); setErrors(prev => ({ ...prev, parentAge: undefined })); }}
                    className={`flex-1 py-1.5 px-3 rounded-lg border text-xs font-semibold transition-colors ${data.parentsAbove60 === false ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-gray-200 bg-gray-50 text-gray-600'}`}
                  >
                    Below 60
                  </button>
                </div>
                {errors.parentAge && <div className="text-xs text-red-600 mt-1">{errors.parentAge}</div>}
              </div>
            </InsuranceCard>
            {errors.parentToggle && <div className="text-xs text-red-600 mt-1 text-right">{errors.parentToggle}</div>}
          </div>
        </div>

        {data.hasSelfInsurance === false && data.hasParentInsurance === false && (
          <div className="reveal bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-800">
            No 80D deduction will be applied. Only premiums paid by you (not your employer) are eligible for tax benefits.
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
