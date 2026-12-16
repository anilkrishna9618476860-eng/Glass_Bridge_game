import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, CheckCircle2 } from 'lucide-react';
import { WINNER_FORM_URL } from '../config/forms';

export default function WinnerRegistrationPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const colors = ['#ff2a85', '#ffd700', '#ffffff', '#f472b6', '#38bdf8', '#c084fc'];
    confetti({
      particleCount: 130,
      spread: 95,
      origin: { y: 0.55 },
      colors,
    });

    const t1 = setTimeout(() => {
      confetti({
        particleCount: 85,
        angle: 60,
        spread: 65,
        origin: { x: 0.12, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 85,
        angle: 120,
        spread: 65,
        origin: { x: 0.88, y: 0.65 },
        colors,
      });
    }, 350);

    return () => {
      clearTimeout(t1);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto animate-page-in">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(255,42,133,0.28)_0%,rgba(255,215,0,0.08)_35%,rgba(5,2,8,0.85)_75%)] pointer-events-none" />

      <div className="relative my-auto max-w-3xl w-full glass-panel-strong rounded-3xl p-6 sm:p-8 text-center border-pink-400/70 shadow-[0_0_90px_rgba(255,42,133,0.55)]">
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-pink-500/25 to-amber-400/20 border border-amber-300/60 flex items-center justify-center text-amber-300 shadow-[0_0_32px_rgba(255,215,0,0.45)] animate-float-slow">
          <Trophy className="w-8 h-8" />
        </div>

        {!formSubmitted ? (
          <>
            <h2 className="font-display font-black text-2xl sm:text-3xl tracking-wider text-white neon-text-pink mb-3">
              🏆 Congratulations! You&apos;ve Made It!
            </h2>

            <p className="font-tech text-sm sm:text-base text-pink-100/90 max-w-2xl mx-auto mb-6 leading-relaxed">
              You have successfully crossed all 10 rows of the Glass Bridge! Your determination,
              logical thinking, and problem-solving skills have brought you to the finish line.
              Please complete the Winner Registration Form to celebrate your achievement!
            </p>

            <div className="w-full rounded-2xl overflow-hidden border border-white/15 bg-white/5 mb-6">
              <iframe
                src={WINNER_FORM_URL}
                title="Winner Registration Form"
                className="w-full h-[420px] sm:h-[480px] border-0"
                loading="lazy"
              >
                Loading…
              </iframe>
            </div>

            <button
              type="button"
              onClick={() => setFormSubmitted(true)}
              className="neon-btn inline-flex items-center gap-2.5 px-8 py-3.5 rounded-2xl font-display font-bold tracking-[0.16em] text-white text-sm sm:text-base cursor-pointer"
            >
              <CheckCircle2 className="w-5 h-5" />
              I&apos;ve Submitted My Winner Form
            </button>
          </>
        ) : (
          <div className="py-4 sm:py-6 space-y-5 text-center">
            <h2 className="font-display font-black text-2xl sm:text-3xl tracking-wider text-white neon-text-pink">
              🎉 YOU DID IT! YOU CONQUERED THE GLASS BRIDGE! 🎉
            </h2>

            <p className="font-display font-bold text-lg sm:text-xl text-amber-300 tracking-wide">
              Congratulations, Champion!
            </p>

            <div className="space-y-4 font-tech text-sm sm:text-base text-pink-100/95 max-w-xl mx-auto leading-relaxed">
              <p>
                You faced every challenge, crossed all 10 rows, and proved your determination.
                Every step tested your courage and logic, and you made it to the other side!
              </p>
              <p className="font-semibold text-white">
                You are officially a Glass Bridge Champion!
              </p>
              <p>
                Thank you for participating in The Glass Bridge Challenge. Keep learning, keep
                solving, and keep achieving!
              </p>
              <p className="text-amber-200 font-medium">
                🌟 Your journey doesn&apos;t end here. This is just another step towards greater
                achievements!
              </p>
            </div>

            <p className="pt-2 font-display font-semibold tracking-wider text-pink-300 text-sm sm:text-base">
              — Team The Glass Bridge
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
