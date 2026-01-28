import React, { useState } from "react";
import { X, Play } from "lucide-react";

const videos = [
  {
    id: 1,
    thumbnail:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800",
    title: "National Conference Speech",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "08 Jan 2026",
  },
  {
    id: 2,
    thumbnail:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800",
    title: "Press Interaction",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "02 Jan 2026",
  },
  {
    id: 3,
    thumbnail:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800",
    title: "Public Address Program",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "26 Dec 2025",
  },
  {
    id: 4,
    thumbnail:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800",
    title: "Youth Interaction Session",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "15 Dec 2025",
  },
];

const Videogallery = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section className="py-20 bg-gray-100 relative">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-5xl font-bold text-gray-900">
            Video <span className="text-orange-500">Gallery</span>
          </h2>
          <span className="text-orange-500 font-semibold cursor-pointer">
            View All →
          </span>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              onClick={() => setActiveVideo(video)}
              className="group cursor-pointer bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2"
            >
              <div className="relative">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Play size={50} className="text-white" />
                </div>
                <span className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                  {video.date}
                </span>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-orange-500 transition-colors">
                  {video.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-4xl aspect-video bg-black rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-4 right-4 text-white z-10"
            >
              <X size={28} />
            </button>
            <iframe
              src={activeVideo.videoUrl}
              title={activeVideo.title}
              allow="autoplay; encrypted-media"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Videogallery;
