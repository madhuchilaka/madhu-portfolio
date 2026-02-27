// import { motion } from "framer-motion";

// const Navbar = () => {
//   return (
//     <motion.nav
//       initial={{ y: -80 }}
//       animate={{ y: 0 }}
//       transition={{ duration: 0.8 }}
//       className="fixed top-0 left-0 w-full bg-[#0a0f1c]/80 backdrop-blur-md text-white flex justify-between items-center px-10 py-4 z-50"
//     >
//       <h1 className="text-xl font-bold text-cyan-400">
//         Madhu.dev
//       </h1>

//       {/* <ul className="flex gap-8">
//         <li><a href="#home">Home</a></li>
//         <li><a href="#about">About</a></li>
//         <li><a href="#skills">Skills</a></li>
//         <li><a href="#projects">Projects</a></li>
//         <li><a href="#certificates">Certificates</a></li>
//         <li><a href="#internships">Internships</a></li>
//         <li><a href="#workshops">Workshops</a></li>
//         <li><a href="#contact">Contact</a></li>

//       </ul> */}

//       <ul className="flex gap-8 text-gray-300">
//   <li>
//     <a href="#home" className="hover:text-cyan-400 transition">
//       Home
//     </a>
//   </li>
//   <li>
//     <a href="#about" className="hover:text-cyan-400 transition">
//       About
//     </a>
//   </li>
//   <li>
//     <a href="#skills" className="hover:text-cyan-400 transition">
//       Skills
//     </a>
//   </li>
//   <li>
//     <a href="#projects" className="hover:text-cyan-400 transition">
//       Projects
//     </a>
//   </li>
//   <li>
//     <a href="#certificates" className="hover:text-cyan-400 transition">
//       Certificates
//     </a>
//   </li>
//   <li>
//     <a href="#internships" className="hover:text-cyan-400 transition">
//       Internships
//     </a>
//   </li>
//   <li>
//     <a href="#workshops" className="hover:text-cyan-400 transition">
//       Workshops
//     </a>
//   </li>
//   <li>
//   <a href="#project-certificates" className="hover:text-yellow-400 transition">
//     Project Certifications
//   </a>
// </li>
//   <li>
//     <a href="#contact" className="hover:text-cyan-400 transition">
//       Contact
//     </a>
//   </li>
  
  
  
// </ul>
//     </motion.nav>
//   );
// };

// export default Navbar;








import { motion } from "framer-motion";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full bg-[#0a0f1c]/80 backdrop-blur-md text-white z-50"
    >
      <div className="flex justify-between items-center px-6 md:px-10 py-4">
        <h1 className="text-xl font-bold text-cyan-400">
          Madhu 
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-gray-300">
          <li><a href="#home" className="hover:text-cyan-400 transition">Home</a></li>
          <li><a href="#about" className="hover:text-cyan-400 transition">About</a></li>
          <li><a href="#skills" className="hover:text-cyan-400 transition">Skills</a></li>
          <li><a href="#projects" className="hover:text-cyan-400 transition">Projects</a></li>
          <li><a href="#certificates" className="hover:text-cyan-400 transition">Certificates</a></li>
          <li><a href="#internships" className="hover:text-cyan-400 transition">Internships</a></li>
          <li><a href="#workshops" className="hover:text-cyan-400 transition">Workshops</a></li>
          <li><a href="#project-certificates" className="hover:text-cyan-400 transition">Project Certifications</a></li>
          <li><a href="#contact" className="hover:text-cyan-400 transition">Contact</a></li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#111827] px-6 py-6 space-y-4 text-gray-300">
          <a href="#home" onClick={() => setOpen(false)} className="block">Home</a>
          <a href="#about" onClick={() => setOpen(false)} className="block">About</a>
          <a href="#skills" onClick={() => setOpen(false)} className="block">Skills</a>
          <a href="#projects" onClick={() => setOpen(false)} className="block">Projects</a>
          <a href="#certificates" onClick={() => setOpen(false)} className="block">Certificates</a>
          <a href="#internships" onClick={() => setOpen(false)} className="block">Internships</a>
          <a href="#workshops" onClick={() => setOpen(false)} className="block">Workshops</a>
          <a href="#project-certificates" onClick={() => setOpen(false)} className="block">
            Project Certifications
          </a>
          <a href="#contact" onClick={() => setOpen(false)} className="block">Contact</a>
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;