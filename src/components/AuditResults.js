import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const AuditResults = ({ auditResults }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
        <h3 className="font-bold">Hallazgos de Seguridad/Calidad</h3>
        <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">{auditResults.length}</span>
      </div>
      <div className="p-4 space-y-3 overflow-y-auto max-h-[400px]">
        {auditResults.length === 0 ? (
          <div className="text-center py-20 text-slate-400">
            <CheckCircle2 className="mx-auto mb-2 opacity-20" size={48} />
            <p>No se encontraron problemas evidentes.</p>
          </div>
        ) : (
          auditResults.map((res, i) => (
            <div key={i} className={`p-4 rounded-lg border-l-4 ${res.severity === 'Media' ? 'bg-amber-50 border-amber-400' : 'bg-slate-50 border-slate-300'}`}>
              <div className="flex justify-between mb-1">
                <span className="text-xs font-bold uppercase text-slate-400">Línea {res.line}</span>
                <span className={`text-xs font-bold ${res.severity === 'Media' ? 'text-amber-700' : 'text-slate-500'}`}>{res.severity}</span>
              </div>
              <p className="text-sm text-slate-700">{res.msg}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AuditResults;
