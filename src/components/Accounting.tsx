import OcrScanner from './OcrScanner';
import Papa from 'papaparse';

export default function Accounting() {
  const exportCSV = () => {
    const data = [{ Date: '2026-06-12', Amount: 4500, Vendor: 'ABC' }];
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'accounting_report.csv';
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-slate-800 dark:text-white">Accounting</h3>
        <button onClick={exportCSV} className="px-4 py-2 bg-slate-800 text-white rounded-lg">Export Report</button>
      </div>
      <OcrScanner />
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
        <h4 className="font-bold text-slate-800 mb-4">Financial Ledger</h4>
        <div className="text-slate-500 text-sm italic">Detailed ledger entries...</div>
      </div>
    </div>
  );
}
