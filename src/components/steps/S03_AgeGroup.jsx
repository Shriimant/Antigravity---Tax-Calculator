import { useState } from 'react';
import StepWrapper from '../StepWrapper';
import CommonQuestions from '../CommonQuestions';

const AGE_OPTIONS = [
  { value: 'below60', label: 'Below 60 years', tag: null, description: 'Basic exemption: ₹2,50,000 under old regime' },
  { value: 'senior', label: '60 to 79 years', tag: 'Senior Citizen', description: 'Basic exemption: ₹3,00,000 under old regime' },
  { value: 'superSenior', label: '80 years or above', tag: 'Super Senior Citizen', description: 'Basic exemption: ₹5,00,000 under old regime' }
];

export default function S03_AgeGroup(props) {
  const { data, update, goNext } = props;
  const [error, setError] = useState(false);

  const handleNext = () => {
    if (!data.ageGroup) {
      setError(true);
      return;
    }
    setError(false);
    goNext();
  };

  const handleSelect = (val) => {
    update({ ageGroup: val });
    setError(false);
  };

  return (
    <StepWrapper {...props} stepName="Your Age Group">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-sm">🎂</div>
          <div className="text-xs font-medium text-indigo-600 uppercase tracking-wide">About You</div>
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          Which age group do you fall in?
        </h2>
        
        <p className="text-sm text-gray-500">
          Tax rules and exemptions change based on your age in the old regime.
        </p>

        <div className="space-y-3">
          {AGE_OPTIONS.map((opt) => {
            const isSelected = data.ageGroup === opt.value;
            return (
              <label 
                key={opt.value}
                className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${isSelected ? 'border-indigo-600 bg-indigo-50/50' : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'}`}
              >
                <div className="flex items-center justify-center pt-0.5">
                  <input 
                    type="radio" 
                    name="ageGroup" 
                    value={opt.value} 
                    checked={isSelected}
                    onChange={() => handleSelect(opt.value)}
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 cursor-pointer"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className={`text-sm font-bold ${isSelected ? 'text-indigo-900' : 'text-gray-900'}`}>
                      {opt.label}
                    </div>
                    {opt.tag && (
                      <div className="text-[10px] font-semibold text-gray-500 bg-white border border-gray-200 rounded-md px-2 py-0.5">
                        {opt.tag}
                      </div>
                    )}
                  </div>
                  <div className={`text-xs mt-1 ${isSelected ? 'text-indigo-700' : 'text-gray-500'}`}>
                    {opt.description}
                  </div>
                </div>
              </label>
            );
          })}
        </div>
        
        {error && (
          <div className="text-xs text-red-600 font-medium bg-red-50 p-2 rounded-lg border border-red-100 flex items-center gap-2">
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Please select an age group to continue.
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
            { q: "Why does age matter for tax?", a: "The old tax regime provides higher basic exemption limits for senior citizens (₹3L) and super senior citizens (₹5L) compared to those below 60 (₹2.5L)." },
            { q: "What if I turn 60 during the year?", a: "If you turn 60 at any time during FY 2025-26 (even on March 31, 2026), you are considered a Senior Citizen for the entire tax year." },
            { q: "Does age affect the new tax regime?", a: "No. In the new tax regime, the basic exemption limit is the same (₹3,00,000) for all age groups." }
          ]} 
        />
      </div>
    </StepWrapper>
  );
}
