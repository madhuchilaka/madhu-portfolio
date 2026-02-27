
// import { motion } from "framer-motion";

// const Hero = () => {
//   return (
//     <section className="h-screen flex flex-col justify-center items-center text-center">
//       <motion.h1
//         initial={{ opacity: 0, y: -50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         className="text-5xl font-bold"
//       >
//         Hi, I'm <span className="text-primary">Madhu Babu Chilaka</span>
//       </motion.h1>

//       <motion.p
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 1 }}
//         className="mt-6 text-xl text-gray-300 max-w-xl"
//       >
//         AI/ML Enthusiast | Java Full Stack Developer | Python Developer  
//         Building intelligent systems and scalable web applications.
//       </motion.p>
//     </section>
//   );
// };

// export default Hero;














// import { motion } from "framer-motion";

// const colors = [
//   "#00f5ff",
//   "#ff00ff",
//   "#7c3aed",
//   "#00ff88",
//   "#ff9800",
// ];

// const Hero = () => {
//   return (
//     //<section className="relative h-screen w-screen flex flex-col justify-center items-center text-center overflow-hidden bg-[#0a0f1c]">
//     <section id="home" className="h-screen flex flex-col justify-center items-center text-center relative z-20">
//       {/* Glow Blob 1 - Travels 4 Corners */}
//       <motion.div
//         animate={{
//           x: [0, window.innerWidth - 300, window.innerWidth - 300, 0, 0],
//           y: [0, 0, window.innerHeight - 300, window.innerHeight - 300, 0],
//           backgroundColor: colors,
//         }}
//         transition={{
//           duration: 20,
//           repeat: Infinity,
//           ease: "linear",
//         }}
//         className="absolute w-[300px] h-[300px] opacity-40 rounded-full blur-[100px]"
//       />

//       {/* Glow Blob 2 - Opposite Direction */}
//       <motion.div
//         animate={{
//           x: [window.innerWidth - 400, 0, 0, window.innerWidth - 400, window.innerWidth - 400],
//           y: [window.innerHeight - 400, window.innerHeight - 400, 0, 0, window.innerHeight - 400],
//           backgroundColor: colors.slice().reverse(),
//         }}
//         transition={{
//           duration: 25,
//           repeat: Infinity,
//           ease: "linear",
//         }}
//         className="absolute w-[400px] h-[400px] opacity-40 rounded-full blur-[120px]"
//       />

//       {/* Main Text */}
//       <motion.h1
//         initial={{ opacity: 0, y: -50 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         className="text-5xl font-bold text-white relative z-10"
//       >
//         Hi, I'm <span className="text-yellow-400">Madhu Babu Chilaka</span>
//       </motion.h1>

//       <motion.p
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 1 }}
//         className="mt-6 text-xl text-gray-300 max-w-xl relative z-10"
//       >
//         AI/ML Enthusiast | Java Full Stack Developer | Python Developer
//         <br />
//         Building intelligent systems and scalable web applications.
//       </motion.p>

//     </section>
//   );
// };

// export default Hero;










import { motion } from "framer-motion";
import ParticlesBackground from "./ImageParticles";

const colors = [
  "#00f5ff",
  "#ff00ff",
  "#7c3aed",
  "#00ff88",
  "#ff9800",
];

const Hero = () => {
  return (
    <section
      id="home"
      //className="pt-20"
      className="relative min-h-screen bg-[#0a0f1c] flex items-center overflow-hidden pt-24 px-6"
    >
      {/* Glow Blob 1 */}
      <motion.div
        animate={{
          x: [0, 300, 300, 0, 0],
          y: [0, 0, 200, 200, 0],
          backgroundColor: colors,
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute w-[300px] h-[300px] opacity-30 rounded-full blur-[120px]"
      />

      {/* Glow Blob 2 */}
      <motion.div
        animate={{
          x: [400, 0, 0, 400, 400],
          y: [300, 300, 0, 0, 300],
          backgroundColor: colors.slice().reverse(),
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute w-[350px] h-[350px] opacity-30 rounded-full blur-[150px]"
      />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center w-full">

        {/* LEFT - IMAGE */}
        <div className="flex justify-center md:justify-start">
          <div className="relative">

            {/* Gradient Glow Ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-yellow-400 blur-md opacity-70 animate-pulse"></div>

            <img
              src="/profile.jpg"   // Put image in public/profile.jpg
              alt="Madhu Babu"
              className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 object-cover rounded-full border-4 border-[#0a0f1c] shadow-2xl"
            />
          </div>
        </div>

        

        {/* RIGHT - TEXT */}
        <div className="text-center md:text-left">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white"
          >
            Hi, I'm{" "}
            <span className="text-yellow-400">
              Madhu Babu Chilaka
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 text-gray-300 text-base sm:text-lg md:text-xl max-w-xl"
          >
            AI/ML Enthusiast | Java Full Stack Developer | Python Developer
            <br />
            Building intelligent systems and scalable web applications.
          </motion.p>

          <a
            href="/resume.pdf"
            download
            className="inline-block mt-8 bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:scale-105 transition"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;