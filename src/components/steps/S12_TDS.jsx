import { useState } from 'react';
import StepWrapper from '../StepWrapper';
import NumberInput from '../NumberInput';

export default function S12_TDS(props) {
  const { data, update, goNext } = props;
  const [errors, setErrors] = useState({});

  const hasFDInterest = data.hasOtherIncome && Number(data.fdInterest) > 0;

  const handleNext = () => {
    const newErrors = {};
    if (data.hasTDS === null) newErrors.hasTDS = 'Required';
    if (data.hasTDS && !data.tdsDeducted) newErrors.tdsDeducted = 'Please enter employer TDS amount';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    goNext(); // triggers Calculation animation screen
  };

  const handleToggle = (val) => {
    update({ 
      hasTDS: val, 
      tdsDeducted: val ? data.tdsDeducted : ''
    });
    setErrors(prev => ({ ...prev, hasTDS: undefined, tdsDeducted: undefined }));
  };

  return (
    <StepWrapper {...props} stepName="TDS">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-sm">🧾</div>
          <div className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Almost done</div>
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          Does your employer deduct income tax from your salary every month?
        </h2>

        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-xs text-blue-800 space-y-2">
          <p className="font-semibold mb-2">How to check:</p>
          <ol className="list-decimal list-inside space-y-1.5 ml-1">
            <li>Open your monthly salary slip</li>
            <li>Look under the "Deductions" section</li>
            <li>Look for "Income Tax" or "TDS"</li>
            <li>Multiply that monthly amount by 12</li>
          </ol>
        </div>

        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => handleToggle(true)}
            className={`flex-1 py-3 px-4 rounded-xl border-2 font-semibold transition-colors ${data.hasTDS === true ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}
          >
            Yes
          </button>
          <button
            type="button"
            onClick={() => handleToggle(false)}
            className={`flex-1 py-3 px-4 rounded-xl border-2 font-semibold transition-colors ${data.hasTDS === false ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}
          >
            No
          </button>
        </div>
        {errors.hasTDS && <div className="text-xs text-red-600">{errors.hasTDS}</div>}

        {data.hasTDS === true && (
          <div className="reveal space-y-2 p-4 bg-indigo-50 border border-indigo-100 rounded-xl mt-4">
            <NumberInput 
              id="tdsDeducted"
              label="Total Employer TDS for the year"
              value={data.tdsDeducted}
              onChange={(val) => { update({ tdsDeducted: val }); setErrors(prev => ({ ...prev, tdsDeducted: undefined })); }}
              placeholder="e.g. 50000"
            />
            {errors.tdsDeducted && <div className="text-xs text-red-600">{errors.tdsDeducted}</div>}
          </div>
        )}

        {data.hasTDS === false && (
          <div className="reveal bg-amber-50 border border-amber-200 rounded-lg p-4 text-xs text-amber-800 mt-4">
            Got it. If your calculated tax is above zero, you will have to pay the entire amount directly to the government before filing your ITR.
          </div>
        )}

        {hasFDInterest && (
          <div className="reveal bg-blue-50 border border-blue-100 rounded-xl p-4 mt-6 space-y-3">
            <div className="text-sm font-semibold text-blue-900">Did your bank deduct tax (TDS) on your FD interest?</div>
            <div className="text-xs text-blue-700 leading-relaxed">
              Banks typically deduct 10% TDS if your annual FD interest exceeds ₹40,000 (₹50,000 for senior citizens).
            </div>
            <NumberInput 
              id="bankTDS"
              label="Bank TDS Amount (Optional)"
              value={data.bankTDS}
              onChange={(val) => update({ bankTDS: val })}
              placeholder="0"
            />
          </div>
        )}

        <div className="pt-6 mt-8 border-t border-gray-100">
          <button 
            onClick={handleNext}
            className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 active:from-green-800 active:to-emerald-800 text-white font-black py-4 px-6 rounded-xl text-lg transition-all shadow-lg shadow-green-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 flex justify-center items-center gap-2"
          >
            Calculate My Tax <span>→</span>
          </button>
        </div>
      </div>
    </StepWrapper>
  );
}
