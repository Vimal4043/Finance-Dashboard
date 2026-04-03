const InsightsCard = ({ insights }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-slate-900">Insights</h2>
        <p className="text-sm text-slate-500">Useful observations from your current data</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm font-semibold text-slate-900">Highest spending category</p>
          <p className="mt-2 text-sm text-slate-600">{insights.highestSpendingCategory}</p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm font-semibold text-slate-900">Monthly comparison</p>
          <p className="mt-2 text-sm text-slate-600">{insights.monthlyComparison}</p>
        </div>

        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm font-semibold text-slate-900">Cash Flow Status</p>
          <p className="mt-2 text-sm text-slate-600">{insights.cashFlowStatus}</p>
        </div>
      </div>
    </div>
  );
};

export default InsightsCard;