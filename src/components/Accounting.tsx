export default function Accounting() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Assets</p>
          <h3 className="text-2xl font-bold text-slate-900">₹45,20,000</h3>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Monthly Income</p>
          <h3 className="text-2xl font-bold text-slate-900">₹8,40,000</h3>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Expenses</p>
          <h3 className="text-2xl font-bold text-slate-900">₹5,10,000</h3>
        </div>
      </div>
      
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
        <h4 className="font-bold text-slate-800 mb-4">Financial Ledger</h4>
        <div className="text-slate-500 text-sm italic">Detailed ledger entries will be displayed here...</div>
      </div>
    </div>
  );
}
