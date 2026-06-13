import { useState } from 'react';

export default function Payments() {
  const [transactions] = useState([
    { id: 1, date: 'Oct 24, 14:22', resident: 'Rahul Verma', type: 'Maintenance', amount: 4500, status: 'Paid' },
    { id: 2, date: 'Oct 24, 13:05', resident: 'Smith & Co', type: 'Vendor', amount: 28200, status: 'Processing' },
    { id: 3, date: 'Oct 24, 11:40', resident: 'Priya Das', type: 'Club', amount: 850, status: 'Pending' },
  ]);

  const handlePay = () => {
    alert('Initiating Razorpay payment flow...');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white">Payments & Billing</h3>
        <button onClick={handlePay} className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold text-sm hover:bg-blue-700">
          Pay Maintenance
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-900 text-[11px] font-bold text-slate-400 uppercase">
            <tr>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Recipient</th>
              <th className="px-6 py-4">Type</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm text-slate-600 dark:text-slate-300 divide-y divide-slate-100 dark:divide-slate-700">
            {transactions.map(t => (
              <tr key={t.id}>
                <td className="px-6 py-4">{t.date}</td>
                <td className="px-6 py-4">{t.resident}</td>
                <td className="px-6 py-4">{t.type}</td>
                <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">₹{t.amount}</td>
                <td className="px-6 py-4"><span className="px-2 py-1 rounded-full text-[10px] font-bold uppercase bg-slate-100 dark:bg-slate-700">{t.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
