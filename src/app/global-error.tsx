'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ShieldAlert, RefreshCw } from 'lucide-react';

/**
 * Global error boundary for handling top-level application crashes,
 * including Firebase Permission errors emitted by FirebaseErrorListener.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Standard error logging
    console.error('Global Error Boundary caught:', error);
  }, [error]);

  const isPermissionError = error.message.includes('Missing or insufficient permissions');

  return (
    <html>
      <body className="bg-[#070707] text-white font-sans min-h-screen flex items-center justify-center p-6">
        <div className="max-w-xl w-full bg-[#161C21] border border-white/5 p-12 rounded-[2.5rem] shadow-2xl text-center space-y-8 animate-in fade-in zoom-in-95">
          <div className="inline-flex p-6 bg-red-500/10 rounded-3xl text-red-500 border border-red-500/20">
            <ShieldAlert className="h-12 w-12" />
          </div>
          
          <div className="space-y-4">
            <h1 className="text-3xl font-black uppercase tracking-tight">
              {isPermissionError ? 'Security Restriction' : 'System Error'}
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              {isPermissionError 
                ? 'Your access was denied by security rules. Please ensure you are logged in as an authorized admin.'
                : 'An unexpected system failure occurred in the A to Z flow.'}
            </p>
          </div>

          <div className="p-6 bg-black/40 rounded-2xl border border-white/5 text-left overflow-auto max-h-48">
            <code className="text-xs text-red-400 font-mono break-all">
              {error.message}
            </code>
          </div>

          <Button 
            onClick={() => reset()} 
            className="w-full h-16 bg-[#07F1D6] text-black font-black rounded-2xl text-xl uppercase tracking-widest hover:scale-105 transition-all"
          >
            <RefreshCw className="mr-3 h-6 w-6" /> Restart System
          </Button>
        </div>
      </body>
    </html>
  );
}