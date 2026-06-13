export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Monthly Collection</p>
          <h3 className="text-2xl font-bold text-slate-900">₹14,52,400</h3>
          <div className="mt-2 flex items-center text-xs text-emerald-600 font-medium">
            <span className="mr-1">▲</span> 12% vs last month
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Outstanding Dues</p>
          <h3 className="text-2xl font-bold text-slate-900">₹2,10,800</h3>
          <div className="mt-2 flex items-center text-xs text-rose-600 font-medium">
            <span className="mr-1">▼</span> 4.2% Defaulters
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Residents</p>
          <h3 className="text-2xl font-bold text-slate-900">324 / 350</h3>
          <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600" style={{ width: '92%' }}></div>
          </div>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Active Visitors</p>
          <h3 className="text-2xl font-bold text-slate-900">18</h3>
          <div className="mt-2 flex gap-1">
            <span className="px-2 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-bold rounded uppercase">4 Deliveries</span>
            <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-bold rounded uppercase">14 Guests</span>
          </div>
        </div>
      </div>
      
      {/* Content Grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Payment Table */}
        <div className="col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-4">
          <h4 className="font-bold text-slate-800 mb-4">Recent Transactions</h4>
          <div className="text-slate-500 text-sm italic">Transactions table to be implemented here...</div>
        </div>
        
        {/* Sidebar Widgets */}
        <div className="space-y-6">
          <div className="bg-indigo-900 text-white p-5 rounded-xl border border-indigo-800 shadow-lg">
            <h4 className="font-bold mb-4">AI Sphere Intelligence</h4>
            <div className="space-y-3">
              <div className="p-3 bg-white/10 rounded-lg">
                <p className="text-xs text-indigo-200 uppercase mb-1">Anomalous Expense</p>
                <p className="text-sm">Maintenance spike in Block C.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
