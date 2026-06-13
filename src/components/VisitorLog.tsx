import { useState } from 'react';

export default function VisitorLog() {
  const [visitors, setVisitors] = useState([
    { id: 1, name: 'John Doe', unit: 'A-101', time: '10:00 AM', status: 'In' },
  ]);
  const [name, setName] = useState('');
  const [unit, setUnit] = useState('');

  const registerVisitor = (e: React.FormEvent) => {
    e.preventDefault();
    setVisitors([...visitors, { id: Date.now(), name, unit, time: new Date().toLocaleTimeString(), status: 'In' }]);
    setName('');
    setUnit('');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
        <h4 className="font-bold text-slate-800 dark:text-white mb-4">Register Visitor</h4>
        <form onSubmit={registerVisitor} className="flex gap-4">
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Visitor Name" className="flex-1 px-4 py-2 border rounded-lg" required />
          <input value={unit} onChange={e => setUnit(e.target.value)} placeholder="Visiting Unit" className="flex-1 px-4 py-2 border rounded-lg" required />
          <button className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">Register</button>
        </form>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-900 text-[11px] font-bold text-slate-400 uppercase">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Unit</th>
              <th className="px-6 py-4">Entry Time</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y">
            {visitors.map(v => (
              <tr key={v.id}>
                <td className="px-6 py-4">{v.name}</td>
                <td className="px-6 py-4">{v.unit}</td>
                <td className="px-6 py-4">{v.time}</td>
                <td className="px-6 py-4">{v.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
