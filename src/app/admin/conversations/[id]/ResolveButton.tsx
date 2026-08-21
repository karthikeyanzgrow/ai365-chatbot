'use client';

import { useState } from 'react';
import { CheckCircle2, CheckCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ResolveButton({ chatId, initialStatus }: { chatId: string, initialStatus: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  if (initialStatus === 'resolved') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
        <CheckCircle2 className="w-4 h-4" />
        Resolved
      </span>
    );
  }

  const handleResolve = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/chats/${chatId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'resolved' })
      });
      
      if (res.ok) {
        router.refresh();
      } else {
        console.error('Failed to resolve chat');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleResolve}
      disabled={loading}
      className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium rounded-md transition-all shadow-[0_0_15px_rgba(99,102,241,0.2)] hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] disabled:opacity-50"
    >
      <CheckCircle className="w-4 h-4" />
      {loading ? 'Resolving...' : 'Mark as Resolved'}
    </button>
  );
}
