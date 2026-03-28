import React, { useEffect, useState } from 'react';
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const ParticlesBackground = () => {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      options={{
        fpsLimit: 120,
        interactivity: {
          events: {
            onClick: {
              enable: true,
              mode: "repulse",
            },
            onHover: {
              enable: true,
              mode: ["grab", "bubble"], // Upgraded to premium magnetic pull & dimensional expansion
            },
            resize: true,
          },
          modes: {
            repulse: {
              distance: 250,
              duration: 0.4,
            },
            grab: {
              distance: 180,
              links: {
                opacity: 0.3,
                color: "#14b8a6"
              },
            },
            bubble: {
              distance: 150,
              size: 5,
              duration: 2,
              opacity: 0.8,
            },
          },
        },
        particles: {
          color: {
            value: ["#9333ea", "#14b8a6"],
          },
          move: {
            direction: "none",
            enable: true,
            outModes: {
              default: "bounce",
            },
            random: true,
            speed: 0.6, // Speed tuned to 0.6
            straight: false,
          },
          number: {
            density: {
              enable: true,
              area: 800,
            },
            value: 70, // 60-80 range mapped directly
          },
          opacity: {
            value: 0.4, // Opacity shifted to 0.4
          },
          shape: {
            type: "circle",
          },
          size: {
            value: { min: 2, max: 4 }, // Size mapped to 2-4px
          },
          // Keep base global links disabled; only enabled on hover via connect interact
          links: {
            enable: false,
          }
        },
        detectRetina: true,
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1, /* Safe zone under UI but above Aurora */
        pointerEvents: 'auto', // Must explicitly capture mouse for repel/connect to work
      }}
    />
  );
};

export default ParticlesBackground;
