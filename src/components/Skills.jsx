import { motion } from "framer-motion";

const skills = [
  { name: "Java", level: 85 },
  { name: "Python", level: 90 },
  { name: "React", level: 80 },
  { name: "Machine Learning", level: 75 },
  { name: "SQL", level: 80 },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen bg-[#0f172a] flex flex-col items-center justify-center px-6 py-20"
    >
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl font-bold text-cyan-400 mb-16"
      >
        Skills
      </motion.h2>

      <div className="w-full max-w-3xl space-y-8">
        {skills.map((skill, index) => (
          <div key={index}>
            <div className="flex justify-between mb-2 text-gray-300">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>

            <div className="w-full bg-gray-700 h-3 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="h-3 bg-cyan-400 rounded-full"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;