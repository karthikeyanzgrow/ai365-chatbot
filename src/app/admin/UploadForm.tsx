'use client';

import { useState } from 'react';
import { UploadCloud, CheckCircle, AlertCircle, FileText } from 'lucide-react';

export default function UploadForm() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      if (selected.name.endsWith('.md')) {
        setFile(selected);
        setStatus(null);
      } else {
        setFile(null);
        setStatus({ type: 'error', message: 'Please select a valid .md file.' });
      }
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setStatus(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/system-prompt', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();

      if (res.ok) {
        setStatus({ type: 'success', message: 'System prompt updated successfully!' });
        setFile(null);
        const fileInput = document.getElementById('file-upload') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
      } else {
        setStatus({ type: 'error', message: data.error || 'Failed to upload.' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'An unexpected error occurred.' });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="px-6 py-8">
        <h2 className="text-lg font-medium text-slate-900 mb-1">Upload Knowledge Base</h2>
        <p className="text-slate-500 mb-6 text-sm">Upload a new markdown file to update the AI system prompt.</p>

        <div className="relative group border-2 border-dashed border-slate-300 hover:border-slate-400 rounded-xl p-10 flex flex-col items-center justify-center text-center bg-slate-50/50 hover:bg-slate-50 transition-all duration-200">
          <UploadCloud className="w-10 h-10 text-slate-400 mb-4 group-hover:scale-110 group-hover:text-slate-500 transition-all duration-300" />
          <p className="text-sm font-medium text-slate-700 mb-1">Drag and drop your .md file here</p>
          <p className="text-xs text-slate-500 mb-4">or click to browse your files</p>
          <input
            id="file-upload"
            type="file"
            accept=".md"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <span className="px-4 py-2 bg-white text-slate-700 border border-slate-200 shadow-sm text-xs font-medium rounded-md group-hover:bg-slate-50 transition-colors pointer-events-none">
            Select File
          </span>
        </div>

        {file && (
          <div className="mt-6 flex items-center justify-between bg-slate-50 p-4 rounded-lg border border-slate-200">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-md border border-slate-200 shadow-sm">
                <FileText className="w-4 h-4 text-slate-500" />
              </div>
              <span className="text-sm text-slate-700 font-medium truncate max-w-[200px] sm:max-w-xs">{file.name}</span>
            </div>
            <button
              onClick={handleUpload}
              disabled={uploading}
              className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors shadow-sm disabled:opacity-50"
            >
              {uploading ? 'Uploading...' : 'Deploy Prompt'}
            </button>
          </div>
        )}

        {status && (
          <div className={`mt-6 p-4 rounded-lg flex items-center gap-3 text-sm border ${status.type === 'success' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
            {status.type === 'success' ? <CheckCircle className="w-5 h-5 text-emerald-500" /> : <AlertCircle className="w-5 h-5 text-red-500" />}
            <span className="font-medium">{status.message}</span>
          </div>
        )}
      </div>
    </div>
  );
}
