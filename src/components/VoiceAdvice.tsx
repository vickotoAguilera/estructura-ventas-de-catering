"use client";

/**
 * 🎤 VOICE ADVICE - Audio-Concierge del Molde Maestro
 *
 * Componente que reproduce consejos en voz de la fundadora.
 * Diferenciador clave de marcas premium: humaniza la experiencia digital.
 *
 * Características:
 * - Botón minimalista con icono Volume2
 * - Animación de onda de sonido durante reproducción
 * - Estética Quiet Luxury (stone-100, rounded-full)
 * - Pause/Play toggle
 */

import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Pause, Play } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface VoiceAdviceProps {
  audioSrc: string;
  founderName?: string;
  message?: string;
  variant?: "default" | "compact" | "inline";
}

export default function VoiceAdvice({
  audioSrc,
  founderName = "Catherine",
  message = `Escuchar recomendación de ${founderName || "Catherine"}`,
  variant = "default",
}: VoiceAdviceProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Inicializar el elemento de audio
    audioRef.current = new Audio(audioSrc);

    audioRef.current.addEventListener("loadeddata", () => {
      setIsLoaded(true);
    });

    audioRef.current.addEventListener("ended", () => {
      setIsPlaying(false);
    });

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [audioSrc]);

  const togglePlay = () => {
    if (!audioRef.current || !isLoaded) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  // Variante compacta (solo icono)
  if (variant === "compact") {
    return (
      <motion.button
        onClick={togglePlay}
        disabled={!isLoaded}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPlaying ? (
          <Pause className="w-5 h-5 text-stone-700" />
        ) : (
          <Volume2 className="w-5 h-5 text-stone-700" />
        )}

        {/* Indicador de Reproducción */}
        {isPlaying && (
          <motion.span
            className="absolute inset-0 rounded-full border-2 border-rose-900"
            initial={{ scale: 1, opacity: 0.5 }}
            animate={{ scale: 1.3, opacity: 0 }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
      </motion.button>
    );
  }

  // Variante inline (texto + icono horizontalmente)
  if (variant === "inline") {
    return (
      <motion.button
        onClick={togglePlay}
        disabled={!isLoaded}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="inline-flex items-center gap-2 px-4 py-2 bg-stone-100 hover:bg-stone-200 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <div className="relative">
          {isPlaying ? (
            <Pause className="w-4 h-4 text-stone-700" />
          ) : (
            <Volume2 className="w-4 h-4 text-stone-700" />
          )}

          {/* Onda de Sonido Animada */}
          {isPlaying && (
            <motion.span
              className="absolute -inset-1 rounded-full border border-rose-900"
              initial={{ scale: 1, opacity: 0.5 }}
              animate={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          )}
        </div>

        <span className="text-sm font-medium text-stone-700">
          {isPlaying ? "Pausar" : message}
        </span>
      </motion.button>
    );
  }

  // Variante default (botón completo con diseño premium)
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative"
    >
      <motion.button
        onClick={togglePlay}
        disabled={!isLoaded}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="relative group w-full bg-gradient-to-r from-stone-50 to-stone-100 hover:from-stone-100 hover:to-stone-200 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
      >
        {/* Fondo Animado Durante Reproducción */}
        <AnimatePresence>
          {isPlaying && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gradient-to-r from-rose-50/50 to-amber-50/50"
            />
          )}
        </AnimatePresence>

        <div className="relative flex items-center gap-4">
          {/* Icono con Animación de Onda */}
          <div className="relative flex-shrink-0">
            <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center">
              {isPlaying ? (
                <Pause className="w-6 h-6 text-rose-900" />
              ) : (
                <Volume2 className="w-6 h-6 text-stone-700 group-hover:text-rose-900 transition-colors" />
              )}
            </div>

            {/* Ondas de Sonido Concéntricas */}
            {isPlaying && (
              <>
                <motion.span
                  className="absolute inset-0 rounded-full border-2 border-rose-900"
                  initial={{ scale: 1, opacity: 0.6 }}
                  animate={{ scale: 1.5, opacity: 0 }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                />
                <motion.span
                  className="absolute inset-0 rounded-full border-2 border-rose-900"
                  initial={{ scale: 1, opacity: 0.6 }}
                  animate={{ scale: 1.5, opacity: 0 }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                />
                <motion.span
                  className="absolute inset-0 rounded-full border-2 border-rose-900"
                  initial={{ scale: 1, opacity: 0.6 }}
                  animate={{ scale: 1.5, opacity: 0 }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
                />
              </>
            )}
          </div>

          {/* Texto */}
          <div className="flex-1 text-left">
            <p className="text-sm font-medium text-stone-900 mb-1">
              {isPlaying ? "Reproduciendo..." : message}
            </p>
            <p className="text-xs text-stone-600">
              {founderName} •{" "}
              {isPlaying ? "Pausar consejo" : "Consejo personalizado"}
            </p>
          </div>

          {/* Visualizador de Barras (Solo cuando está reproduciendo) */}
          {isPlaying && (
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-rose-900 rounded-full"
                  initial={{ height: 8 }}
                  animate={{
                    height: [8, 20, 8],
                  }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    delay: i * 0.1,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </motion.button>

      {/* Badge de Simulación */}
      {audioSrc.includes("advice") && (
        <div className="mt-2 text-center">
          <span className="inline-flex items-center gap-1 text-xs text-amber-700 bg-amber-50 rounded-full py-1 px-3">
            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse" />
            Audio simulado - En producción: voz real de {founderName}
          </span>
        </div>
      )}
    </motion.div>
  );
}
