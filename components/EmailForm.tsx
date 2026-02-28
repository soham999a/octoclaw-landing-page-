"use client";

import { useState, FormEvent } from "react";

interface EmailFormProps {
  buttonText?: string;
  placeholder?: string;
  onSuccess?: (email: string) => void;
  onError?: (error: string) => void;
  className?: string;
  compact?: boolean;
}

export function EmailForm({
  buttonText = "Secure Your Spot →",
  placeholder = "your@company.com",
  onSuccess,
  onError,
  className = "",
  compact = false,
}: EmailFormProps) {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateEmail = (email: string): boolean => {
    const trimmed = email.trim();
    if (trimmed.length === 0 || trimmed.length > 255) return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(trimmed);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim().toLowerCase() }),
      });

      const data = await response.json();

      if (response.ok) {
        setIsSuccess(true);
        setEmail("");
        onSuccess?.(email);
        
        // Confetti effect
        if (typeof window !== 'undefined') {
          // Simple celebration
          setTimeout(() => setIsSuccess(false), 5000);
        }
      } else {
        setError(data.error || "Submission failed");
        onError?.(data.error);
      }
    } catch (err) {
      setError("Network error. Please try again.");
      onError?.("Network error");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="text-center py-4 px-6 bg-primary/10 border border-primary/30 rounded-lg animate-bounce-in">
        <div className="text-2xl mb-2">🎉</div>
        <div className="text-primary font-bold text-lg mb-1">You're on the list!</div>
        <div className="text-slate-400 text-sm">Check your email for next steps</div>
      </div>
    );
  }

  return (
    <form 
      onSubmit={handleSubmit} 
      className={`flex flex-col md:flex-row items-stretch justify-center gap-3 ${compact ? 'max-w-md' : 'max-w-xl'} mx-auto ${className}`}
    >
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={placeholder}
        disabled={isLoading}
        className={`flex-1 ${compact ? 'h-12' : 'h-14'} bg-white/5 backdrop-blur-sm border border-white/10 px-6 font-mono text-sm focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all text-white placeholder:text-slate-500 rounded-lg outline-none`}
      />
      <button
        type="submit"
        disabled={isLoading}
        className={`md:w-auto px-8 ${compact ? 'h-12' : 'h-14'} bg-primary text-black font-bold text-sm hover:shadow-[0_0_30px_rgba(0,255,216,0.4)] transition-all duration-300 disabled:opacity-50 rounded-lg relative overflow-hidden group`}
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          {isLoading ? (
            <span className="inline-block w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></span>
          ) : (
            <>
              {buttonText}
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </>
          )}
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-white to-primary opacity-0 group-hover:opacity-20 transition-opacity"></div>
      </button>
      {error && (
        <p className="text-accent-red text-sm mt-2 w-full text-center animate-shake">
          {error}
        </p>
      )}
    </form>
  );
}
