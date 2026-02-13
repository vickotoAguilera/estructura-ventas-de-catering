"use client";

/**
 * 🎨 ADAPTIVE VIBE HOOK
 *
 * Sistema de UI adaptativa que cambia sutilmente el tema visual
 * según el interés del usuario (sección en la que pasa más tiempo).
 *
 * Lógica:
 * - Detecta en qué sección está el usuario
 * - Si pasa +10 segundos en "Empresas" → cambia a azul corporativo
 * - Si está en "Matrimonios" → vuelve a Rose-900
 * - Transiciones suaves y fluidas
 */

import { useState, useEffect, useCallback } from "react";
import { create } from "zustand";

export type AdaptiveTheme = "default" | "corporate" | "wedding" | "social";

interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
}

const themePresets: Record<AdaptiveTheme, ThemeColors> = {
  default: {
    primary: "#881337", // Rose-900
    secondary: "#B08D57", // Gold Matte
    accent: "#F59E0B", // Amber-600
  },
  corporate: {
    primary: "#1e3a8a", // Blue-900 (Azul medianoche corporativo)
    secondary: "#64748b", // Slate-500
    accent: "#0ea5e9", // Sky-500
  },
  wedding: {
    primary: "#881337", // Rose-900
    secondary: "#d4af37", // Gold
    accent: "#fbbf24", // Amber-400
  },
  social: {
    primary: "#7c3aed", // Violet-600
    secondary: "#a78bfa", // Violet-400
    accent: "#f472b6", // Pink-400
  },
};

interface AdaptiveVibeStore {
  currentTheme: AdaptiveTheme;
  themeColors: ThemeColors;
  sectionTimeTracking: Record<string, number>;
  setTheme: (theme: AdaptiveTheme) => void;
  trackSection: (section: string) => void;
  resetTracking: () => void;
}

export const useAdaptiveVibeStore = create<AdaptiveVibeStore>((set, get) => ({
  currentTheme: "default",
  themeColors: themePresets.default,
  sectionTimeTracking: {},

  setTheme: (theme) => {
    set({
      currentTheme: theme,
      themeColors: themePresets[theme],
    });
  },

  trackSection: (section) => {
    const tracking = get().sectionTimeTracking;
    set({
      sectionTimeTracking: {
        ...tracking,
        [section]: (tracking[section] || 0) + 1,
      },
    });
  },

  resetTracking: () => {
    set({ sectionTimeTracking: {} });
  },
}));

/**
 * Hook para detectar sección activa mediante Intersection Observer
 */
export function useAdaptiveVibe() {
  const { currentTheme, themeColors, setTheme, trackSection } =
    useAdaptiveVibeStore();
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const sections = document.querySelectorAll("[data-adaptive-section]");
    const sectionTimers: Record<string, NodeJS.Timeout> = {};

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const sectionId = entry.target.getAttribute("data-adaptive-section");
          if (!sectionId) return;

          if (entry.isIntersecting) {
            setActiveSection(sectionId);

            // Iniciar tracking de tiempo en sección
            sectionTimers[sectionId] = setInterval(() => {
              trackSection(sectionId);

              // Cambiar tema automáticamente después de 10 segundos
              const tracking =
                useAdaptiveVibeStore.getState().sectionTimeTracking;
              if (tracking[sectionId] >= 10) {
                if (sectionId === "corporate" && currentTheme !== "corporate") {
                  setTheme("corporate");
                } else if (
                  sectionId === "wedding" &&
                  currentTheme !== "wedding"
                ) {
                  setTheme("wedding");
                } else if (
                  sectionId === "social" &&
                  currentTheme !== "social"
                ) {
                  setTheme("social");
                }
              }
            }, 1000);
          } else {
            // Limpiar timer cuando sale de la sección
            if (sectionTimers[sectionId]) {
              clearInterval(sectionTimers[sectionId]);
              delete sectionTimers[sectionId];
            }
          }
        });
      },
      {
        threshold: 0.5, // 50% visible para considerar activa
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
      Object.values(sectionTimers).forEach(clearInterval);
    };
  }, [currentTheme, setTheme, trackSection]);

  return {
    currentTheme,
    themeColors,
    activeSection,
    setTheme,
  };
}

/**
 * Hook para aplicar colores adaptativos a elementos CSS
 */
export function useAdaptiveColors() {
  const { themeColors } = useAdaptiveVibeStore();

  useEffect(() => {
    // Aplicar CSS variables globales
    document.documentElement.style.setProperty(
      "--adaptive-primary",
      themeColors.primary,
    );
    document.documentElement.style.setProperty(
      "--adaptive-secondary",
      themeColors.secondary,
    );
    document.documentElement.style.setProperty(
      "--adaptive-accent",
      themeColors.accent,
    );
  }, [themeColors]);

  return themeColors;
}

/**
 * Componente wrapper para marcar secciones adaptativas
 */
interface AdaptiveSectionProps {
  sectionId: AdaptiveTheme;
  children: React.ReactNode;
  className?: string;
}

export function AdaptiveSection({
  sectionId,
  children,
  className = "",
}: AdaptiveSectionProps) {
  return (
    <div data-adaptive-section={sectionId} className={className}>
      {children}
    </div>
  );
}
