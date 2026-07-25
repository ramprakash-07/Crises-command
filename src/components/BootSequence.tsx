import React, { useState, useEffect } from 'react';

interface BootSequenceProps {
  onComplete: () => void;
}

export const BootSequence: React.FC<BootSequenceProps> = ({ onComplete }) => {
  const sequence = [
    'INITIALIZING CRISIS RESPONSE SYSTEM...',
    'CONNECTING TO SATELLITE FEED...',
    'LOADING INCIDENT DATABASE...',
    '47 UNITS ONLINE',
    'SYSTEM READY'
  ];

  const [lines, setLines] = useState<string[]>([]);
  const [currentLineText, setCurrentLineText] = useState('');
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (lineIndex < sequence.length) {
      const targetText = sequence[lineIndex];
      if (charIndex < targetText.length) {
        const timeout = setTimeout(() => {
          setCurrentLineText((prev) => prev + targetText[charIndex]);
          setCharIndex((prev) => prev + 1);
        }, 25);
        return () => clearTimeout(timeout);
      } else {
        // Completed line
        const timeout = setTimeout(() => {
          setLines((prev) => [...prev, targetText]);
          setCurrentLineText('');
          setLineIndex((prev) => prev + 1);
          setCharIndex(0);
          setProgress(Math.min(100, (lineIndex + 1) * 20));

          if (lineIndex === sequence.length - 1) {
            setIsReady(true);
          }
        }, 500);
        return () => clearTimeout(timeout);
      }
    } else {
      const finalTimeout = setTimeout(() => {
        onComplete();
      }, 1200);
      return () => clearTimeout(finalTimeout);
    }
  }, [lineIndex, charIndex]);

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0e17] text-[#d4e4fa] font-mono flex flex-col items-center justify-center p-4 scanlines overflow-hidden">
      {/* Skip Button */}
      <button
        onClick={onComplete}
        className="absolute top-6 right-6 font-mono text-xs text-[#8c909f] hover:text-[#d4e4fa] transition-colors border border-[#424754] px-4 py-2 hover:bg-[#1c2b3c] flex items-center gap-2 cursor-pointer z-50"
      >
        <span>SKIP</span>
        <span className="material-symbols-outlined text-sm">fast_forward</span>
      </button>

      {/* Main Terminal Window */}
      <div
        className={`w-full max-w-2xl bg-[#010f1f] border p-6 md:p-8 relative z-10 flex flex-col gap-6 transition-all duration-700 ${
          isReady
            ? 'border-[#4edea3]/60 shadow-[0_0_25px_rgba(78,222,163,0.3)]'
            : 'border-[#424754] tactical-glow-primary'
        }`}
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-[#273647] pb-3">
          <div className="flex items-center gap-3 text-[#adc6ff]">
            <span className="material-symbols-outlined text-2xl">terminal</span>
            <span className="font-bold tracking-widest text-lg">CRISIS COMMAND</span>
          </div>
          <div className="text-xs text-[#8c909f] flex items-center gap-2">
            <span>V.4.2.9</span>
            <span className={`w-2 h-2 rounded-full ${isReady ? 'bg-[#4edea3]' : 'bg-[#3b82f6] animate-pulse'}`}></span>
          </div>
        </div>

        {/* Terminal Output Log Area */}
        <div className="h-56 flex flex-col justify-end overflow-hidden leading-relaxed text-sm">
          {lines.map((line, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-2 ${
                line === 'SYSTEM READY'
                  ? 'text-[#4edea3] font-bold text-base mt-2'
                  : line.includes('47 UNITS')
                  ? 'text-[#d4e4fa] font-bold'
                  : 'text-[#adc6ff]'
              }`}
            >
              <span>&gt;</span>
              <span>{line}</span>
            </div>
          ))}

          {lineIndex < sequence.length && (
            <div className="flex items-center gap-2 text-[#adc6ff] mt-1">
              <span>&gt;</span>
              <span>{currentLineText}</span>
              <span className="inline-block w-2 h-4 bg-[#adc6ff] animate-blink"></span>
            </div>
          )}

          {isReady && (
            <div className="flex items-center gap-2 text-[#4edea3] mt-2 animate-pulse">
              <span>&gt;</span>
              <span>AWAITING COMMAND...</span>
            </div>
          )}
        </div>

        {/* Progress Bar Section */}
        <div className="flex flex-col gap-1.5 pt-2 border-t border-[#1c2b3c]">
          <div className="flex justify-between text-xs text-[#8c909f]">
            <span>SYS_INIT</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-1.5 bg-[#1c2b3c] relative overflow-hidden rounded-full">
            <div
              className={`h-full transition-all duration-300 ${
                isReady ? 'bg-[#4edea3] shadow-[0_0_10px_#4edea3]' : 'bg-[#4d8eff] shadow-[0_0_10px_#4d8eff]'
              }`}
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};
