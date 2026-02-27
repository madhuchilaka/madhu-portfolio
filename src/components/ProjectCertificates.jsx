import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const projectCertificates = [
  {
    title:
      "Industrial Program on Machine Learning – Project Completion Certificate",
    image: "/certificates/ML_project.jpg",
  },
];

const ProjectCertificates = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="project-certificates" className="py-24 bg-[#0a0f1c]">
      
      {/* Title */}
      <div className="text-center mb-14">
        <h2 className="text-4xl md:text-5xl font-semibold text-white">
          Project <span className="text-yellow-400">Certifications</span>
        </h2>
      </div>

      {/* Centered Card */}
      <div className="max-w-6xl mx-auto flex justify-center px-6">
        {projectCertificates.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            className="w-[350px] relative group cursor-pointer
                       bg-white/5 backdrop-blur-lg border border-white/10
                       rounded-2xl overflow-hidden shadow-xl
                       transition duration-300"
            onClick={() => setSelectedImage(item.image)}
          >
            {/* Smooth Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-r 
                            from-yellow-400/0 via-yellow-400/10 to-yellow-400/0 
                            opacity-0 group-hover:opacity-100 
                            blur-xl transition duration-500"></div>

            <img
              src={item.image}
              alt={item.title}
              className="w-full h-56 object-cover"
            />

            <div className="p-5 text-center">
              <h3 className="text-white font-semibold text-lg">
                {item.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-md 
                       flex items-center justify-center z-50"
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
              className="max-w-[90%] max-h-[90vh] rounded-lg shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectCertificates;