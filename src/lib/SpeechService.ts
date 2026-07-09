/**
 * SpeechService.ts
 * Robust wrapper for browser-native Web Speech API (SpeechRecognition and SpeechSynthesis).
 * Fully compatible with TypeScript, supporting English, Telugu, and Hindi languages.
 */

export interface SpeechRecognitionResultEvent {
  resultIndex: number;
  results: {
    length: number;
    [key: number]: {
      [key: number]: {
        transcript: string;
      };
      isFinal: boolean;
    };
  };
}

export interface SpeechRecognitionErrorEvent {
  error: string;
  message?: string;
}

// Map user-friendly language names to Web Speech language codes
// English (en-US), Telugu (te-IN), Hindi (hi-IN)
export const LANGUAGE_LOCALE_MAP: Record<string, string> = {
  English: 'en-US',
  Hindi: 'hi-IN',
  Telugu: 'te-IN'
};

class SpeechService {
  private recognition: any = null;
  private isListeningActive = false;

  // Bound speechSynthesis functions to guarantee correct context and prevent 'Illegal invocation'
  private speakFn: ((utterance: SpeechSynthesisUtterance) => void) | null = null;
  private cancelFn: (() => void) | null = null;
  private getVoicesFn: (() => SpeechSynthesisVoice[]) | null = null;

  // Queued speaking state to avoid overlapping audio calls
  private utteranceQueue: SpeechSynthesisUtterance[] = [];
  private isProcessingQueue = false;

  // 15-second silence timer to auto-stop recognition
  private silenceTimeout: any = null;

  private startSilenceTimer(): void {
    this.clearSilenceTimer();
    console.log('[Voice Assistant Debug] (File: SpeechService.ts) Starting 15-second silence timer.');
    this.silenceTimeout = setTimeout(() => {
      console.log('[Voice Assistant Debug] (File: SpeechService.ts, Line 53) 15 seconds of silence reached. Automatically stopping recognition.');
      this.stopListening();
    }, 15000);
  }

  private clearSilenceTimer(): void {
    if (this.silenceTimeout) {
      clearTimeout(this.silenceTimeout);
      this.silenceTimeout = null;
      console.log('[Voice Assistant Debug] Silence timer cleared.');
    }
  }

  constructor() {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const isSupported = !!SpeechRecognition;
    const hasSynthesis = typeof window !== 'undefined' && 'speechSynthesis' in window;
    
    console.log('[Voice Assistant Debug] Browser support:', {
      SpeechRecognition: isSupported,
      SpeechSynthesis: hasSynthesis
    });

    if (SpeechRecognition) {
      // Initialize shared recognition instance
      this.recognition = new SpeechRecognition();
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.maxAlternatives = 1;
    }

    if (hasSynthesis) {
      const synth = window.speechSynthesis;
      try {
        // Explicitly bind context to avoid illegal invocation or lost context in strict environments
        this.speakFn = synth.speak.bind(synth);
        this.cancelFn = synth.cancel.bind(synth);
        this.getVoicesFn = synth.getVoices.bind(synth);
        console.log('[Voice Assistant Debug] SpeechSynthesis context successfully bound.');
      } catch (err) {
        console.error('[Voice Assistant Debug] Failed to bind SpeechSynthesis context:', err);
      }
    }
  }

  /**
   * Safe getter for checked & bound speech synthesis capabilities
   */
  private getSynth() {
    if (!this.speakFn || !this.cancelFn || !this.getVoicesFn) {
      return null;
    }
    return {
      speak: this.speakFn,
      cancel: this.cancelFn,
      getVoices: this.getVoicesFn
    };
  }

  /**
   * Check if speech recognition is available in the user's browser
   */
  public isRecognitionSupported(): boolean {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    return !!SpeechRecognition;
  }

