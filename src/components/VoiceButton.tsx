import React from 'react';
import { Mic, MicOff, Volume2, VolumeX, AlertCircle, Sparkles } from 'lucide-react';

interface VoiceButtonProps {
  isListening: boolean;
  isSpeaking: boolean;
  onStartListening: () => void;
  onStopListening: () => void;
  onStopSpeaking: () => void;
  language: string;
  isSupported: boolean;
  errorMessage: string | null;
  onClearError: () => void;
}

export default function VoiceButton({
  isListening,
  isSpeaking,
  onStartListening,
  onStopListening,
  onStopSpeaking,
  language,
  isSupported,
  errorMessage,
  onClearError
}: VoiceButtonProps) {
  const lastClickRef = React.useRef(0);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const now = Date.now();
    if (now - lastClickRef.current < 500) {
      console.log('[Voice Assistant Debug] Mic button click ignored (debounced to prevent double-trigger).');
      return;
    }
    lastClickRef.current = now;

    console.log('[Voice Assistant Debug] Mic button clicked. isListening state:', isListening);
    if (isListening) {
      onStopListening();
    } else {
      onStartListening();
    }
  };
  
  if (!isSupported) {
    return (
      <div className="flex items-center gap-1.5 p-2 rounded-xl bg-rose-50 text-rose-600 text-xs font-semibold border border-rose-100">
        <MicOff className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Voice not supported in this browser</span>
      </div>
    );
  }

  return (
    <div className="relative flex items-center gap-2">
      {/* Error Tooltip bubble */}
      {errorMessage && (
        <div className="absolute bottom-full mb-3 right-0 w-64 p-3 bg-slate-900 text-white text-xs rounded-xl shadow-xl border border-slate-800 flex items-start gap-2 z-50 animate-in fade-in slide-in-from-bottom-2 duration-150">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-bold text-amber-300">Voice Assistant Note</p>
            <p className="text-slate-350 mt-0.5 font-medium">{errorMessage}</p>
          </div>
          <button 
            type="button" 
            onClick={onClearError} 
            className="text-slate-400 hover:text-white font-bold px-1.5 py-0.5 rounded text-xs bg-slate-800"
          >
            ✕
          </button>
        </div>
      )}

      {/* Speaking Stop Control */}
      {isSpeaking && (
        <button
          type="button"
          onClick={onStopSpeaking}
          title="Stop Spoken Feedback"
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold transition-all duration-200 animate-pulse shadow-sm shadow-amber-100"
        >
          <VolumeX className="w-4 h-4 text-amber-600" />
          <span className="hidden sm:inline">Mute AI Voice</span>
        </button>
      )}

      {/* Listening State Label */}
      {isListening && (
        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-800 text-xs font-bold animate-pulse">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
          </span>
          <span>Listening in {language}...</span>
        </div>
      )}

      {/* Microphone Trigger Button */}
      <button
        type="button"
        onClick={handleClick}
        className={`relative p-3.5 rounded-xl transition-all duration-300 flex items-center justify-center flex-shrink-0 shadow-md ${
          isListening
            ? 'bg-rose-600 text-white hover:bg-rose-700 animate-pulse scale-105 shadow-rose-100'
            : 'bg-emerald-50 hover:bg-emerald-100/90 text-emerald-700 border border-emerald-200/50 hover:border-emerald-300 shadow-slate-100/40'
        }`}
        title={isListening ? 'Stop recording voice' : `Speak in ${language}`}
      >
        {isListening ? (
          <div className="relative">
            <Mic className="w-4.5 h-4.5 z-10 relative" />
            {/* Pulsating soundwaves */}
            <span className="absolute -inset-2 rounded-full border border-rose-350 opacity-40 animate-ping" />
            <span className="absolute -inset-4 rounded-full border border-rose-450 opacity-20 animate-ping [animation-delay:0.3s]" />
          </div>
        ) : (
          <Mic className="w-4.5 h-4.5" />
        )}
      </button>
    </div>
  );
}
