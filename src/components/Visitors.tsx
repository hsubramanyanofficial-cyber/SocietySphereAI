import VisitorLog from './VisitorLog';

export default function Visitors() {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-bold text-slate-800 dark:text-white">Visitor Entry Management</h3>
      <VisitorLog />
    </div>
  );
}
