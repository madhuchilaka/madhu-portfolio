import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-[#0f172a]"
    >
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl font-bold text-cyan-400"
      >
        About Me
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        viewport={{ once: true }}
        className="mt-8 max-w-3xl text-gray-300 text-lg leading-relaxed"
      >
        I am an AI/ML enthusiast passionate about building intelligent systems
        and scalable web applications. With strong foundations in Java Full
        Stack development and Python, I focus on combining data-driven
        intelligence with modern web technologies to solve real-world
        problems.
      </motion.p>
    </section>
  );
};

export default About;