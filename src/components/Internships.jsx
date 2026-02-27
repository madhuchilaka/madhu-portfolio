import { motion } from "framer-motion";

const internships = [
  {
    title: "15-Day Free Virtual Internship – AI/ML Data Science",
    image: "/certificates/ai-ml-internship.jpg",
  },
  {
    title: "Machine Learning Internship – 1Stop",
    image: "/certificates/ML_internship.jpg",
  },
];

const Internships = () => {
  return (
    <section
      id="internships"
      className="relative py-28 bg-[#0a0f1c] overflow-hidden"
    >
      {/* Background Glow Effects */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600 opacity-20 blur-[200px] rounded-full top-10 left-20"></div>
      <div className="absolute w-[400px] h-[400px] bg-blue-500 opacity-20 blur-[180px] rounded-full bottom-10 right-20"></div>

      {/* Section Title */}
      <div className="relative z-10 text-center mb-16">
        <h2 className="text-5xl font-semibold text-white tracking-tight">
          My <span className="text-yellow-400">Internships</span>
        </h2>
        <p className="text-gray-400 mt-4 text-lg">
          Hands-on experience & practical industry exposure
        </p>
      </div>

      {/* Glass Cards */}
      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6">
        {internships.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="group bg-white/5 backdrop-blur-xl border border-white/10 
                       rounded-3xl shadow-2xl overflow-hidden 
                       hover:shadow-purple-500/20 hover:-translate-y-4 
                       transition-all duration-500"
          >
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
              />
            </div>

            {/* Content */}
            <div className="p-8 text-center">
              <h3 className="text-white text-xl font-medium leading-relaxed">
                {item.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Internships;