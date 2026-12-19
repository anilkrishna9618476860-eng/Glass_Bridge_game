import React, { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PARTICIPANT_FORM_URL } from '../config/forms';

export default function ParticipantRegistrationPage({ onEnterGame }) {
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const hasInitialLoadRef = useRef(false);
  const initialLoadTimeRef = useRef(0);

  const handleIframeLoad = () => {
    if (!hasInitialLoadRef.current) {
      hasInitialLoadRef.current = true;
      initialLoadTimeRef.current = Date.now();
      return;
    }

    // Ignore immediate double-load/redirect events during initial form mount
    if (Date.now() - initialLoadTimeRef.current > 1000) {
      setIsFormSubmitted(true);
    }
  };

  const handleEnterGame = () => {
    if (!isFormSubmitted) {
      return;
    }
    sessionStorage.setItem('gb_registration_verified', 'true');
    onEnterGame();
  };

  return (
    <div className="fixed inset-0 flex flex-col bg-[#06030a] overflow-hidden">
      <iframe
        src={PARTICIPANT_FORM_URL}
        title="Participant Registration Form"
        className="flex-1 w-full h-full border-0"
        onLoad={handleIframeLoad}
      />

      {isFormSubmitted && (
        <div className="shrink-0 flex justify-center py-4 px-4 bg-[#06030a] border-t border-white/10">
          <button
            type="button"
            onClick={handleEnterGame}
            className="neon-btn inline-flex items-center gap-3 px-8 py-3.5 rounded-2xl font-display font-bold tracking-[0.16em] text-white text-sm sm:text-base cursor-pointer"
          >
            ENTER THE GLASS BRIDGE
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
