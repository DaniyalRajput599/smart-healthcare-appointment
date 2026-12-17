import React from 'react';
import { useParams } from 'react-router-dom';
import { HealthcareLogo } from '../../../components/common/HealthcareLogo';
import { Clock, Volume2 } from 'lucide-react';

export const WaitingRoomDisplayPage: React.FC = () => {
  const { clinicId = 'cln-central' } = useParams();

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col p-6 sm:p-10 select-none">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-6 border-b border-slate-800">
        <HealthcareLogo variant="full" size="lg" />
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            LIVE BROADCAST MODE
          </div>
          <div className="flex items-center gap-2 text-slate-400 text-sm font-mono">
            <Clock className="h-4 w-4" />
            <span>Clinic: {clinicId.toUpperCase()}</span>
          </div>
        </div>
      </div>

      {/* Main Now Serving Card */}
      <div className="flex-1 flex flex-col items-center justify-center my-10 text-center space-y-6">
        <div className="p-4 rounded-3xl bg-teal-500/10 border border-teal-500/30 text-teal-400 inline-flex items-center gap-3 text-lg font-bold">
          <Volume2 className="h-6 w-6 animate-pulse" />
          NOW SERVING / براہ کرم تشریف لائیں
        </div>

        <div className="font-mono text-8xl sm:text-9xl font-black text-white tracking-widest bg-slate-900 border border-slate-800 px-12 py-6 rounded-3xl shadow-2xl">
          A-11
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-bold font-heading text-teal-400">
            Dr. Sarah Johnson
          </h2>
          <p className="text-xl text-slate-300">
            Cardiology Consultation &bull; <strong className="text-white">Room 302, 3rd Floor</strong>
          </p>
        </div>
      </div>

      {/* Next Up Row */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
        <h4 className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-4">
          Next In Line / آئندہ ٹوکنز
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4">
          {['A-12', 'A-13', 'A-14', 'B-04', 'B-05'].map((token, i) => (
            <div
              key={token}
              className="bg-slate-800/80 border border-slate-700/60 p-4 rounded-xl text-center"
            >
              <span className="text-[10px] text-slate-400 uppercase block">Queue #{i + 1}</span>
              <span className="text-2xl font-mono font-bold text-amber-400">{token}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
