# Phased Execution Plan: TaxClarity FY 2025-26

This plan breaks down the development of the TaxClarity application into 8 small, manageable phases. Each phase is designed to be completed in a single session and results in a runnable, verifiable state so you can see the progress immediately.

## Phase 1: Project Foundation & Tax Engine
**Goal:** Set up the environment and the core mathematical brain of the app.
- Initialize the Vite + React project.
- Configure Tailwind CSS, PostCSS, and custom fonts (Inter).
- Create the configuration files exactly as specified (`package.json`, `tailwind.config.js`, `index.html`, `src/index.css`).
- Implement `constants.js` (slabs, caps, deduction limits).
- Implement `utils.js` (formatting functions).
- Implement `taxEngine.js` (the core logic for Old vs New regime calculations).
- **Runnable State:** You can run `npm run dev` to see a basic "Hello World" or blank page. The styling system is ready, and the tax calculations can be tested via the browser console to ensure mathematical accuracy before UI integration.

## Phase 2: Global State & Shared UI Components
**Goal:** Build the reusable building blocks and the global state management.
- Set up `App.jsx` with the `INITIAL_STATE` and basic `step` navigation logic (`goNext`, `goBack`, `skipTo`).
- Build `NumberInput.jsx` (with green validation states).
- Build `FrequencyInput.jsx` (with Monthly/Annual toggle).
- Build `ProgressBar.jsx` (dot-based progress indicator).
- Build `CommonQuestions.jsx` (collapsible FAQ accordion) and `ConfusedLink.jsx`.
- **Runnable State:** The app runs and displays the shared UI components on a test page. You can interact with the inputs, see the validation states, click the frequency toggles, and verify the FAQ animations work smoothly.

## Phase 3: Layout Shell & Landing Page
**Goal:** Implement the main visual shell and the welcome experience.
- Build `StepWrapper.jsx` to handle the two-column sticky-nav layout, back button, and progress bar.
- Build `S01_Landing.jsx` (Hero section, trust badges, feature cards).
- **Runnable State:** The app opens directly to the polished, responsive Landing Page. Clicking "Start calculation" smoothly transitions into the StepWrapper shell (even if the inner step is empty), proving routing and layout structure.

## Phase 4: User Profile & Salary Steps (S02 - S05)
**Goal:** Implement the first sequence of user data gathering.
- Build `S02_FinancialYear.jsx`.
- Build `S03_AgeGroup.jsx` (implementing the custom radio card styles).
- Build `S04_SalaryDetails.jsx` (Take-home, Basic, and Bonus inputs with warnings).
- Build `S05_SalaryComponents.jsx` (HRA, Prof Tax, Employer NPS with nested inputs).
- **Runnable State:** The app runs. You can start from the landing page and navigate smoothly through S02 to S05. You can enter your salary details and see conditional inputs (like bonus or HRA fields) appear exactly as designed.

## Phase 5: Income, Housing & Investments (S06 - S09)
**Goal:** Continue the data gathering flow for other income and deductions.
- Build `S06_OtherIncome.jsx` (FD and savings interest toggles).
- Build `S07_PaysRent.jsx` (Housing Yes/No toggle).
- Build `S08_RentDetails.jsx` (Rent amount, City type).
- Build `S09_TaxSavingInvestments.jsx` (80C, NPS checkboxes with frequency toggles and progress bar).
- **Runnable State:** The app runs. Navigation works flawlessly up to S09. You can verify that skipping logic works (e.g., saying "No" to paying rent skips S08 and goes straight to S09).

## Phase 6: Insurance, Loan, TDS & Preview Panel (S10 - S12)
**Goal:** Finish the form and activate the live calculator.
- Build `S10_HealthInsurance.jsx` (Self/Parent cards with filled Yes/No toggles).
- Build `S11_HomeLoan.jsx` (Ownership radios and conditional interest input).
- Build `S12_TDS.jsx` (Employer and Bank TDS inputs with the Green CTA button).
- Build `TaxPreviewPanel.jsx` and integrate it into the right column of `StepWrapper`.
- **Runnable State:** The app runs. As you fill out the form from S02 to S12, the right column now shows the sticky Live Tax Preview. It updates in real-time as you type, proving the UI is successfully connected to the `taxEngine.js`.

## Phase 7: Calculation Animation & Results Page (S13 - S14)
**Goal:** Build the final reveal sequence and the detailed results dashboard.
- Build `S13_Calculating.jsx` (the sequential spinner animation).
- Build all Result sub-components (`SectionA_Verdict`, `SectionB_TaxSummary`, `SectionC_DetailedBreakdown`, `SectionD_Education`, `SectionE_NextSteps`).
- Build `S14_Results.jsx`.
- **Runnable State:** The app runs completely from start to finish. Clicking "Calculate My Tax" on S12 triggers the 3-second processing animation, which then reveals the highly detailed, personalized final results dashboard.

## Phase 8: Final Polish and Verification
**Goal:** Ensure absolute pixel-perfection and mathematical accuracy.
- Audit all UI elements against the PRD's Design System (Tailwind colors, fonts, spacing).
- Run all 19 Verification Test Cases (from Section 16 of the PRD) through the UI.
- Verify edge cases like Surcharge warnings, Advance Tax warnings, and zero-tax scenarios.
- **Runnable State:** The final, production-ready application. Flawless UI, responsive on mobile, and mathematically bulletproof.
