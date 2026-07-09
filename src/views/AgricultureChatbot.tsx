import React, { useState, useRef, useEffect } from 'react';
import { services } from '../lib/services';
import { ChatMessage } from '../types';
import { Sparkles, MessageSquare, Send, Globe2, Bot, User, Trash2, Volume2 } from 'lucide-react';
import { speechService } from '../lib/SpeechService';
import VoiceButton from '../components/VoiceButton';

export default function AgricultureChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'bot',
      text: "Namaste! I am your AgriSphere AI Advisor. I can give you advice regarding crop selections, fertilizer dosages, government programs, or local pest remedies. I support English, Hindi (हिंदी), and Telugu (తెలుగు).\n\nHow can I help you optimize your farm today?",
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [language, setLanguage] = useState('English');
  const [loading, setLoading] = useState(false);
  
  // Voice Assistant states
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [autoDetect, setAutoDetect] = useState(true); // Default to auto-detecting language from character scripts
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(true); // Oral readback enabled by default
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<ChatMessage[]>([]);
  const languageRef = useRef(language);

  // Keep references updated to bypass closure traps
  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    languageRef.current = language;
  }, [language]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Handle active speech status polling (makes state fully robust to browser interrupts)
  useEffect(() => {
    const interval = setInterval(() => {
      setIsSpeaking(speechService.isSpeakingActive());
    }, 400);
    return () => clearInterval(interval);
  }, []);

  // Stop speaking when user exits this view
  useEffect(() => {
    return () => {
      speechService.stopSpeaking();
    };
  }, []);

  // Handle starting voice recognition
  const handleStartListening = () => {
    setErrorMessage(null);
    
    // Unlocks speechSynthesis on user gesture
    speechService.unlockSpeechSynthesis();

    speechService.startListening(
      languageRef.current,
      (text, isFinal) => {
        setInputText(text);

        if (!isFinal) {
          // If the recognition result is not final yet, only show it in the input and don't send yet
          return;
        }

        // Auto-detect language script from recognized string
        let detectedLanguage = languageRef.current;
        if (autoDetect) {
          if (/[\u0c00-\u0c7f]/.test(text)) {
            detectedLanguage = 'Telugu';
            setLanguage('Telugu');
          } else if (/[\u0900-\u097f]/.test(text)) {
            detectedLanguage = 'Hindi';
            setLanguage('Hindi');
          } else {
            detectedLanguage = 'English';
            setLanguage('English');
          }
        }

        // Send recognized text to the existing Farm Agent automatically
        handleSend(undefined, text, detectedLanguage);
      },
      (errorMsg) => {
        setErrorMessage(errorMsg);
      },
      () => {
        setIsListening(false);
      }
    );
    setIsListening(true);
  };

  // Handle stopping voice recognition manually
  const handleStopListening = () => {
    speechService.stopListening();
    setIsListening(false);
  };

  // Handle stopping voice synthesis playback
  const handleStopSpeaking = () => {
    speechService.stopSpeaking();
    setIsSpeaking(false);
  };

  const handleSend = async (e?: React.FormEvent, textToSend?: string, customLanguage?: string) => {
    if (e) e.preventDefault();
    const queryText = textToSend !== undefined ? textToSend : inputText;
    if (!queryText.trim()) return;

    const activeLanguage = customLanguage || languageRef.current;

    // Unlocks speechSynthesis on user gesture
    speechService.unlockSpeechSynthesis();

    // Stop any speech output when sending a new message
    speechService.stopSpeaking();

    const userMsg: ChatMessage = {
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    try {
      const chatHistoryForGemini = messagesRef.current.slice(-6).map(m => ({
        sender: m.sender,
        text: m.text
      }));

      const response = await services.sendChatMessage(userMsg.text, activeLanguage, chatHistoryForGemini);
      
      const botMsg: ChatMessage = {
        sender: 'bot',
        text: response.response,
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, botMsg]);

      // Speak response back if output oral is enabled
      if (voiceOutputEnabled) {
        // Speak in user's current selected language
        speechService.speak(botMsg.text, activeLanguage);
        setIsSpeaking(true);
      }
    } catch (err: any) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: "I am experiencing heavy server strain right now. Please verify your GEMINI_API_KEY in Settings if you're running custom models.",
          timestamp: new Date().toLocaleTimeString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    speechService.stopSpeaking();
    setMessages([
      {
        sender: 'bot',
        text: "Conversation cleared. Feel free to ask more agricultural questions!",
        timestamp: new Date().toLocaleTimeString()
      }
    ]);
  };

  return (
    <div className="h-[calc(100vh-170px)] flex flex-col justify-between font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-100 pb-3 flex-shrink-0">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Bot className="w-6 h-6 text-emerald-600" />
            AgriSphere AI Assistant
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">Google Gemini LLM conversational system for farming recommendations, pest control, and assistance policies.</p>
        </div>
        
        {/* Selector Header info */}
        <div className="mt-3 md:mt-0 flex gap-2 items-center">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
            <Globe2 className="w-3.5 h-3.5" /> Language:
          </span>
          <select
            value={language}
            onChange={(e) => {
              setLanguage(e.target.value);
              speechService.stopSpeaking();
            }}
            className="text-xs py-1 px-2.5 bg-white border border-slate-200 rounded-lg outline-none font-bold"
          >
            <option value="English">English</option>
            <option value="Hindi">Hindi (हिंदी)</option>
            <option value="Telugu">Telugu (తెలుగు)</option>
          </select>
          <button
            onClick={clearChat}
            className="text-slate-400 hover:text-rose-600 p-1.5 rounded-lg border border-transparent hover:border-slate-100 transition"
            title="Clear Chat History"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto py-6 px-2 space-y-4 my-3 scrollbar-thin scrollbar-thumb-slate-200">
        {messages.map((m, idx) => {
          const isBot = m.sender === 'bot';
          return (
            <div key={idx} className={`flex gap-4 max-w-3xl ${isBot ? 'mr-auto text-left' : 'ml-auto flex-row-reverse text-right'}`}>
              
              {/* Icon badge */}
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm ${
                isBot ? 'bg-slate-900 border border-slate-800 text-emerald-400' : 'bg-emerald-600 text-white'
              }`}>
                {isBot ? <Sparkles className="w-4 h-4 animate-pulse" /> : <User className="w-4 h-4" />}
              </div>

              {/* Text Message Card */}
              <div className={`rounded-2xl p-4 border shadow-sm leading-relaxed text-sm ${
                isBot 
                  ? 'bg-white text-slate-800 border-slate-100' 
                  : 'bg-emerald-50 text-emerald-900 border-emerald-100/50 text-left'
              }`}>
                <div className="whitespace-pre-wrap font-sans font-medium" style={{ wordBreak: 'break-word' }}>
                  {m.text}
                </div>
                
                {/* Audio readout button for individual bot messages */}
                {isBot && (
                  <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => speechService.speak(m.text, language)}
                      className="text-slate-400 hover:text-emerald-600 flex items-center gap-1 text-[10px] font-bold transition uppercase tracking-wider"
                      title="Read aloud"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Speak Reply
                    </button>
                  </div>
                )}
                
                <span className="block text-[10px] text-slate-400 font-bold font-mono mt-2 uppercase">{m.timestamp}</span>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex gap-4 max-w-lg mr-auto text-left">
            <div className="w-8 h-8 rounded-xl bg-slate-900 flex items-center justify-center text-emerald-400">
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>
            <div className="rounded-2xl p-4 bg-white border border-slate-100 shadow-sm flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce" />
              <span className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 bg-emerald-600 rounded-full animate-bounce [animation-delay:0.4s]" />
              <span className="text-xs text-slate-400 font-bold ml-1 uppercase">AI formulation...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Voice Assistant Toggles bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-2 mb-2 text-xs font-semibold text-slate-500">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <label className="flex items-center gap-1.5 cursor-pointer hover:text-slate-700 transition">
            <input
              type="checkbox"
              checked={autoDetect}
              onChange={(e) => setAutoDetect(e.target.checked)}
              className="rounded text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5 border-slate-300"
            />
            <span>Auto-detect language (Hindi/Telugu/English)</span>
          </label>

          <label className="flex items-center gap-1.5 cursor-pointer hover:text-slate-700 transition md:border-l border-slate-200 md:pl-4">
            <input
              type="checkbox"
              checked={voiceOutputEnabled}
              onChange={(e) => setVoiceOutputEnabled(e.target.checked)}
              className="rounded text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5 border-slate-300"
            />
            <span>Read aloud replies (TTS)</span>
          </label>
        </div>
        
        {isListening && (
          <span className="text-[10px] text-emerald-600 font-extrabold flex items-center gap-1 animate-pulse uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
            🎙️ Mic Active
          </span>
        )}
      </div>

      {/* Input Form Footer */}
      <form onSubmit={handleSend} className="bg-white border border-slate-150 rounded-2xl p-2.5 flex gap-2 items-center flex-shrink-0 shadow-md shadow-slate-100/40">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={`Type message or tap mic to speak in ${language}...`}
          className="flex-1 py-2 px-3 text-sm border-0 outline-none placeholder:text-slate-400/80 focus:ring-0 font-sans font-medium"
        />

        {/* Microphone and Speaking controller integrations */}
        <VoiceButton
          isListening={isListening}
          isSpeaking={isSpeaking}
          onStartListening={handleStartListening}
          onStopListening={handleStopListening}
          onStopSpeaking={handleStopSpeaking}
          language={language}
          isSupported={speechService.isRecognitionSupported()}
          errorMessage={errorMessage}
          onClearError={() => setErrorMessage(null)}
        />

        <button
          type="submit"
          disabled={loading || !inputText.trim()}
          className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-xl transition duration-150 flex items-center justify-center flex-shrink-0 disabled:opacity-40 shadow-md shadow-emerald-650/10"
        >
          <Send className="w-4.5 h-4.5" />
        </button>
      </form>
    </div>
  );
}

