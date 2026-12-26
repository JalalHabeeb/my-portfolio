"use client";

import { useTheme } from "@/context/theme-context";
import React from "react";
import { BsMoon, BsSun } from "react-icons/bs";

const ThemeSwitch = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition hover:text-glow hover:drop-shadow-glow"
      onClick={(event) => toggleTheme(event.currentTarget)}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
    >
      {theme === "light" ? <BsSun /> : <BsMoon />}
    </button>
  );
};

export default ThemeSwitch;
