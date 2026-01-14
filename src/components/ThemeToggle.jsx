import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import {cn} from "@/lib/utils";

const ThemeToggle = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("Theme");
    if (storedTheme == "Dark") {
      setIsDarkMode(true);
      document.documentElement.classList.add("Dark");
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove("Dark");
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      setIsDarkMode(false);
      localStorage.setItem("Theme", "Light");
      document.documentElement.classList.remove("Dark");
    } else {
      setIsDarkMode(true);
      localStorage.setItem("Theme", "Dark");
      document.documentElement.classList.add("Dark");
    }
  };
  return (
    <>
      <button onClick={toggleTheme} className={cn("fixed max-sm:hidden top-5 right-5 z-50 p-2 rounded",
        "focus:outline-hidden cursor-pointer"
      )}>
        {isDarkMode ? (
          <Sun className="h-6 w-6 text-yellow-300" />
        ) : (
          <Moon className="h-6 w-6 text-blue-900" />
        )}
      </button>
    </>
  );
};

export default ThemeToggle;
