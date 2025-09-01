import React from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const reviews = [
  {
    name: "Matt D",
    avatar: "https://lh3.googleusercontent.com/a-/ALV-UjUHYULReVy5lminUpb2YriYDN1uX2C1j0zZfnC6K5Dy1eRDBxW_=s1920-c-rp-mo-br100",
    text: "CSJ Roofing were recommended to me when I was looking for someone I could trust... Happy to recommend CSJ Roofing!",
  },
  {
    name: "Gary Russell",
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocIFm41WuJU9MgjZMrIvRaIdsORM6tA0ELJBX1UipACPY7OENA=s1920-c-rp-mo-br100",
    text: "They were very hardworking and I was impressed with the final result of my roof repair. Would recommend to anyone needing roof repairs.",
  },
  {
    name: "Max",
    avatar: "https://lh3.googleusercontent.com/a/ACg8ocLj9qjq7NaS1ovdV7syW3PbiBCWkRt2m4rVBFTOsCQ-XE3aww=s1920-c-rp-mo-br100",
    text: "Reliable, considerate and professional. Excellent communication. Impressed with the quality of work.",
  },
  // 👉 Add more reviews here
];

const ReviewsCarousel = () => {
  const [index, setIndex] = React.useState(0);

  const next = () => setIndex((prev) => (prev + 1) % reviews.length);
  const prev = () => setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section className="bg-blue-600 py-16 text-white">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          Our Reviews Speak For Themselves!
        </h2>

        {/* Carousel */}
        <div className="relative max-w-2xl mx-auto">
          <div className="bg-white text-black rounded-2xl shadow-lg p-6 transition-all">
            <div className="flex items-center mb-4">
              <img
                src={reviews[index].avatar}
                alt={reviews[index].name}
                className="w-12 h-12 rounded-full mr-3"
              />
              <h4 className="font-semibold">{reviews[index].name}</h4>
            </div>
            <div className="flex text-yellow-400 mb-3">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="currentColor" />
              ))}
            </div>
            <p className="text-gray-800">{reviews[index].text}</p>
          </div>

          {/* Controls */}
          <button
            onClick={prev}
            className="absolute -left-12 top-1/2 -translate-y-1/2 bg-white text-blue-600 p-2 rounded-full shadow"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={next}
            className="absolute -right-12 top-1/2 -translate-y-1/2 bg-white text-blue-600 p-2 rounded-full shadow"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ReviewsCarousel;
