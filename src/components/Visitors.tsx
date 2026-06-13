export default function Visitors() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Active Visitors</p>
          <h3 className="text-2xl font-bold text-slate-900">18</h3>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Pending Approvals</p>
          <h3 className="text-2xl font-bold text-slate-900">5</h3>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Deliveries</p>
          <h3 className="text-2xl font-bold text-slate-900">12</h3>
        </div>
      </div>
      
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
        <h4 className="font-bold text-slate-800 mb-4">Visitor Logs</h4>
        <div className="text-slate-500 text-sm italic">Visitor entry logs will be displayed here...</div>
      </div>
    </div>
  );
}
