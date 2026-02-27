import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadFull } from "tsparticles";

const ImageParticles = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <Particles
      init={particlesInit}
      options={{
        fullScreen: false,
        background: { color: "transparent" },
        particles: {
          number: { value: 40 },
          color: { value: ["#00f5ff", "#ff00ff", "#00ff88"] },
          shape: { type: "circle" },
          opacity: { value: 0.6 },
          size: { value: 3 },
          move: {
            enable: true,
            speed: 1,
            direction: "none",
            outModes: { default: "bounce" },
          },
        },
      }}
      className="w-full h-full"
    />
  );
};

export default ImageParticles;