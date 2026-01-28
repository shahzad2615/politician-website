import React from "react";

/* ✅ DATA (array) */
const pressReleases = [
  {
    id: 1,
    date: "08 Jan 2026",
    title: "Press Conference on National Health Reforms",
    description:
      "Addressed the media on major reforms undertaken to strengthen healthcare infrastructure across the nation.",
    image:
      "https://images.unsplash.com/photo-1581093588401-12d4b5b8b78f?w=600&h=400&fit=crop",
    category: "Press Conference",
  },
  {
    id: 2,
    date: "02 Jan 2026",
    title: "Interaction with Party Office Bearers",
    description:
      "Held a detailed discussion with party leaders regarding upcoming organizational initiatives.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop",
    category: "Meeting",
  },
  {
    id: 3,
    date: "26 Dec 2025",
    title: "Statement on Youth Development Programs",
    description:
      "Highlighted the importance of youth participation in nation building and governance.",
    image:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600&h=400&fit=crop",
    category: "Statement",
  },
  {
    id: 4,
    date: "15 Dec 2025",
    title: "Launch of Digital Outreach Initiative",
    description:
      "Launched a nationwide digital outreach program to strengthen citizen engagement.",
    image:
      "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600&h=400&fit=crop",
    category: "Launch",
  },
];

/* ✅ COMPONENT */
const Pressrelease = () => {
  return (
    <section className="py-20 bg-gray-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative">

        <div className="flex justify-between items-center mb-14">
          <h2 className="text-5xl font-bold text-gray-900">
            Press <span className="text-orange-500">Releases</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {pressReleases.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-lg">
              <img
                src={item.image}
                alt={item.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-6">
                <p className="text-xs text-gray-500">{item.date}</p>
                <h3 className="font-bold text-lg">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Pressrelease;
