import { createContext, useContext, ReactNode } from "react";

export interface Theme {
  colors: Record<string, string>;
  spacing: Record<string, string>;
  radius: Record<string, string>;
  fontSizes: Record<string, string>;
  fontFamily: string;
  headingFont: string;
}

const theme: Theme = {
  colors: {
    primary: "#4F46E5",
    primaryHover: "#4338CA",
    primaryLight: "#EEF2FF",
    secondary: "#10B981",
    background: "#F9FAFB",
    surface: "#FFFFFF",
    text: "#111827",
    textSecondary: "#6B7280",
    error: "#EF4444",
    success: "#10B981",
    border: "#E5E7EB",
    shadow: "rgba(0, 0, 0, 0.1)",
  },
  spacing: {
    xs: "8px",
    sm: "12px",
    md: "16px",
    lg: "24px",
    xl: "32px",
  },
  radius: {
    sm: "6px",
    md: "8px",
    lg: "12px",
  },
  fontSizes: {
    sm: "14px",
    md: "16px",
    lg: "18px",
    xl: "24px",
  },
  fontFamily:
    "'Lora', 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  headingFont: "'Playfair Display', serif",
};

const ThemeContext = createContext<Theme>(theme);

export const useTheme = () => useContext(ThemeContext);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
};
