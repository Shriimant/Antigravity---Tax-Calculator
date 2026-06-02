import { useState } from 'react';
import { INITIAL_STATE } from './constants';
import StepWrapper from './components/StepWrapper';
import S01_Landing from './components/steps/S01_Landing';
import S02_FinancialYear from './components/steps/S02_FinancialYear';
import S03_AgeGroup from './components/steps/S03_AgeGroup';
import S04_SalaryDetails from './components/steps/S04_SalaryDetails';
import S05_SalaryComponents from './components/steps/S05_SalaryComponents';
import S06_OtherIncome from './components/steps/S06_OtherIncome';
import S07_PaysRent from './components/steps/S07_PaysRent';
import S08_RentDetails from './components/steps/S08_RentDetails';
import S09_TaxSavingInvestments from './components/steps/S09_TaxSavingInvestments';
import S10_HealthInsurance from './components/steps/S10_HealthInsurance';
import S11_HomeLoan from './components/steps/S11_HomeLoan';
import S12_TDS from './components/steps/S12_TDS';
import S13_Calculating from './components/steps/S13_Calculating';
import S14_Results from './components/steps/S14_Results';

export default function App() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState(INITIAL_STATE);
  const [results, setResults] = useState(null);

  function update(fields) { setData(prev => ({ ...prev, ...fields })); }
  function goNext() { setStep(s => s + 1); }
  function goBack() { setStep(s => Math.max(1, s - 1)); }
  function skipTo(targetStep) { setStep(targetStep); }
  function reset() { setData(INITIAL_STATE); setResults(null); setStep(1); }

  const PROGRESS_STEPS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const TOTAL_PROGRESS = 10;
  const progressStep = PROGRESS_STEPS.indexOf(step) + 1;
  const showProgress = PROGRESS_STEPS.includes(step);

  const sharedProps = { data, update, goNext, goBack, skipTo, step, progressStep, showProgress, TOTAL_PROGRESS, reset };

  if (step === 1) return <S01_Landing goNext={goNext} />;
  if (step === 2) return <S02_FinancialYear {...sharedProps} />;
  if (step === 3) return <S03_AgeGroup {...sharedProps} />;
  if (step === 4) return <S04_SalaryDetails {...sharedProps} />;
  if (step === 5) return <S05_SalaryComponents {...sharedProps} />;
  if (step === 6) return <S06_OtherIncome {...sharedProps} />;
  if (step === 7) return <S07_PaysRent {...sharedProps} />;
  if (step === 8) return <S08_RentDetails {...sharedProps} />;
  if (step === 9) return <S09_TaxSavingInvestments {...sharedProps} />;
  if (step === 10) return <S10_HealthInsurance {...sharedProps} />;
  if (step === 11) return <S11_HomeLoan {...sharedProps} />;
  if (step === 12) return <S12_TDS {...sharedProps} />;
  
  if (step === 13) return <S13_Calculating data={data} goNext={goNext} setResults={setResults} />;
  if (step === 14) return <S14_Results results={results} data={data} reset={reset} skipTo={skipTo} />;

  return null;
}
