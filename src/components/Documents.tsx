export default function Documents() {
  const docs = [
    { name: 'Meeting_Minutes_Oct.pdf', size: '1.2 MB', type: 'PDF' },
    { name: 'Maintenance_Contract_2026.docx', size: '2.5 MB', type: 'DOCX' },
    { name: 'Financial_Report_Q3.pdf', size: '3.1 MB', type: 'PDF' },
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-bold text-slate-800 dark:text-white">Documents Vault</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {docs.map((doc, i) => (
          <div key={i} className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-slate-100 dark:bg-slate-900 rounded mb-3 flex items-center justify-center font-bold text-slate-500">
              {doc.type}
            </div>
            <p className="font-semibold text-sm text-slate-900 dark:text-white truncate">{doc.name}</p>
            <p className="text-xs text-slate-500">{doc.size}</p>
          </div>
        ))}
        <button className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-4 text-slate-500 hover:text-blue-600 hover:border-blue-400">
          <span className="text-sm font-bold">+ Upload File</span>
        </button>
      </div>
    </div>
  );
}
