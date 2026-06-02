import { useState } from 'react';
import StepWrapper from '../StepWrapper';
import NumberInput from '../NumberInput';
import CommonQuestions from '../CommonQuestions';

export default function S08_RentDetails(props) {
  const { data, update, goNext } = props;
  const [errors, setErrors] = useState({});

  const handleNext = () => {
    const newErrors = {};
    if (!data.monthlyRent) newErrors.monthlyRent = 'Please enter your monthly rent';
    if (!data.cityType) newErrors.cityType = 'Please select a city type';
    if (data.hasHRAInSalary === null) newErrors.hasHRAInSalary = 'Please specify if you receive HRA';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setErrors({});
    goNext();
  };

  return (
    <StepWrapper {...props} stepName="Rent Details">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center text-sm">🏠</div>
          <div className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Rent Details</div>
        </div>
        
        <h2 className="text-xl font-bold text-gray-900 leading-tight">
          Tell us about your rent
        </h2>

        <div className="space-y-5">
          <div>
            <NumberInput 
              id="monthlyRent"
              label="How much rent do you pay per month?"
              value={data.monthlyRent}
              onChange={(val) => { update({ monthlyRent: val }); setErrors(prev => ({ ...prev, monthlyRent: undefined })); }}
              required
              placeholder="e.g. 20,000"
              hint="Enter the exact amount you pay from your bank account."
            />
            {errors.monthlyRent && <div className="text-xs text-red-600 mt-1">{errors.monthlyRent}</div>}
          </div>

          <div>
            <div className="text-sm font-medium text-gray-700 mb-2">
              Where is the rented house located? <span className="text-red-500">*</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-colors ${data.cityType === 'metro' ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                <input 
                  type="radio" 
                  name="cityType" 
                  value="metro" 
                  checked={data.cityType === 'metro'}
                  onChange={() => { update({ cityType: 'metro' }); setErrors(prev => ({ ...prev, cityType: undefined })); }}
                  className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                />
                <div>
                  <div className="text-sm font-semibold text-gray-900">Metro City</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">Delhi, Mumbai, Chennai, Kolkata</div>
                </div>
              </label>
              <label className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-colors ${data.cityType === 'nonMetro' ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                <input 
                  type="radio" 
                  name="cityType" 
                  value="nonMetro" 
                  checked={data.cityType === 'nonMetro'}
                  onChange={() => { update({ cityType: 'nonMetro' }); setErrors(prev => ({ ...prev, cityType: undefined })); }}
                  className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-gray-300"
                />
                <div>
                  <div className="text-sm font-semibold text-gray-900">Non-Metro</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">Bengaluru, Pune, Hyderabad, others</div>
                </div>
              </label>
            </div>
            {errors.cityType && <div className="text-xs text-red-600 mt-1">{errors.cityType}</div>}
          </div>

          <div>
            <div className="text-sm font-medium text-gray-700 mb-2">
              Is 'HRA' explicitly mentioned in your salary slip? <span className="text-red-500">*</span>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => { update({ hasHRAInSalary: true }); setErrors(prev => ({ ...prev, hasHRAInSalary: undefined })); }}
                className={`flex-1 py-2 px-4 rounded-xl border-2 font-semibold transition-colors text-sm ${data.hasHRAInSalary === true ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => { update({ hasHRAInSalary: false }); setErrors(prev => ({ ...prev, hasHRAInSalary: undefined })); }}
                className={`flex-1 py-2 px-4 rounded-xl border-2 font-semibold transition-colors text-sm ${data.hasHRAInSalary === false ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 text-gray-700 hover:bg-gray-50'}`}
              >
                No
              </button>
            </div>
            {errors.hasHRAInSalary && <div className="text-xs text-red-600 mt-1">{errors.hasHRAInSalary}</div>}
            
            {data.hasHRAInSalary === false && (
              <div className="mt-3 text-xs text-amber-700 bg-amber-50 border border-amber-200 p-3 rounded-lg">
                If your company doesn't give you HRA, you can still claim a rent deduction under Section 80GG (max ₹60,000/year). The calculator will apply this automatically.
              </div>
            )}
          </div>
        </div>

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
            { q: "Why does the city matter?", a: "Tax rules allow a higher HRA exemption (50% of Basic Pay) if you live in Delhi, Mumbai, Chennai, or Kolkata. For all other cities, the limit is 40%." },
            { q: "Wait, isn't Bengaluru a metro city?", a: "For general purposes, yes. But for Income Tax (HRA calculations specifically), the Income Tax Department only recognizes Delhi, Mumbai, Chennai, and Kolkata as Metro cities." },
            { q: "What if I share rent?", a: "Only enter the portion of the rent that you actually pay and can prove with bank statements or receipts." },
            { q: "I haven't submitted rent receipts to my employer.", a: "That's fine. You can still claim the exemption while filing your ITR, as long as you have the receipts and the owner's PAN (if rent > ₹1L/year)." }
          ]} 
        />
      </div>
    </StepWrapper>
  );
}