  /**
   * Helper to request mic permission and ensure it is granted
   */
  public async requestMicPermission(): Promise<boolean> {
    console.log('[Voice Assistant Debug] Microphone permission: Requesting stream...');
    try {
      if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.warn('[Voice Assistant Debug] Microphone permission: mediaDevices.getUserMedia not available, falling back to SpeechRecognition auto-prompt.');
        return true;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      console.log('[Voice Assistant Debug] Microphone permission: Granted.');
      // Clean up stream right away to avoid active indicator staying on
      stream.getTracks().forEach(track => track.stop());
      return true;
    } catch (err: any) {
      console.warn('[Voice Assistant Debug] Microphone permission: getUserMedia threw error, checking type:', err);
      if (err && (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError')) {
        console.error('[Voice Assistant Debug] Microphone permission: Explicitly Denied.');
        return false;
      }
      console.log('[Voice Assistant Debug] Microphone permission: Non-denial error, proceeding with SpeechRecognition auto-prompt fallback.');
      return true;
    }
  }

  /**
   * Pre-unlock speech synthesis in response to a user click gesture.
   * This is a critical fix to prevent the browser from blocking synthesis triggered asynchronously.
   */
  public unlockSpeechSynthesis(): void {
    const synth = this.getSynth();
    if (!synth) return;
    try {
      console.log('[Voice Assistant Debug] Pre-unlocking SpeechSynthesis via user gesture.');
      synth.cancel();
      const silentUtterance = new SpeechSynthesisUtterance('');
      silentUtterance.volume = 0;
      synth.speak(silentUtterance);
    } catch (err) {
      console.warn('[Voice Assistant Debug] Failed to pre-unlock SpeechSynthesis:', err);
    }
  }

  /**
   * Start listening for voice input in the selected language
   */
  public async startListening(
    language: string,
    onResult: (text: string, isFinal: boolean) => void,
    onError: (errorMsg: string) => void,
    onEnd: () => void
  ): Promise<void> {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.error('[Voice Assistant Debug] Speech recognition is not supported in this browser.');
      onError('Speech recognition is not supported in this browser. Please use Google Chrome or Microsoft Edge.');
      onEnd();
      return;
    }

    // Clear event handlers of previous session temporarily to prevent leakages
    if (this.recognition) {
      console.log('[Voice Assistant Debug] (File: SpeechService.ts) Clearing existing event handlers before start.');
      try {
        this.recognition.onstart = null;
        this.recognition.onaudiostart = null;
        this.recognition.onaudioend = null;
        this.recognition.onsoundstart = null;
        this.recognition.onsoundend = null;
        this.recognition.onspeechstart = null;
        this.recognition.onspeechend = null;
        this.recognition.onresult = null;
        this.recognition.onerror = null;
        this.recognition.onend = null;
        
        // Commented out to prevent immediate stopping / aborting that breaks recognition
        // console.log('[Voice Assistant Debug] (File: SpeechService.ts, Line 191) Called recognition.abort()');
        // this.recognition.abort();
      } catch (err) {
        console.warn('[Voice Assistant Debug] Error clearing previous handlers:', err);
      }
    }

    this.isListeningActive = false;
    this.clearSilenceTimer();

    // Request / verify mic permission
    const hasPermission = await this.requestMicPermission();
    if (!hasPermission) {
      onError('Microphone permission denied. Please allow microphone access in your browser settings.');
      onEnd();
      return;
    }

    try {
      // Re-use or single initialize the SpeechRecognition instance to guarantee only one instance exists
      if (!this.recognition) {
        this.recognition = new SpeechRecognition();
      }
      
      this.recognition.continuous = true;
      this.recognition.interimResults = true;
      this.recognition.maxAlternatives = 1;

      const locale = LANGUAGE_LOCALE_MAP[language] || 'en-US';
      this.recognition.lang = locale;
      console.log(`[Voice Assistant Debug] (File: SpeechService.ts) Initializing recognition for locale: ${locale} (${language})`);

      this.recognition.onstart = () => {
        console.log('[Voice Assistant Debug] (File: SpeechService.ts) Callback: onstart. Recognition started.');
        this.isListeningActive = true;
        this.startSilenceTimer();
      };

      this.recognition.onaudiostart = () => {
        console.log('[Voice Assistant Debug] (File: SpeechService.ts) Callback: onaudiostart. Audio capturing started.');
      };

      this.recognition.onaudioend = () => {
        console.log('[Voice Assistant Debug] (File: SpeechService.ts) Callback: onaudioend. Audio capturing ended.');
      };

      this.recognition.onsoundstart = () => {
        console.log('[Voice Assistant Debug] (File: SpeechService.ts) Callback: onsoundstart. Sound detected. Clearing silence timer.');
        this.clearSilenceTimer();
      };

      this.recognition.onsoundend = () => {
        console.log('[Voice Assistant Debug] (File: SpeechService.ts) Callback: onsoundend. Sound detection ended.');
      };

      this.recognition.onspeechstart = () => {
        console.log('[Voice Assistant Debug] (File: SpeechService.ts) Callback: onspeechstart. User started speaking. Clearing silence timer.');
        this.clearSilenceTimer();
      };

      this.recognition.onspeechend = () => {
        console.log('[Voice Assistant Debug] (File: SpeechService.ts) Callback: onspeechend. Speech ended.');
      };

      this.recognition.onresult = (event: SpeechRecognitionResultEvent) => {
        console.log('[Voice Assistant Debug] (File: SpeechService.ts) Callback: onresult. Recognition result received.');
        this.clearSilenceTimer();
        
        let interimTranscript = '';
        let finalTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const result = event.results[i];
          if (result) {
            const transcriptSegment = result[0]?.transcript || '';
            if (result.isFinal) {
              finalTranscript += transcriptSegment;
            } else {
              interimTranscript += transcriptSegment;
            }
          }
        }
        
        console.log('[Voice Assistant Debug] (File: SpeechService.ts) onresult details:', {
          finalTranscript,
          interimTranscript,
          resultIndex: event.resultIndex
        });

        if (finalTranscript && finalTranscript.trim()) {
          console.log('[Voice Assistant Debug] (File: SpeechService.ts) Final transcript received:', finalTranscript);
          onResult(finalTranscript.trim(), true);
          
          // Stop recognition only AFTER a valid transcript is received
          this.stopListening();
        } else if (interimTranscript && interimTranscript.trim()) {
          console.log('[Voice Assistant Debug] (File: SpeechService.ts) Interim transcript received:', interimTranscript);
          onResult(interimTranscript.trim(), false);
        }
      };

      this.recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        console.log('[Voice Assistant Debug] (File: SpeechService.ts) Callback: onerror. Error code:', event.error);
        this.clearSilenceTimer();
        if (event.error === 'aborted' || event.error === 'no-speech') {
          console.log('[Voice Assistant Debug] Speech recognition event (benign):', event.error);
        } else {
          console.warn('[Voice Assistant Debug] Speech recognition error occurred:', event.error, event);
        }
        
        if (event.error === 'aborted') {
          // Manual stop/abort is benign, don't trigger error
          return;
        }

        let userMessage = 'Speech recognition issue.';
        if (event.error === 'not-allowed') {
          userMessage = 'Microphone permission denied. Please allow microphone access in your browser settings.';
        } else if (event.error === 'no-speech') {
          userMessage = 'No speech detected. Please speak louder or closer to your mic.';
        } else if (event.error === 'network') {
          userMessage = 'Network connectivity issue. Please check your internet connection.';
        } else {
          userMessage = `Speech error: ${event.error}`;
        }
        onError(userMessage);
      };

