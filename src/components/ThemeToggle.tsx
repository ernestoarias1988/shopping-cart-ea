"use client";

import { useTheme } from "../contexts/ThemeContext";
import { Sun, Moon } from "lucide-react";

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`
        relative inline-flex h-9 w-9 items-center justify-center rounded-md 
        bg-white border border-border text-black 
        hover:bg-muted transition-colors duration-200 ${className}
      `}
      title={
        theme === "light" ? "Switch to dark theme" : "Switch to light theme"
      }
      aria-label={
        theme === "light" ? "Switch to dark theme" : "Switch to light theme"
      }
    >
      {theme === "light" ? (
        <Sun className="w-4 h-4" />
      ) : (
        <Moon className="w-4 h-4" />
      )}
    </button>
  );
}
