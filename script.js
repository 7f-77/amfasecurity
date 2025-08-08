// Animate Hero Section with GSAP
document.addEventListener("DOMContentLoaded", () => {
  gsap.from(".hero h2", { duration: 1, y: -50, opacity: 0, ease: "power3.out" });
  gsap.from(".hero p", { duration: 1.2, y: 30, opacity: 0, delay: 0.3 });
  gsap.from(".cta", { duration: 1.2, opacity: 0, scale: 0.8, delay: 0.6 });

  particlesJS("particles-js", {
    particles: {
      number: { value: 60, density: { enable: true, value_area: 800 } },
      color: { value: "#7f00ff" },
      shape: { type: "circle" },
      opacity: { value: 0.3, random: true },
      size: { value: 3, random: true },
      line_linked: {
        enable: true,
        distance: 150,
        color: "#7f00ff",
        opacity: 0.2,
        width: 1
      },
      move: {
        enable: true,
        speed: 2,
        direction: "none",
        out_mode: "out"
      }
    },
    interactivity: {
      events: {
        onhover: { enable: true, mode: "grab" }
      },
      modes: {
        grab: {
          distance: 140,
          line_linked: { opacity: 0.4 }
        }
      }
    },
    retina_detect: true
  });
});
