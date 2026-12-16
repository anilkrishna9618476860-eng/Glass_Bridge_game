import React, { useState } from 'react';
import { ArrowRight, CheckSquare, Square, ClipboardList } from 'lucide-react';
import { PARTICIPANT_FORM_URL } from '../config/forms';

export default function ParticipantRegistrationPage({ onEnterGame }) {
  const [hasSubmitted, setHasSubmitted] = useState(false);

  return (
    <div className="min-h-screen w-full bg-[#06030a] text-white flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 relative overflow-y-auto">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(255,42,133,0.18)_0%,rgba(5,2,8,0.92)_65%)] pointer-events-none" />

      <div className="relative z-10 w-full max-w-3xl glass-panel-strong rounded-3xl p-5 sm:p-8 border border-pink-500/40 shadow-[0_0_60px_rgba(255,42,133,0.22)]">
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-12 h-12 mb-3 rounded-2xl bg-pink-500/20 border border-pink-400/50 flex items-center justify-center text-pink-300">
            <ClipboardList className="w-6 h-6" />
          </div>
          <h1 className="font-display font-black text-2xl sm:text-3xl tracking-wider text-white neon-text-pink mb-2">
            PARTICIPANT REGISTRATION
          </h1>
          <p className="font-tech text-sm sm:text-base text-pink-200/90 max-w-xl">
            Complete and submit the registration form below before entering the Glass Bridge Game.
          </p>
        </div>

        {/* Responsive Google Form Embed */}
        <div className="w-full rounded-2xl overflow-hidden border border-white/15 bg-white/5 mb-6">
          <iframe
            src={PARTICIPANT_FORM_URL}
            title="Participant Registration Form"
            className="w-full h-[460px] sm:h-[540px] border-0"
            loading="lazy"
          >
            Loading…
          </iframe>
        </div>

        {/* Reliable confirmation step (cross-origin iframe submission cannot be auto-detected) */}
        <div className="flex flex-col items-center gap-4 pt-2 border-t border-white/10">
          <button
            type="button"
            onClick={() => setHasSubmitted((prev) => !prev)}
            className="inline-flex items-center gap-2.5 text-sm sm:text-base text-pink-100 hover:text-white cursor-pointer select-none"
          >
            {hasSubmitted ? (
              <CheckSquare className="w-5 h-5 text-pink-400 shrink-0" />
            ) : (
              <Square className="w-5 h-5 text-pink-400/70 shrink-0" />
            )}
            <span>I have completed and submitted the Participant Registration Form above</span>
          </button>

          <button
            type="button"
            disabled={!hasSubmitted}
            onClick={onEnterGame}
            className={`neon-btn inline-flex items-center gap-3 px-8 py-3.5 rounded-2xl font-display font-bold tracking-[0.18em] text-sm sm:text-base transition-opacity ${
              hasSubmitted
                ? 'text-white cursor-pointer opacity-100'
                : 'text-white/50 cursor-not-allowed opacity-50'
            }`}
          >
            ENTER THE GLASS BRIDGE
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
