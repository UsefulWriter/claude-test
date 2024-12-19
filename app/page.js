'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Home() {
  const [duration, setDuration] = useState(1); // Default 1 minute
  const [timeLeft, setTimeLeft] = useState(null);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let interval;
    if (isActive && !isPaused && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (typeof window !== 'undefined') {
        new Audio('/meditation-bell.mp3').play().catch(e => console.log('Audio play failed:', e));
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, isPaused]);

  const startMeditation = () => {
    setTimeLeft(duration * 60);
    setIsActive(true);
    setIsPaused(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-blue-100">
      <div className="max-w-md w-full space-y-8 p-6 rounded-lg border border-foreground/10 bg-blue-300">
        <h1 className="text-3xl font-bold text-center font-[family-name:var(--font-geist-sans)]">
          Mindful Moments
        </h1>
        
        <div className="space-y-4">
          <div className="flex items-center justify-center space-x-4">
            <button 
              onClick={() => setDuration(Math.max(1, duration - 1))}
              className="p-2 rounded-full hover:bg-foreground/10"
              disabled={isActive}
            >
              -
            </button>
            <span className="text-xl font-[family-name:var(--font-geist-mono)]">
              {duration} min
            </span>
            <button 
              onClick={() => setDuration(duration + 1)}
              className="p-2 rounded-full hover:bg-foreground/10"
              disabled={isActive}
            >
              +
            </button>
          </div>

          <div className="text-center">
            <div className="text-4xl font-[family-name:var(--font-geist-mono)] mb-4">
              {timeLeft ? formatTime(timeLeft) : '0:00'}
            </div>

            <div className="space-x-4">
              {!isActive ? (
                <button
                  onClick={startMeditation}
                  className="px-6 py-2 bg-blue-600 text-white rounded-full hover:opacity-90 transition-opacity"
                >
                  Start
                </button>
              ) : (
                <>
                  <button
                    onClick={() => setIsPaused(!isPaused)}
                    className="px-6 py-2 bg-red-200 text-background rounded-full hover:opacity-90 transition-opacity"
                  >
                    {isPaused ? 'Resume' : 'Pause'}
                  </button>
                  <button
                    onClick={() => {
                      setIsActive(false);
                      setTimeLeft(null);
                    }}
                    className="px-6 py-2 border border-foreground rounded-full hover:bg-foreground/10 transition-colors"
                  >
                    Reset
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="text-center text-sm text-foreground/70 mt-8">
          <p>Breathe in, breathe out.</p>
          <p>A gentle sound will play when your session ends.</p>
        </div>
      </div>
    </div>
  );
}
