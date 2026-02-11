import { useState, useRef } from 'react';
import { Download, Upload, Check, AlertCircle } from 'lucide-react';
import { downloadJSON, readJSONFile } from '../utils/exportData';

export default function ExportButton({ data, onImport }) {
  const [showImport, setShowImport] = useState(false);
  const [status, setStatus] = useState(null);
  const fileRef = useRef(null);

  const handleExport = () => {
    downloadJSON(data);
    setStatus({ type: 'success', message: 'Backup descargado' });
    setTimeout(() => setStatus(null), 3000);
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const importedData = await readJSONFile(file);
      if (!importedData.notes && !importedData.moments && !importedData.reminders) {
        throw new Error('El archivo no tiene el formato correcto');
      }

      if (window.confirm('¿Importar estos datos? Se reemplazarán los datos actuales.')) {
        onImport(importedData);
        setStatus({ type: 'success', message: 'Datos importados correctamente' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    }

    e.target.value = '';
    setTimeout(() => setStatus(null), 3000);
  };

  return (
    <div className="glass rounded-2xl p-4 shadow-sm border border-pink-50">
      <div className="flex items-center gap-3">
        <button
          onClick={handleExport}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-pink-50 text-pink-500 text-sm font-display font-medium hover:bg-pink-100 transition-colors border border-pink-100"
        >
          <Download className="w-4 h-4" />
          Descargar Backup
        </button>
        <button
          onClick={() => fileRef.current?.click()}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-white text-pink-400 text-sm font-display font-medium hover:bg-pink-50 transition-colors border border-pink-100"
        >
          <Upload className="w-4 h-4" />
          Importar Datos
        </button>
        <input
          ref={fileRef}
          type="file"
          accept=".json"
          onChange={handleImport}
          className="hidden"
        />
      </div>

      {status && (
        <div className={`mt-3 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-body ${
          status.type === 'success'
            ? 'bg-green-50 text-green-600'
            : 'bg-red-50 text-red-500'
        }`}>
          {status.type === 'success' ? (
            <Check className="w-3.5 h-3.5" />
          ) : (
            <AlertCircle className="w-3.5 h-3.5" />
          )}
          {status.message}
        </div>
      )}
    </div>
  );
}
