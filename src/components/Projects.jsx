// // import { motion } from "framer-motion";

// // const projects = [
// //   {
// //     title: "Diabetes Prediction System",
// //     description:
// //       "Machine Learning model built using Python to predict diabetes based on medical data.",
// //     tech: ["Python", "ML", "Pandas", "Scikit-Learn"],
// //   },
// //   {
// //     title: "Smart Bike Crash Detection",
// //     description:
// //       "IoT-based crash detection system with GPS & GSM for emergency alerts.",
// //     tech: ["Arduino", "ESP32", "GSM", "GPS"],
// //   },
// //   {
// //     title: "Real-Time Fraud Detection",
// //     description:
// //       "AI-based fraud detection system for e-commerce transactions.",
// //     tech: ["Python", "Machine Learning", "Flask"],
// //   },
// // ];

// // const Projects = () => {
// //   return (
// //     <section
// //       id="projects"
// //       className="min-h-screen bg-[#0a0f1c] px-6 py-20 flex flex-col items-center"
// //     >
// //       <motion.h2
// //         initial={{ opacity: 0, y: -40 }}
// //         whileInView={{ opacity: 1, y: 0 }}
// //         transition={{ duration: 0.8 }}
// //         viewport={{ once: true }}
// //         className="text-4xl font-bold text-cyan-400 mb-16"
// //       >
// //         Projects
// //       </motion.h2>

// //       <div className="grid md:grid-cols-3 gap-8 max-w-6xl w-full">
// //         {projects.map((project, index) => (
// //           <motion.div
// //             key={index}
// //             whileHover={{ y: -10, scale: 1.03 }}
// //             transition={{ type: "spring", stiffness: 200 }}
// //             className="bg-[#111827] p-6 rounded-xl shadow-lg border border-cyan-400/10"
// //           >
// //             <h3 className="text-xl font-semibold text-white mb-4">
// //               {project.title}
// //             </h3>

// //             <p className="text-gray-400 mb-4">
// //               {project.description}
// //             </p>

// //             <div className="flex flex-wrap gap-2">
// //               {project.tech.map((tech, i) => (
// //                 <span
// //                   key={i}
// //                   className="bg-cyan-400/10 text-cyan-400 px-3 py-1 text-sm rounded-full"
// //                 >
// //                   {tech}
// //                 </span>
// //               ))}
// //             </div>
// //           </motion.div>
// //         ))}
// //       </div>
// //     </section>
// //   );
// // };

// // export default Projects;










// import { motion } from "framer-motion";

// const projects = [
//   {
//     title: "Diabetes Prediction System",
//     description:
//       "Machine Learning model built using Python to predict diabetes based on medical data.",
//     tech: ["Python", "ML", "Pandas", "Scikit-Learn"],
//   },
//   {
//     title: "Smart Bike Crash Detection",
//     description:
//       "IoT-based crash detection system with GPS & GSM for emergency alerts.",
//     tech: ["Arduino", "ESP32", "GSM", "GPS"],
//   },
//   {
//     title: "Real-Time Fraud Detection",
//     description:
//       "AI-based fraud detection system for e-commerce transactions.",
//     tech: ["Python", "Machine Learning", "Flask"],
//   },
// ];

// const Projects = () => {
//   return (
//     <section
//       id="projects"
//       className="min-h-screen bg-[#0a0f1c] px-6 py-20 flex flex-col items-center relative"
//     >
//       <motion.h2
//         initial={{ opacity: 0, y: -40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         viewport={{ once: true }}
//         className="text-4xl font-bold text-cyan-400 mb-16"
//       >
//         Projects
//       </motion.h2>

//       <div className="grid md:grid-cols-3 gap-10 max-w-6xl w-full">
//         {projects.map((project, index) => (
//           <motion.div
//             key={index}
//             whileHover={{ y: -12, scale: 1.03 }}
//             transition={{ type: "spring", stiffness: 200 }}
//             className="relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-[0_0_25px_rgba(0,255,255,0.08)] hover:shadow-[0_0_40px_rgba(0,255,255,0.25)] transition-all duration-300"
//           >
//             <h3 className="text-xl font-semibold text-white mb-4">
//               {project.title}
//             </h3>

//             <p className="text-gray-300 mb-5 text-sm leading-relaxed">
//               {project.description}
//             </p>

//             <div className="flex flex-wrap gap-2">
//               {project.tech.map((tech, i) => (
//                 <span
//                   key={i}
//                   className="bg-cyan-400/10 text-cyan-400 px-3 py-1 text-xs rounded-full border border-cyan-400/20"
//                 >
//                   {tech}
//                 </span>
//               ))}
//             </div>

//             {/* Glass Shine Overlay */}
//             <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Projects;









import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";

const projects = [
  {
    title: "Diabetes Prediction System",
    description:
      "Machine Learning model built using Python to predict diabetes.",
    tech: ["Python", "ML", "Pandas"],
    github: "#",
    live: "#",
  },
  {
    title: "Smart Bike Crash Detection",
    description:
      "IoT crash detection system with GPS & GSM alerts.",
    tech: ["ESP32", "GPS", "GSM"],
    github: "#",
    live: "#",
  },
  {
    title: "Real-Time Fraud Detection",
    description:
      "AI-based fraud detection for e-commerce transactions.",
    tech: ["Python", "Flask", "ML"],
    github: "#",
    live: "#",
  },
  
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen bg-[#0a0f1c] px-6 py-20 flex flex-col items-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl font-bold text-cyan-400 mb-16"
      >
        Projects
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl w-full">
        {projects.map((project, index) => (
          <Tilt
            key={index}
            tiltMaxAngleX={10}
            tiltMaxAngleY={10}
            glareEnable={true}
            glareMaxOpacity={0.2}
            scale={1.03}
          >
            <motion.div
              whileHover={{ y: -10 }}
              className="relative bg-white/5 backdrop-blur-lg border border-cyan-400/20 rounded-2xl p-6 shadow-[0_0_30px_rgba(0,255,255,0.08)] hover:shadow-[0_0_50px_rgba(0,255,255,0.3)] transition-all duration-300"
            >
              <h3 className="text-xl font-semibold text-white mb-4">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-4 text-sm">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-cyan-400/10 text-cyan-400 px-3 py-1 text-xs rounded-full border border-cyan-400/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  className="px-4 py-2 text-sm bg-cyan-400/10 text-cyan-400 border border-cyan-400/30 rounded-lg hover:bg-cyan-400 hover:text-black transition"
                >
                  GitHub
                </a>

                <a
                  href={project.live}
                  className="px-4 py-2 text-sm bg-purple-500/10 text-purple-400 border border-purple-400/30 rounded-lg hover:bg-purple-500 hover:text-black transition"
                >
                  Live
                </a>
              </div>
            </motion.div>
          </Tilt>
        ))}
      </div>
    </section>
  );
};

export default Projects;