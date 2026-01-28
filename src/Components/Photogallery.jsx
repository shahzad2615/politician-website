import React, { useState } from "react";
import { X } from "lucide-react";

const photos = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
    title: "Public Interaction Program",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800",
    title: "Addressing the Gathering",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800",
    title: "Party Workers Meeting",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800",
    title: "Conference Speech",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800",
    title: "Leadership Interaction",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=800",
    title: "Public Address Event",
  },
];

const Photogallery = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-5xl font-bold text-gray-900">
            Photo <span className="text-orange-500">Gallery</span>
          </h2>
          <span className="text-orange-500 font-semibold cursor-pointer">
            View All →
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setSelected(photo)}
              className="group relative cursor-pointer overflow-hidden rounded-xl"
            >
              <img
                src={photo.src}
                alt={photo.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <p className="absolute bottom-4 left-4 right-4 text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                {photo.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-black rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 text-white z-10"
            >
              <X size={28} />
            </button>
            <img
              src={selected.src}
              alt={selected.title}
              className="w-full max-h-[80vh] object-contain"
            />
            <p className="text-white text-center py-4">
              {selected.title}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Photogallery;
