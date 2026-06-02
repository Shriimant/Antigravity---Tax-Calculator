import { useState } from 'react';
import StepWrapper from '../StepWrapper';
import CommonQuestions from '../CommonQuestions';

export default function S07_PaysRent(props) {
  const { data, update, goNext, skipTo } = props;
  const [error, setError] = useState(false);

  const handleNext = () => {
    if (data.paysRent === null) {
      setError(true);
      return;
    }
    setError(false);
    
    if (data.paysRent === false) {
      // Clear rent fields just in case they were filled before
      update({ monthlyRent: '', cityType: null, hasHRAInSalary: null });
      skipTo(9); // Skip rent details
    } else {
      goNext(); // Go to S08 (Rent details)
    }
  };

  const handleChoice = (val) => {
    update({ paysRent: val });
    setError(false);
  };

  return (
    <StepWrapper {...props} stepName="Housing">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-sm">🏠</div>
          <div className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Housing</div>
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          Do you live in a rented house and personally pay the rent?
        </h2>

        <div className="pt-2">
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => handleChoice(true)}
              className={`flex-1 py-3 px-4 rounded-xl border-2 font-semibold transition-colors ${data.paysRent === true ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => handleChoice(false)}
              className={`flex-1 py-3 px-4 rounded-xl border-2 font-semibold transition-colors ${data.paysRent === false ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}
            >
              No
            </button>
          </div>
          {error && <div className="text-xs text-red-600 mt-2 font-medium">Please answer yes or no to continue.</div>}
        </div>

        {data.paysRent === false && (
          <div className="reveal bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
            <svg className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="text-xs text-amber-800 leading-relaxed">
              If you live in your own house, or with your parents and don't pay rent, you cannot claim HRA tax benefits under the old regime. We'll skip the rent section.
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
          questions={[
            { q: "I pay rent to my parents, does that count?", a: "Yes. If you live with your parents and actually transfer rent to their bank account every month (and they declare it as income), you can claim HRA." },
            { q: "I have a home loan and pay rent in another city.", a: "You can claim both HRA (for the rent you pay) and home loan interest deduction under the old regime." },
            { q: "What if I share an apartment with flatmates?", a: "Only enter the portion of the rent that you personally pay from your account." }
          ]} 
        />
      </div>
    </StepWrapper>
  );
}
