import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#000000] flex items-center justify-center p-4 text-center">
      <div className="max-w-md w-full space-y-6">
        <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto">
          <Compass className="w-8 h-8 animate-spin" style={{ animationDuration: '10s' }} />
        </div>

        <div>
          <span className="text-xs font-mono text-amber-500 uppercase font-bold tracking-widest">
            ERROR 404 // SIGNAL LOST
          </span>
          <h1 className="text-3xl font-extrabold text-white font-heading mt-2">
            Airframe Coordinates Not Found
          </h1>
          <p className="text-sm text-slate-400 font-sub mt-2">
            The requested airframe, flight specification, or document route does not exist or has been decommissioned.
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 text-black hover:bg-amber-400 font-heading text-xs font-bold uppercase tracking-wider transition-colors shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Fleet Control</span>
          </Link>
        </div>
      </div>
    </div>
  );
}