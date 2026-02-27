"use client";

import { useState, useEffect } from "react";

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 47,
    seconds: 32,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
          minutes = 59;
          seconds = 59;
        }

        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-flex items-center gap-4 px-6 py-4 bg-accent-red/10 border border-accent-red/30 rounded-lg">
      <div className="text-center">
        <div className="text-3xl font-bold text-accent-red font-mono">
          {String(timeLeft.hours).padStart(2, "0")}
        </div>
        <div className="text-xs text-slate-500 uppercase">Hours</div>
      </div>
      <div className="text-2xl text-accent-red">:</div>
      <div className="text-center">
        <div className="text-3xl font-bold text-accent-red font-mono">
          {String(timeLeft.minutes).padStart(2, "0")}
        </div>
        <div className="text-xs text-slate-500 uppercase">Minutes</div>
      </div>
      <div className="text-2xl text-accent-red">:</div>
      <div className="text-center">
        <div className="text-3xl font-bold text-accent-red font-mono">
          {String(timeLeft.seconds).padStart(2, "0")}
        </div>
        <div className="text-xs text-slate-500 uppercase">Seconds</div>
      </div>
    </div>
  );
}
