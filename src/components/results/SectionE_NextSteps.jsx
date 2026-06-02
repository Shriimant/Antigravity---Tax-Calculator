export default function SectionE_NextSteps({ results, data }) {
  const suggestions = [];
  const { recommended } = results;
  const isNew = recommended === 'new';

  if (isNew) {
    suggestions.push({
      title: "Tell your employer to switch you to the New Regime",
      desc: "By default, your employer might use the old regime. Submit a declaration to them so they deduct less TDS every month."
    });
  } else {
    suggestions.push({
      title: "Submit investment proofs to your employer",
      desc: "To keep your TDS low, ensure you submit your rent receipts, 80C proofs, and medical insurance documents before the deadline."
    });
  }

  if (data.hasHRA && !data.paysRent) {
    suggestions.push({
      title: "Consider paying rent to your parents",
      desc: "If you live with your parents, you can pay rent to them and claim HRA. (They will have to show this rent as income)."
    });
  }

  if (results.tds.type === 'payable' && results.tds.amount >= 10000) {
    suggestions.push({
      title: "Pay Advance Tax immediately",
      desc: "You owe more than ₹10,000 in tax. Pay it in installments (15 Jun, 15 Sep, 15 Dec, 15 Mar) to avoid heavy penalties."
    });
  }

  return (
    <div className="mb-6">
      <h3 className="text-lg font-bold text-gray-900 mb-3">Next Steps</h3>
      <div className="space-y-3">
        {suggestions.map((sug, i) => (
          <div key={i} className={`p-4 rounded-xl border-2 ${i === 0 ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-gray-200'}`}>
            <div className="text-sm font-bold text-gray-900 mb-1">{sug.title}</div>
            <div className="text-xs text-gray-600 leading-relaxed">{sug.desc}</div>
          </div>
        ))}
      </div>
      <div className="text-[11px] text-gray-400 mt-4 text-center leading-relaxed px-4">
        These suggestions are general pointers based on your inputs — not personalised financial or tax advice. Every person's situation is different. Please consult a qualified Chartered Accountant or tax professional before making investment or filing decisions.
      </div>
    </div>
  );
}
