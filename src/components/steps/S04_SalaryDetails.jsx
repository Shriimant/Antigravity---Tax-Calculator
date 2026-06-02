import { useState, useRef } from 'react';
import StepWrapper from '../StepWrapper';
import NumberInput from '../NumberInput';
import FrequencyInput from '../FrequencyInput';
import CommonQuestions from '../CommonQuestions';
import ConfusedLink from '../ConfusedLink';

export default function S04_SalaryDetails(props) {
  const { data, update, goNext } = props;
  const [errors, setErrors] = useState({});
  const faqRef = useRef(null);

  const takeHomeMonthly = Number(data.takeHomeSalaryMonthly) || 0;
  const basicMonthly = Number(data.basicSalaryMonthly) || 0;
  const annualTakeHome = takeHomeMonthly * 12;

  const showBasicWarning = basicMonthly > takeHomeMonthly;
  const showSurchargeWarning = annualTakeHome > 5000000;

  const handleNext = () => {
    const newErrors = {};
    if (!data.takeHomeSalaryMonthly) newErrors.takeHome = 'Required';
    if (!data.basicSalaryMonthly) newErrors.basic = 'Required';
    if (data.hasBonus === null) newErrors.hasBonus = 'Please answer yes or no';
    if (data.hasBonus && !data.bonus) newErrors.bonus = 'Please enter your bonus amount';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    goNext();
  };

  const setBonusChoice = (val) => {
    update({ hasBonus: val, bonus: val ? data.bonus : '' });
    setErrors(prev => ({ ...prev, hasBonus: undefined }));
  };

  return (
    <StepWrapper {...props} stepName="Salary Details">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-sm">💰</div>
          <div className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Your Salary</div>
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          What does your salary look like?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <NumberInput 
              id="takeHome"
              label="Take-home monthly"
              value={data.takeHomeSalaryMonthly}
              onChange={(val) => { update({ takeHomeSalaryMonthly: val }); setErrors(prev => ({ ...prev, takeHome: undefined })); }}
              required
              hint="The amount credited to your bank account each month — not your CTC or gross salary."
            />
            {errors.takeHome && <div className="text-xs text-red-600 mt-1">{errors.takeHome}</div>}
          </div>
          <div>
            <div className="flex justify-between items-baseline mb-1">
              <span className="block text-sm font-medium text-gray-700 invisible">Spacer</span>
              <ConfusedLink faqRef={faqRef} label="What is basic pay?" />
            </div>
            <NumberInput 
              id="basicPay"
              label="Basic Pay monthly"
              value={data.basicSalaryMonthly}
              onChange={(val) => { update({ basicSalaryMonthly: val }); setErrors(prev => ({ ...prev, basic: undefined })); }}
              required
            />
            {errors.basic && <div className="text-xs text-red-600 mt-1">{errors.basic}</div>}
          </div>
        </div>

        {takeHomeMonthly > 0 && (
          <div className="reveal px-4 py-2.5 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center justify-between">
            <div className="text-xs font-medium text-indigo-700">Estimated Annual Base Pay</div>
            <div className="text-sm font-bold text-indigo-900">₹{annualTakeHome.toLocaleString('en-IN')}</div>
          </div>
        )}

        {showBasicWarning && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
            <svg className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div className="text-xs text-amber-800 leading-relaxed">
              <span className="font-bold">Wait, check your slip.</span> Basic Pay is a component of your salary and should logically be lower than your total take-home pay. Please double-check your salary slip.
            </div>
          </div>
        )}

        {showSurchargeWarning && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
            <svg className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div className="text-xs text-amber-800 leading-relaxed">
              <span className="font-bold">High Income Alert:</span> Incomes above ₹50,00,000 may attract an additional tax surcharge. This calculator does not account for surcharge. We recommend consulting a tax professional for an exact calculation.
            </div>
          </div>
        )}

        <div className="pt-6 border-t border-gray-100">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="text-sm font-semibold text-gray-800 max-w-sm">
              Do you get any extra money apart from your fixed monthly salary? <span className="text-gray-500 font-normal">(Bonus, incentives, performance pay, variable)</span>
            </div>
            <div className="flex bg-gray-100 p-1 rounded-xl shrink-0">
              <button
                type="button"
                onClick={() => setBonusChoice(true)}
                className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-colors ${data.hasBonus === true ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setBonusChoice(false)}
                className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-colors ${data.hasBonus === false ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                No
              </button>
            </div>
          </div>
          {errors.hasBonus && <div className="text-xs text-red-600 mt-2 text-right">{errors.hasBonus}</div>}
        </div>

        {data.hasBonus === true && (
          <div className="reveal bg-blue-50 border border-blue-100 rounded-xl p-5 space-y-4">
            <FrequencyInput 
              id="bonusAmount"
              label="How much bonus do you expect this year?"
              value={data.bonus}
              onChange={(val) => { update({ bonus: val }); setErrors(prev => ({ ...prev, bonus: undefined })); }}
              placeholder="e.g. 50,000"
            />
            {errors.bonus && <div className="text-xs text-red-600">{errors.bonus}</div>}
            
            <div className="bg-white rounded-lg p-3 border border-blue-100">
              <div className="text-xs font-semibold text-blue-800 mb-1">Not sure of the exact amount?</div>
              <div className="text-xs text-blue-600">Give your best guess. For taxes, it's better to overestimate slightly than underestimate.</div>
              <div className="text-xs text-blue-800 font-medium mt-2 pt-2 border-t border-blue-50">
                <span className="text-red-500">Don't include:</span> your fixed monthly salary, PF contributions, or reimbursements (like phone bill/internet).
              </div>
            </div>
          </div>
        )}

        {data.hasBonus === false && (
          <div className="reveal text-sm text-gray-500 bg-gray-50 p-3 rounded-lg border border-gray-100 text-center">
            Got it — we'll use only your fixed monthly salary.
          </div>
        )}

        {(data.hasBonus === true && data.bonus > 0 && takeHomeMonthly > 0) && (
          <div className="reveal px-4 py-3 bg-green-50 border border-green-200 rounded-xl flex items-center justify-between">
            <div className="text-xs font-semibold text-green-800">Total Income (Salary + Bonus)</div>
            <div className="text-sm font-bold text-green-900">₹{(annualTakeHome + Number(data.bonus)).toLocaleString('en-IN')}</div>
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
            { q: "What is 'Take-home' salary?", a: "It's the actual money that hits your bank account every month after all company deductions (like PF, Professional Tax, TDS, etc)." },
            { q: "What is 'Basic Pay'?", a: "Basic Pay is the core component of your salary structure. Almost every salary slip will have a line item explicitly called 'Basic' or 'Basic Salary'. It is required to calculate HRA and PF exemptions accurately." },
            { q: "What if my salary changes mid-year?", a: "Calculate the total amount you expect to receive for the entire year (April to March), divide by 12, and enter that as the monthly average." },
            { q: "Should I include reimbursements?", a: "No. Things like internet allowance, food coupons (Sodexo/Zeta), or LTA that are fully reimbursed upon submitting bills should not be included here as they are usually tax-free." },
            { q: "I have freelance income too.", a: "This calculator is built exclusively for Salaried individuals. If you have freelance or business income (ITR-3/ITR-4), the tax calculation is significantly different and you should consult a CA." }
          ]} 
        />
      </div>
    </StepWrapper>
  );
}
