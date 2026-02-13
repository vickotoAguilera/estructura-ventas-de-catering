"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Play } from "lucide-react";
import VideoModal, { type VideoItem } from "./VideoModal";

const videos = [
  {
    id: "1",
    title: "Catering Cocktail Reel 1",
    url: "https://www.instagram.com/reels/videos/1/",
    thumbnail: "https://source.unsplash.com/400x300/?cocktail,bar",
  },
  {
    id: "2",
    title: "Catering Cocktail Reel 2",
    url: "https://www.instagram.com/reels/videos/2/",
    thumbnail: "https://source.unsplash.com/400x300/?gourmet,food",
  },
  {
    id: "3",
    title: "Catering Cocktail Reel 3",
    url: "https://www.instagram.com/reels/videos/3/",
    thumbnail: "https://source.unsplash.com/400x300/?event,catering",
  },
  {
    id: "4",
    title: "Catering Cocktail Reel 4",
    url: "https://www.instagram.com/reels/videos/4/",
    thumbnail: "https://source.unsplash.com/400x300/?mixology,drink",
  },
  {
    id: "5",
    title: "Catering Cocktail Reel 5",
    url: "https://www.instagram.com/reels/videos/5/",
    thumbnail: "https://source.unsplash.com/400x300/?party,bar",
  },
  {
    id: "6",
    title: "Catering Cocktail Reel 6",
    url: "https://www.instagram.com/reels/videos/6/",
    thumbnail: "https://source.unsplash.com/400x300/?catering,chef",
  },
];

const VideoGallery = () => {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  return (
    <section className="bg-stone-50 py-12">
      <div className="container mx-auto text-center mb-8">
        <h2 className="font-serif text-4xl">Momentos @CateringCoctel</h2>
        <p className="text-lg">La magia de nuestros eventos en vivo</p>
      </div>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2, staggerChildren: 0.1 }}
      >
        {videos.map((video) => (
          <motion.button
            key={video.id}
            type="button"
            className="group relative bg-white rounded-2xl shadow-md overflow-hidden transition-transform duration-200"
            whileHover={{ opacity: 1 }}
            onClick={() => setActiveVideo(video)}
          >
            <Image
              src={video.thumbnail}
              alt={video.title}
              width={400}
              height={300}
              className="rounded-2xl transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/80">
                <Play size={28} className="text-rose-900" />
              </span>
            </div>
          </motion.button>
        ))}
      </motion.div>

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
};

export default VideoGallery;
