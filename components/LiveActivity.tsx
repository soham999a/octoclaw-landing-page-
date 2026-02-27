"use client";

import { useState, useEffect } from "react";

const activities = [
  { name: "Marcus Chen", company: "Anduril", action: "joined the waitlist", time: "2m ago" },
  { name: "Sarah M.", company: "Palantir", action: "secured enterprise access", time: "5m ago" },
  { name: "David Park", company: "Scale AI", action: "joined the waitlist", time: "8m ago" },
  { name: "Jennifer T.", company: "Shield AI", action: "secured enterprise access", time: "12m ago" },
  { name: "Alex Rivera", company: "Databricks", action: "joined the waitlist", time: "15m ago" },
  { name: "Michael K.", company: "Snowflake", action: "secured enterprise access", time: "18m ago" },
];

export function LiveActivity() {
  const [currentActivity, setCurrentActivity] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentActivity((prev) => (prev + 1) % activities.length);
        setIsVisible(true);
      }, 300);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const activity = activities[currentActivity];

  return (
    <div
      className={`fixed bottom-24 left-6 z-40 glass border border-primary/20 rounded-lg p-4 max-w-sm transition-all duration-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-accent-red/20 border border-primary/30"></div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-ping"></div>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full"></div>
        </div>
        <div className="flex-1">
          <div className="text-white text-sm font-semibold">
            {activity.name}
            <span className="text-slate-500 font-normal"> from </span>
            <span className="text-primary">{activity.company}</span>
          </div>
          <div className="text-slate-400 text-xs">{activity.action}</div>
        </div>
        <div className="text-slate-500 text-xs">{activity.time}</div>
      </div>
    </div>
  );
}
