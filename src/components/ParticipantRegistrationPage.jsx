import React, { useState } from 'react';
import { ArrowRight, ClipboardList, AlertCircle, Loader2 } from 'lucide-react';
import { PARTICIPANT_FORM_URL } from '../config/forms';

const REGISTRATION_ERROR_MESSAGE =
  'Registration not completed! Please fill in and submit all required fields to enter The Glass Bridge Challenge.';

export default function ParticipantRegistrationPage({ onEnterGame }) {
  const [email, setEmail] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleVerifyAndEnter = async (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage(REGISTRATION_ERROR_MESSAGE);
      return;
    }

    setIsVerifying(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/verify-registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      if (!response.ok) {
        setErrorMessage(REGISTRATION_ERROR_MESSAGE);
        return;
      }

      const data = await response.json();
      if (data?.verified === true) {
        sessionStorage.setItem('gb_registration_verified', 'true');
        onEnterGame();
      } else {
        setErrorMessage(REGISTRATION_ERROR_MESSAGE);
      }
    } catch {
      setErrorMessage(REGISTRATION_ERROR_MESSAGE);
    } finally {
      setIsVerifying(false);
    }
  };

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
            Complete and submit all required fields in the registration form below, then verify
            your submission to enter The Glass Bridge Challenge.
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

        {/* Backend Submission Verification */}
        <form
          onSubmit={handleVerifyAndEnter}
          className="flex flex-col items-center gap-4 pt-4 border-t border-white/10"
        >
          <div className="w-full max-w-md">
            <label
              htmlFor="registration-email"
              className="block text-xs sm:text-sm font-tech text-pink-200 mb-1.5 text-left"
            >
              Enter the Email you submitted in the form above:
            </label>
            <input
              id="registration-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errorMessage) setErrorMessage('');
              }}
              placeholder="participant@example.com"
              className="w-full px-4 py-3 rounded-xl bg-black/50 border border-pink-500/40 text-white placeholder-white/40 focus:outline-none focus:border-pink-400 text-sm sm:text-base"
            />
          </div>

          {errorMessage && (
            <div className="w-full max-w-lg flex items-start gap-2.5 p-3.5 rounded-xl bg-red-500/15 border border-red-400/50 text-red-200 text-xs sm:text-sm text-left">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isVerifying}
            className="neon-btn inline-flex items-center gap-3 px-8 py-3.5 rounded-2xl font-display font-bold tracking-[0.16em] text-white text-sm sm:text-base cursor-pointer disabled:opacity-60 disabled:cursor-wait"
          >
            {isVerifying ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                VERIFYING REGISTRATION...
              </>
            ) : (
              <>
                ENTER THE GLASS BRIDGE
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
