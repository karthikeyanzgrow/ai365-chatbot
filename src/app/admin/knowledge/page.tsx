'use client';

import { useState } from 'react';
import { UploadCloud, CheckCircle, AlertCircle } from 'lucide-react';

export default function KnowledgeBasePage() {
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
    <div className="max-w-xl bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-6 py-8">
        <h2 className="text-xl font-semibold text-slate-900 mb-2">Knowledge Base</h2>
        <p className="text-slate-500 mb-8 text-sm">Upload a new markdown file to update the AI system prompt.</p>

        <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 flex flex-col items-center justify-center text-center hover:bg-slate-50 transition-colors">
          <UploadCloud className="w-10 h-10 text-slate-400 mb-4" />
          <p className="text-sm text-slate-600 mb-2">Drag and drop your .md file here, or click to select</p>
          <input
            id="file-upload"
            type="file"
            accept=".md"
            onChange={handleFileChange}
            className="block w-full text-sm text-slate-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-slate-100 file:text-slate-700
              hover:file:bg-slate-200 cursor-pointer"
          />
        </div>

        {file && (
          <div className="mt-4 flex items-center justify-between bg-slate-50 p-4 rounded-lg border border-slate-100">
            <span className="text-sm text-slate-700 font-medium truncate">{file.name}</span>
            <button
              onClick={handleUpload}
              disabled={uploading}
              className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors disabled:opacity-50"
            >
              {uploading ? 'Uploading...' : 'Deploy Prompt'}
            </button>
          </div>
        )}

        {status && (
          <div className={`mt-6 p-4 rounded-md flex items-center gap-3 ${status.type === 'success' ? 'bg-green-50 text-green-800 border border-green-100' : 'bg-red-50 text-red-800 border border-red-100'}`}>
            {status.type === 'success' ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            <span className="text-sm font-medium">{status.message}</span>
          </div>
        )}
      </div>
    </div>
  );
}
