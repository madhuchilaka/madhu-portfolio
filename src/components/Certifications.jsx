import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

const certificates = [
  {
    title: "Machine Learning – IIT Guwahati",
    image: "/certificates/machine-learning-iit.jpg",
  },
  {
    title: "Advanced Diploma in Computer Applications (ADCA)",
    image: "/certificates/adca.jpg",
  },
  {
    title: "Java Full Stack with React JS & AI – NSTTP 2K24",
    image: "/certificates/java-fullstack.jpg",
  },
  {
    title: "Artificial Intelligence – Teachnook",
    image: "/certificates/teachnook-ai.jpg",
  },
  // {
  //   title: "AI with Machine Learning – IIT Hyderabad",
  //   image: "/certificates/iit-hyd-ml.jpg",
  // },
  {
    title: "Bridge Course – C, C++ & Data Structures",
    image: "/certificates/c-cpp-ds.jpg",
  },
];

const Certificates = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section
      id="certificates"
      className="relative min-h-screen bg-[#0a0f1c] py-20 px-6 text-center overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="absolute w-[450px] h-[450px] bg-purple-600/20 blur-[160px] rounded-full top-20 left-1/4 -z-10"></div>
      <div className="absolute w-[350px] h-[350px] bg-cyan-500/20 blur-[140px] rounded-full bottom-10 right-1/4 -z-10"></div>

      <h2 className="text-4xl font-bold text-white mb-16">
        My <span className="text-yellow-400">Certificates</span>
      </h2>

      {/* Swiper Carousel */}
      <Swiper
  breakpoints={{
    0: {
      slidesPerView: 1,
      spaceBetween: 16,
    },
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  }}
  loop={true}
  speed={4000}
  freeMode={true}
  allowTouchMove={true}
  autoplay={{
    delay: 0,
    disableOnInteraction: false,
  }}
  modules={[Autoplay]}
  className="max-w-5xl mx-auto"
>
  {certificates.map((cert, index) => (
    <SwiperSlide key={index} >
      <div
        className="bg-white/10 backdrop-blur-lg border border-white/20 
                   rounded-xl overflow-hidden shadow-lg cursor-pointer transition hover:scale-105"
        onClick={() => setSelectedImage(cert.image)}
      >
        <img
          src={cert.image}
          alt={cert.title}
          className="w-full h-48 object-cover"
        />

        <div className="p-4">
          <h3 className="text-white text-base font-semibold">
            {cert.title}
          </h3>
        </div>
      </div>
    </SwiperSlide>
  ))}
</Swiper>

      {/* Simple Modal Zoom (No Drag) */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.img
              src={selectedImage}
              alt="Preview"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="max-w-[90%] max-h-[90%] rounded-lg shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;