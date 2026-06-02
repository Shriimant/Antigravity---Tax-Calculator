import { useState, useRef } from 'react';
import StepWrapper from '../StepWrapper';
import FrequencyInput from '../FrequencyInput';
import CommonQuestions from '../CommonQuestions';
import ConfusedLink from '../ConfusedLink';

export default function S06_OtherIncome(props) {
  const { data, update, goNext } = props;
  const [error, setError] = useState(false);
  const faqRef = useRef(null);

  const handleNext = () => {
    if (data.hasOtherIncome === null) {
      setError(true);
      return;
    }
    setError(false);
    
    // Clear amounts if No
    if (data.hasOtherIncome === false) {
      update({ fdInterest: '', savingsInterest: '' });
    }
    goNext();
  };

  const handleChoice = (val) => {
    update({ hasOtherIncome: val });
    setError(false);
  };

  return (
    <StepWrapper {...props} stepName="Other Income">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-sm">💵</div>
          <div className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Other Income</div>
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          Did your bank pay you any interest this year?
        </h2>
        
        <div>
          <p className="text-sm text-gray-500 mb-1">
            Interest from Fixed Deposits (FD) and Savings accounts is added to your income and taxed. Many people forget this.
          </p>
          <ConfusedLink faqRef={faqRef} label="What counts as interest income?" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <div className="text-xl mb-2">🏦</div>
            <div className="text-sm font-bold text-gray-900 mb-1">Fixed Deposit (FD)</div>
            <div className="text-xs text-gray-500 leading-relaxed">
              Interest earned on money locked in an FD for 1–5 years.
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <div className="text-xl mb-2">💳</div>
            <div className="text-sm font-bold text-gray-900 mb-1">Savings Account</div>
            <div className="text-xs text-gray-500 leading-relaxed">
              The small interest your bank pays on the balance in your regular account.
            </div>
          </div>
        </div>

        <div className="pt-2">
          <div className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-1">
            Did you earn any interest from FDs or savings accounts in FY 2025-26?
            <span className="text-red-500">*</span>
          </div>
          
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => handleChoice(true)}
              className={`flex-1 py-3 px-4 rounded-xl border-2 font-semibold transition-colors ${data.hasOtherIncome === true ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => handleChoice(false)}
              className={`flex-1 py-3 px-4 rounded-xl border-2 font-semibold transition-colors ${data.hasOtherIncome === false ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}
            >
              No
            </button>
          </div>
          {error && <div className="text-xs text-red-600 mt-2 font-medium">Please answer yes or no to continue.</div>}
        </div>

        {data.hasOtherIncome === true && (
          <div className="reveal space-y-4 p-5 bg-blue-50 rounded-xl border border-blue-100">
            <FrequencyInput 
              id="fdInterest"
              label="FD Interest"
              value={data.fdInterest}
              onChange={(val) => update({ fdInterest: val })}
              hint="Add all FDs together. Enter 0 if you have no FDs."
              placeholder="0"
            />
            <div className="pt-2">
              <FrequencyInput 
                id="savingsInterest"
                label="Savings Account Interest"
                value={data.savingsInterest}
                onChange={(val) => update({ savingsInterest: val })}
                hint="Usually a small amount. Check your annual bank statement. Enter 0 if negligible."
                placeholder="0"
              />
            </div>
            
            <div className="pt-2">
              <div className="text-xs text-blue-700 bg-white p-3 rounded-lg border border-blue-100">
                <span className="font-bold">Tip:</span> open your bank app → Statements → search for "Interest Credit" entries.
              </div>
            </div>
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

        <CommonQuestions 
          ref={faqRef}
          questions={[
            { q: "Do I have to declare FD interest?", a: "Yes, FD interest is fully taxable and must be declared under 'Income from Other Sources'. Banks often deduct 10% TDS, but your actual slab rate might be 30%. You must pay the difference." },
            { q: "Is Savings Account interest taxable?", a: "Yes, but there is a deduction available (Section 80TTA) under the old regime up to ₹10,000 per year. You still need to declare the full interest amount here; the calculator will handle the deduction automatically." },
            { q: "The bank already deducted TDS on my FD.", a: "TDS is just an advance tax payment. You still need to report the gross interest earned. You'll get credit for the TDS deducted in the final step." },
            { q: "What about my spouse/parent's FD?", a: "Only include interest earned on FDs that are in your name and linked to your PAN." },
            { q: "Is PPF interest taxable?", a: "No, PPF interest is completely tax-free. Do not include it here." },
            { q: "What if I don't know the exact amount right now?", a: "Enter a rough estimate to see your tax calculation. You can always come back and update it later." }
          ]} 
        />
      </div>
    </StepWrapper>
  );
}