      this.recognition.onend = () => {
        console.log('[Voice Assistant Debug] (File: SpeechService.ts) Callback: onend. Recognition ended.');
        this.clearSilenceTimer();
        this.isListeningActive = false;
        onEnd();
      };

      // Always execute speechSynthesis.cancel() before speaking / listening to avoid microphone feedback
      this.stopSpeaking();

      console.log('[Voice Assistant Debug] Executing recognition.start()...');
      this.recognition.start();
      console.log('[Voice Assistant Debug] recognition.start() executed successfully.');
    } catch (err: any) {
      this.clearSilenceTimer();
      console.error('[Voice Assistant Debug] Failed to launch recognition service:', err);
      onError(err.message || 'Failed to start speech recording.');
      onEnd();
    }
  }

  /**
   * Stop speech recognition manually
   */
  public stopListening(): void {
    this.clearSilenceTimer();
    if (this.recognition && this.isListeningActive) {
      try {
        console.log('[Voice Assistant Debug] (File: SpeechService.ts, Line 353) Called recognition.stop()');
        this.recognition.stop();
        console.log('[Voice Assistant Debug] Called recognition.stop().');
      } catch (err) {
        console.warn('[Voice Assistant Debug] Error while stopping recognition:', err);
      }
      this.isListeningActive = false;
    }
  }

  /**
   * Wait until voices are loaded asynchronously before calling speechSynthesis.speak()
   */
  private getVoicesAsync(): Promise<SpeechSynthesisVoice[]> {
    return new Promise((resolve) => {
      const synth = this.getSynth();
      if (!synth) {
        resolve([]);
        return;
      }
      let voices = synth.getVoices();
      if (voices.length > 0) {
        resolve(voices);
        return;
      }
      // If voices are empty, listen for changes
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = () => {
          const updatedSynth = this.getSynth();
          resolve(updatedSynth ? updatedSynth.getVoices() : []);
        };
      }
      // Timeout fallback
      setTimeout(() => {
        const updatedSynth = this.getSynth();
        resolve(updatedSynth ? updatedSynth.getVoices() : []);
      }, 350);
    });
  }

  /**
   * Speaks the provided text using the Web Speech Synthesis API
   */
  public async speak(text: string, language: string): Promise<void> {
    const synth = this.getSynth();
    if (!synth) {
      console.warn('[Voice Assistant Debug] Speech synthesis not supported or correctly bound.');
      return;
    }

    // Always execute speechSynthesis.cancel() before speaking to reset state
    this.stopSpeaking();

    // Clean up markdown/extra symbols from LLM response for a smoother speech read
    const cleanText = text
      .replace(/[*#`_\-~]/g, '') // strip markdown markers
      .replace(/\[.*?\]/g, '') // remove bracket content
      .trim();

    if (!cleanText) return;

    // Split speech into smaller chunks
    const chunks = this.splitTextIntoChunks(cleanText, 160);

    // Wait until voices are loaded
    console.log('[Voice Assistant Debug] Loading browser voices...');
    const voices = await this.getVoicesAsync();
    
    const targetLocale = LANGUAGE_LOCALE_MAP[language] || 'en-US';
    console.log(`[Voice Assistant Debug] Enqueuing ${chunks.length} chunks for synthesis.`);

    for (let i = 0; i < chunks.length; i++) {
      const utterance = new SpeechSynthesisUtterance(chunks[i]);
      utterance.lang = targetLocale;

      // Find the best voice matching targetLocale
      const matchedVoice = voices.find(v => 
        v.lang.toLowerCase() === targetLocale.toLowerCase() ||
        v.lang.toLowerCase().startsWith(targetLocale.split('-')[0].toLowerCase())
      );

      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      this.utteranceQueue.push(utterance);
    }

    // Kick off queue processing
    this.processQueue();
  }

  /**
   * Process the speech utterance queue sequentially to prevent overlapping calls.
   * Ensures speechSynthesis.cancel() is executed before starting each utterance.
   */
  private processQueue(): void {
    const synth = this.getSynth();
    if (!synth) return;

    if (this.isProcessingQueue) {
      console.log('[Voice Assistant Debug] Queue is already processing an utterance.');
      return;
    }

    if (this.utteranceQueue.length === 0) {
      console.log('[Voice Assistant Debug] Utterance queue is empty.');
      return;
    }

    const nextUtterance = this.utteranceQueue.shift();
    if (!nextUtterance) {
      return;
    }

    this.isProcessingQueue = true;

    nextUtterance.onstart = () => {
      console.log('[Voice Assistant Debug] Speech started (Queued utterance started playback).');
    };

    nextUtterance.onend = () => {
      console.log('[Voice Assistant Debug] Speech ended (Queued utterance completed).');
      this.isProcessingQueue = false;
      // Schedule the next utterance
      setTimeout(() => this.processQueue(), 50);
    };

    nextUtterance.onerror = (err: any) => {
      if (err && (err.error === 'interrupted' || err.error === 'canceled')) {
        console.log('[Voice Assistant Debug] Speech ended (Queued utterance was cancelled/interrupted - benign).');
        // Do not process next if queue was cleared (e.g. stopSpeaking was called)
        if (this.utteranceQueue.length === 0) {
          this.isProcessingQueue = false;
          return;
        }
      } else {
        console.error('[Voice Assistant Debug] Speech error:', err?.error || err);
      }
      this.isProcessingQueue = false;
      // Schedule the next utterance despite the error
      setTimeout(() => this.processQueue(), 50);
    };

    try {
      console.log('[Voice Assistant Debug] Preparing to speak next utterance. Calling speechSynthesis.cancel()...');
      // Ensure that speechSynthesis.cancel() is called before any new utterance is spoken
      synth.cancel();

      // Small timeout ensures the cancellation message clears before queuing the next playback
      setTimeout(() => {
        // Double check queue hasn't been cleared during the timeout
        if (this.isProcessingQueue) {
          synth.speak(nextUtterance);
        }
      }, 15);
    } catch (err) {
      console.error('[Voice Assistant Debug] Exception in queue speech execution:', err);
      this.isProcessingQueue = false;
      setTimeout(() => this.processQueue(), 50);
    }
  }

  /**
   * Splitting helper to prevent speechSynthesis from timing out on long responses
   */
  private splitTextIntoChunks(text: string, maxLen: number): string[] {
    const sentences = text.match(/[^.!?\n]+[.!?\n]+(\s|$)|[^.!?\n]+$/g) || [text];
    const chunks: string[] = [];
    let currentChunk = '';

    for (const sentence of sentences) {
      if ((currentChunk + sentence).length > maxLen) {
        if (currentChunk.trim()) {
          chunks.push(currentChunk.trim());
        }
        currentChunk = sentence;
      } else {
        currentChunk += sentence;
      }
    }
    if (currentChunk.trim()) {
      chunks.push(currentChunk.trim());
    }
    return chunks;
  }

  /**
   * Stop any current speech synthesis output
   */
  public stopSpeaking(): void {
    const synth = this.getSynth();
    if (synth) {
      console.log('[Voice Assistant Debug] Cancelling ongoing SpeechSynthesis and clearing queue.');
      this.utteranceQueue = [];
      this.isProcessingQueue = false;
      synth.cancel();
    }
  }

  /**
   * Checks if synthesis is active right now
   */
  public isSpeakingActive(): boolean {
    if (this.isProcessingQueue || this.utteranceQueue.length > 0) {
      return true;
    }
    const synth = this.getSynth();
    if (synth && typeof window !== 'undefined' && window.speechSynthesis) {
      return window.speechSynthesis.speaking;
    }
    return false;
  }
}

export const speechService = new SpeechService();
