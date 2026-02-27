"use client";

import { useState, FormEvent } from "react";

interface EmailFormProps {
  buttonText?: string;
  placeholder?: string;
  onSuccess?: (email: string) => void;
  onError?: (error: string) => void;
  className?: string;
}

export function EmailForm({
  buttonText = "Join Private Beta",
  placeholder = "OPERATOR EMAIL",
  onSuccess,
  onError,
  className = "",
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
      <div className="text-primary font-mono text-sm">
        ✓ You're on the list!
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`flex flex-col md:flex-row items-center justify-center gap-0 max-w-lg mx-auto ${className}`}>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={placeholder}
        disabled={isLoading}
        className="w-full h-14 bg-white/5 border border-white/10 px-6 font-mono text-sm focus:ring-0 focus:border-primary transition-all text-white placeholder:text-slate-600"
      />
      <button
        type="submit"
        disabled={isLoading}
        className="w-full md:w-auto px-8 h-14 bg-primary text-black font-bold uppercase tracking-widest text-sm hover:brightness-110 transition-all whitespace-nowrap disabled:opacity-50"
      >
        {isLoading ? "..." : buttonText}
      </button>
      {error && (
        <p className="text-accent-red text-sm mt-2 w-full text-center">
          {error}
        </p>
      )}
    </form>
  );
}
