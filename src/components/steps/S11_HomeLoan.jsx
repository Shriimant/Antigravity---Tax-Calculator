import { useState } from 'react';
import StepWrapper from '../StepWrapper';
import NumberInput from '../NumberInput';

const OWNERSHIP_OPTIONS = [
  { value: 'own', label: 'In my name only' },
  { value: 'joint', label: 'Joint with spouse or co-borrower' },
  { value: 'other', label: "In someone else's name" }
];

export default function S11_HomeLoan(props) {
  const { data, update, goNext } = props;
  const [errors, setErrors] = useState({});

  const handleNext = () => {
    const newErrors = {};
    if (data.hasHomeLoan === null) newErrors.hasHomeLoan = 'Required';
    
    if (data.hasHomeLoan) {
      if (!data.loanOwnership) newErrors.loanOwnership = 'Please select ownership type';
      if ((data.loanOwnership === 'own' || data.loanOwnership === 'joint') && !data.homeLoanInterest) {
        newErrors.interest = 'Please enter interest amount';
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    goNext();
  };

  const handleToggle = (val) => {
    update({ 
      hasHomeLoan: val, 
      loanOwnership: val ? data.loanOwnership : null,
      homeLoanInterest: val ? data.homeLoanInterest : ''
    });
    setErrors({});
  };

  const handleOwnership = (val) => {
    update({ loanOwnership: val, homeLoanInterest: '' });
    setErrors(prev => ({ ...prev, loanOwnership: undefined, interest: undefined }));
  };

  return (
    <StepWrapper {...props} stepName="Home Loan">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-sm">🏡</div>
          <div className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Home Loan</div>
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          Do you have a home loan for a house you currently live in?
        </h2>
        <p className="text-sm text-gray-500">
          Home loan interest reduces taxable income under old regime only.
          <span className="text-xs text-gray-400 block mt-1">Section 24(b) — max ₹2,00,000 for self-occupied property</span>
        </p>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={() => handleToggle(true)}
            className={`flex-1 py-3 px-4 rounded-xl border-2 font-semibold transition-colors ${data.hasHomeLoan === true ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}
          >
            Yes
          </button>
          <button
            type="button"
            onClick={() => handleToggle(false)}
            className={`flex-1 py-3 px-4 rounded-xl border-2 font-semibold transition-colors ${data.hasHomeLoan === false ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}
          >
            No
          </button>
        </div>
        {errors.hasHomeLoan && <div className="text-xs text-red-600">{errors.hasHomeLoan}</div>}

        {data.hasHomeLoan === true && (
          <div className="reveal space-y-5 pt-4">
            <fieldset>
              <legend className="text-sm font-medium text-gray-700 mb-3">
                Is this loan in your name? <span className="text-red-500">*</span>
              </legend>
              <div className="space-y-2.5">
                {OWNERSHIP_OPTIONS.map((opt) => (
                  <label key={opt.value} className={`flex items-center gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition-all ${data.loanOwnership === opt.value ? 'border-indigo-600 bg-indigo-50/50' : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'}`}>
                    <input 
                      type="radio" 
                      name="loanOwnership" 
                      value={opt.value} 
                      checked={data.loanOwnership === opt.value}
                      onChange={() => handleOwnership(opt.value)}
                      className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 cursor-pointer"
                    />
                    <span className={`text-sm font-semibold ${data.loanOwnership === opt.value ? 'text-indigo-900' : 'text-gray-900'}`}>{opt.label}</span>
                  </label>
                ))}
              </div>
              {errors.loanOwnership && <div className="text-xs text-red-600 mt-2">{errors.loanOwnership}</div>}
            </fieldset>

            {data.loanOwnership === 'other' && (
              <div className="reveal bg-amber-50 border border-amber-200 rounded-lg p-4 text-xs text-amber-800 leading-relaxed">
                <span className="font-bold">You cannot claim this deduction.</span> To claim home loan interest under Section 24(b), you must be both a co-owner of the property AND a co-borrower on the loan.
              </div>
            )}

            {(data.loanOwnership === 'own' || data.loanOwnership === 'joint') && (
              <div className="reveal space-y-2">
                <NumberInput 
                  id="homeLoanInterest"
                  label="How much interest did you pay on this home loan last year?"
                  value={data.homeLoanInterest}
                  onChange={(val) => { update({ homeLoanInterest: val }); setErrors(prev => ({ ...prev, interest: undefined })); }}
                  placeholder="e.g. 150000"
                />
                <div className="text-[11px] text-gray-500">Cap: ₹2,00,000. Check your bank's home loan interest certificate.</div>
                {data.loanOwnership === 'joint' && (
                  <div className="text-xs text-indigo-600 bg-indigo-50 border border-indigo-100 p-2.5 rounded-lg mt-2">
                    <span className="font-bold">Enter only your share</span> — typically 50% of total interest. Each co-borrower can claim up to ₹2,00,000.
                  </div>
                )}
                {errors.interest && <div className="text-xs text-red-600">{errors.interest}</div>}
              </div>
            )}
          </div>
        )}

        <div className="pt-4 border-t border-gray-100 mt-6">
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
