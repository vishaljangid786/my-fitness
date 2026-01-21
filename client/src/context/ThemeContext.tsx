import React, { createContext, useState, useContext, ReactNode } from "react";

// Context type
type ThemeContextType = {
    isDarkMode: boolean;
    toggleTheme: () => void;
};

// Create context
const ThemeContext = createContext<ThemeContextType>({
    isDarkMode: false,
    toggleTheme: () => { },
});

// Provider component
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
    const [isDarkMode, setIsDarkMode] = useState(false);

    const toggleTheme = () => setIsDarkMode((prev) => !prev);

    return (
        <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

// Custom hook to use context
export const useTheme = () => useContext(ThemeContext);
