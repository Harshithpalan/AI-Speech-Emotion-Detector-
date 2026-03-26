import { useState, useEffect, useCallback, useRef } from 'react';

export const useSpeechRecognition = () => {
  const [transcript, setTranscript] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState(null);
  const recognitionRef = useRef(null);
  
  // To handle auto-restart if needed or maintain continuity
  const isManuallyStopped = useRef(false);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError('Speech Recognition is not supported in this browser.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        finalTranscript += event.results[i][0].transcript;
      }
      
      // We append to the existing transcript to maintain session history
      setTranscript(prev => {
        // Simple logic to avoid duplicate appending if needed
        // For now, we just update the state with the current overall session transcript
        let full = '';
        for (let i = 0; i < event.results.length; i++) {
          full += event.results[i][0].transcript + ' ';
        }
        return full.trim();
      });
    };

    recognition.onerror = (event) => {
      console.error('Speech Recognition Error:', event.error);
      if (event.error === 'no-speech') {
        // Silently handle no speech and don't stop the session if continuous
        return;
      }
      setError(event.error);
      setIsRecording(false);
    };

    recognition.onend = () => {
      // If it ends unexpectedly (not by manual stop), we could restart it
      if (!isManuallyStopped.current && isRecording) {
        try {
          recognition.start();
        } catch (e) {
          console.error('Failed to restart recognition:', e);
          setIsRecording(false);
        }
      } else {
        setIsRecording(false);
      }
    };

    recognitionRef.current = recognition;
  }, [isRecording]);

  const startRecording = useCallback(() => {
    if (recognitionRef.current && !isRecording) {
      isManuallyStopped.current = false;
      setError(null);
      // We don't necessarily clear the transcript here if we want session continuity
      // But for a new "start", clearing is often expected.
      setTranscript(''); 
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (e) {
        setError('Failed to start microphone. Please check permissions.');
        console.error(e);
      }
    }
  }, [isRecording]);

  const stopRecording = useCallback(() => {
    if (recognitionRef.current && isRecording) {
      isManuallyStopped.current = true;
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  }, [isRecording]);

  const clearTranscript = useCallback(() => {
    setTranscript('');
  }, []);

  return {
    transcript,
    isRecording,
    error,
    startRecording,
    stopRecording,
    clearTranscript
  };
};
