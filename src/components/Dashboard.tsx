import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Dashboard() {
  const data = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      { label: 'Collections', data: [12, 19, 3, 5, 2, 3], backgroundColor: '#2563eb' },
      { label: 'Expenses', data: [2, 3, 20, 5, 1, 4], backgroundColor: '#e11d48' },
    ],
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Monthly Collection</p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">₹14,52,400</h3>
        </div>
        <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Total Expenses</p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">₹5,10,000</h3>
        </div>
      </div>
      
      {/* Chart Section */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
        <h4 className="font-bold text-slate-800 dark:text-white mb-4">Financial Overview</h4>
        <div className="h-64">
           <Bar data={data} options={{ maintainAspectRatio: false }} />
        </div>
      </div>
    </div>
  );
}
