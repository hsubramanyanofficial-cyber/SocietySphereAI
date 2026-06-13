import { useState } from 'react';
import Tesseract from 'tesseract.js';

export default function OcrScanner() {
  const [data, setData] = useState({ date: '', amount: '', vendor: '' });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const result = await Tesseract.recognize(file, 'eng');
    console.log(result.data.text);
    // Simple extraction logic
    setData({
      date: '2026-06-12', // Placeholder
      amount: '₹4500',   // Placeholder
      vendor: 'ABC Corp'  // Placeholder
    });
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
      <h4 className="font-bold text-slate-800 dark:text-white mb-4">OCR Invoice Scanner</h4>
      <input type="file" onChange={handleImageUpload} className="mb-4" />
      <div className="grid grid-cols-3 gap-4">
        <input value={data.date} readOnly placeholder="Date" className="px-4 py-2 border rounded-lg" />
        <input value={data.amount} readOnly placeholder="Amount" className="px-4 py-2 border rounded-lg" />
        <input value={data.vendor} readOnly placeholder="Vendor" className="px-4 py-2 border rounded-lg" />
      </div>
    </div>
  );
}
