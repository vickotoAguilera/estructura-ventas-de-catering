"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

type VideoItem = {
  title: string;
  url: string;
};

type VideoModalProps = {
  video: VideoItem | null;
  onClose: () => void;
};

const VideoModal = ({ video, onClose }: VideoModalProps) => (
  <AnimatePresence>
    {video ? (
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="relative w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl shadow-black/40"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.9 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Cerrar"
            data-cursor="interactive"
          >
            <X size={20} />
          </button>
          <div className="relative w-full aspect-video">
            <iframe
              title={video.title}
              src={video.url}
              className="absolute inset-0 h-full w-full"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </motion.div>
      </motion.div>
    ) : null}
  </AnimatePresence>
);

export type { VideoItem };
export default VideoModal;
