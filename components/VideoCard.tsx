"use client";

import { motion } from "framer-motion";
import { Play, Clock, Eye, ThumbsUp } from "lucide-react";

export interface Video {
  id: string;
  title: string;
  description: string;
  duration: string;
  views: string;
  likes: string;
  uploadDate: string;
  thumbnailGradientFrom: string;
  thumbnailGradientTo: string;
  thumbnailEmoji: string;
  category: string;
  youtubeId?: string;
}

interface VideoCardProps {
  video: Video;
  index?: number;
  featured?: boolean;
}

export default function VideoCard({
  video,
  index = 0,
  featured = false,
}: VideoCardProps) {
  return (
    <motion.article
      className="video-card group cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -6 }}
    >
      {/* Thumbnail */}
      <div
        className="relative overflow-hidden"
        style={{ paddingBottom: "56.25%", height: 0 }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${video.thumbnailGradientFrom}, ${video.thumbnailGradientTo})`,
          }}
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  width: `${20 + (i % 3) * 15}px`,
                  height: `${20 + (i % 3) * 15}px`,
                  left: `${(i % 3) * 35 + 5}%`,
                  top: `${Math.floor(i / 3) * 33 + 5}%`,
                  opacity: 0.2 + (i % 4) * 0.15,
                }}
              />
            ))}
          </div>

          {/* Emoji */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.span
              className={`drop-shadow-lg ${featured ? "text-7xl" : "text-5xl"}`}
              role="img"
              aria-label={video.title}
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
            >
              {video.thumbnailEmoji}
            </motion.span>
          </div>

          {/* Duration badge */}
          <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs font-bold px-2 py-0.5 rounded-lg flex items-center gap-1">
            <Clock className="w-3 h-3" aria-hidden="true" />
            {video.duration}
          </div>

          {/* Category badge */}
          <div className="absolute top-2 left-2 bg-gradient-to-r from-primary-700 to-primary-500 text-white text-xs font-extrabold px-2.5 py-1 rounded-full shadow-sm">
            {video.category}
          </div>

          {/* Play button overlay */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            style={{ background: "rgba(0,0,0,0.25)" }}
          >
            <motion.div
              className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-xl"
              initial={{ scale: 0.8 }}
              whileHover={{ scale: 1 }}
              animate={{ scale: [0.9, 1, 0.9] }}
              transition={
                featured
                  ? { duration: 2, repeat: Infinity, ease: "easeInOut" }
                  : {}
              }
            >
              <Play
                className="w-6 h-6 text-primary-700 fill-primary-700 ml-1"
                aria-hidden="true"
              />
            </motion.div>
          </motion.div>

          {/* Always-visible play hint on featured */}
          {featured && (
            <div className="absolute bottom-2 left-2">
              <div className="w-8 h-8 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-md">
                <Play
                  className="w-4 h-4 text-primary-700 fill-primary-700 ml-0.5"
                  aria-hidden="true"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-extrabold text-gray-900 text-sm leading-snug mb-2 line-clamp-2 group-hover:text-primary-700 transition-colors">
          {video.title}
        </h3>
        <p className="text-gray-500 text-xs line-clamp-2 mb-3 leading-relaxed">
          {video.description}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-3 text-xs text-gray-400 font-medium">
          <span className="flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
            {video.views}
          </span>
          <span className="flex items-center gap-1">
            <ThumbsUp className="w-3.5 h-3.5" aria-hidden="true" />
            {video.likes}
          </span>
          <span className="ml-auto">{video.uploadDate}</span>
        </div>
      </div>
    </motion.article>
  );
}
