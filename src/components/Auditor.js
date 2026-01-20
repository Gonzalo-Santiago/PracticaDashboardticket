import React from 'react';
import { Search } from 'lucide-react';
import AuditResults from './AuditResults';

const Auditor = ({ codeToAudit, setCodeToAudit, runAudit, auditResults }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h2 className="text-3xl font-bold">Linter Básico de Auditoría</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">Código a analizar (JS/HTML)</label>
          <textarea
            className="w-full h-80 p-4 font-mono text-sm bg-slate-900 text-emerald-400 rounded-xl border border-slate-800 shadow-inner focus:ring-2 focus:ring-blue-500 outline-none"
            value={codeToAudit}
            onChange={(e) => setCodeToAudit(e.target.value)}
          />
          <button
            onClick={runAudit}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <Search size={20} /> Ejecutar Auditoría
          </button>
        </div>

        <AuditResults auditResults={auditResults} />
      </div>
    </div>
  );
};

export default Auditor;
