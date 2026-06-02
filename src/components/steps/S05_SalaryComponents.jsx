import { useState, useRef } from 'react';
import StepWrapper from '../StepWrapper';
import NumberInput from '../NumberInput';
import FrequencyInput from '../FrequencyInput';
import CommonQuestions from '../CommonQuestions';
import ConfusedLink from '../ConfusedLink';

const COMPONENTS = [
  { key: 'hasHRA', label: 'HRA — House Rent Allowance', tag: 'Section 10(13A)', emoji: '🏠', description: 'A part of your salary meant for rent. Can be partially tax-free if you pay rent.' },
  { key: 'hasProfTax', label: 'Professional Tax', tag: 'Section 16(iii)', emoji: '🏛️', description: 'State govt tax deducted monthly from your salary. Usually ₹200/month (max ₹2,400/year).' },
  { key: 'hasEmployerNPS', label: 'Employer NPS contribution', tag: 'Section 80CCD(2)', emoji: '🏦', description: 'Your company puts money into your NPS retirement account as part of your pay package.' }
];

export default function S05_SalaryComponents(props) {
  const { data, update, goNext } = props;
  const [errors, setErrors] = useState({});
  const faqRef = useRef(null);

  const handleNext = () => {
    const newErrors = {};
    if (data.hasHRA && !data.hraMonthly) newErrors.hasHRA = 'Please enter your monthly HRA';
    if (data.hasProfTax && !data.professionalTax) newErrors.hasProfTax = 'Please enter your professional tax';
    if (data.hasEmployerNPS && !data.employerNPS) newErrors.hasEmployerNPS = 'Please enter your employer NPS contribution';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    goNext();
  };

  const toggleComponent = (key) => {
    update({ [key]: !data[key] });
    setErrors(prev => ({ ...prev, [key]: undefined }));
  };

  return (
    <StepWrapper {...props} stepName="Salary Components">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-sm">📋</div>
          <div className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Salary Components</div>
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          Does your salary slip show any of these?
        </h2>
        
        <div>
          <p className="text-sm text-gray-500">
            Tick all that appear on your slip. Leave the rest blank.
          </p>
          <ConfusedLink faqRef={faqRef} label="What are these?" />
        </div>

        <div className="space-y-4">
          {COMPONENTS.map(({ key, label, tag, emoji, description }) => {
            const isChecked = data[key];
            return (
              <div key={key} className={`rounded-xl border-2 transition-all overflow-hidden ${isChecked ? 'border-indigo-600 bg-white' : 'border-gray-200 bg-white hover:border-indigo-300'}`}>
                <label className="flex items-start gap-3 p-4 cursor-pointer">
                  <div className="flex items-center justify-center pt-0.5">
                    <input 
                      type="checkbox" 
                      checked={isChecked}
                      onChange={() => toggleComponent(key)}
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
                  <div className="px-4 pb-4 bg-indigo-50 border-t border-indigo-100 reveal pt-4">
                    {key === 'hasHRA' && (
                      <NumberInput 
                        id="hraMonthly"
                        label="How much HRA do you receive per month?"
                        value={data.hraMonthly}
                        onChange={(val) => { update({ hraMonthly: val }); setErrors(prev => ({ ...prev, [key]: undefined })); }}
                        placeholder="e.g. 15,000"
                        hint="Find it on your salary slip under Earnings."
                      />
                    )}
                    {key === 'hasProfTax' && (
                      <FrequencyInput 
                        id="professionalTax"
                        label="How much Professional Tax is deducted?"
                        value={data.professionalTax}
                        onChange={(val) => { update({ professionalTax: val }); setErrors(prev => ({ ...prev, [key]: undefined })); }}
                        placeholder="200"
                        note="Usually ₹200/month = ₹2,400/year. Maximum is ₹2,500 per year."
                      />
                    )}
                    {key === 'hasEmployerNPS' && (
                      <FrequencyInput 
                        id="employerNPS"
                        label="How much does your employer contribute to NPS?"
                        value={data.employerNPS}
                        onChange={(val) => { update({ employerNPS: val }); setErrors(prev => ({ ...prev, [key]: undefined })); }}
                        placeholder="0"
                        hint="Check your CTC breakdown or salary slip. This is your employer's contribution, not yours."
                      />
                    )}
                    {errors[key] && <div className="text-xs text-red-600 mt-2">{errors[key]}</div>}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="text-xs text-gray-400 text-center px-4">
          If none of these appear on your slip, leave them all unticked and continue.
        </p>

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
            { q: "Where do I find my HRA amount?", a: "Look at your monthly salary slip under the 'Earnings' or 'Income' column. It will be clearly listed as 'House Rent Allowance' or 'HRA'." },
            { q: "Is Professional Tax the same as Income Tax?", a: "No. Professional Tax is a small state-level tax (max ₹2,500/year) deducted monthly from your salary. Income Tax is a central tax based on your total income." },
            { q: "Where do I find Employer NPS?", a: "This is usually listed in your CTC breakdown letter. Sometimes it appears on the salary slip under a separate 'Employer Contributions' section." },
            { q: "Should I select HRA if I live in my own house?", a: "Yes, if HRA is part of your salary structure, select it and enter the amount. You won't get a tax exemption if you don't pay rent, but it's still part of your gross income." },
            { q: "What about Employer EPF (Provident Fund)?", a: "You don't need to enter Employer EPF in this calculator. It is entirely tax-free up to ₹7.5 Lakhs and does not impact this calculation." }
          ]} 
        />
      </div>
    </StepWrapper>
  );
}
