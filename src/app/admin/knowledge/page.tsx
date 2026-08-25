import UploadForm from '../UploadForm';
import { BookOpen } from 'lucide-react';

export default function KnowledgeBasePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">Knowledge Base</h2>
          <p className="text-sm text-slate-500 mt-1">Upload and manage markdown files for your AI assistant to learn from.</p>
        </div>
        <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-sm">
          <BookOpen className="w-5 h-5 text-slate-600" />
        </div>
      </div>

      <UploadForm />
    </div>
  );
}
