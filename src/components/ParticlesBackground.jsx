import Particles from "react-tsparticles";
import { loadSlim } from "tsparticles-slim";

const ParticlesBackground = () => {
  const particlesInit = async (main) => {
    await loadSlim(main);
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        background: { color: "#0a0f1c" },
        particles: {
          number: { value: 80 },
          color: { value: "#00f5ff" },
          links: {
            enable: true,
            color: "#00f5ff",
            distance: 150,
          },
          move: { enable: true, speed: 2 },
        },
      }}
      className="absolute top-0 left-0 -z-10"
    />
  );
};

export default ParticlesBackground;