document.addEventListener("DOMContentLoaded", function () {
  console.log("Página principal cargada y DOM listo.");

  // --- ANIMATIONS ---
  function animateStats() {
    const stats = document.querySelectorAll(".stat-number");
    stats.forEach((stat) => {
      const target = parseInt(stat.getAttribute("data-target"));
      if (isNaN(target)) return;
      const duration = 2000;
      let current = 0;
      const increment = target / (duration / 16);

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          stat.textContent = target.toLocaleString();
          clearInterval(timer);
        } else {
          stat.textContent = Math.floor(current).toLocaleString();
        }
      }, 16);
    });
  }

  function animateProgressBars() {
    const progressBars = document.querySelectorAll(".progress-bar");
    progressBars.forEach((bar) => {
      const width = bar.getAttribute("data-width");
      if (width) {
        bar.style.width = width + "%";
      }
    });
  }

  // --- INTERSECTION OBSERVER for animations ---
  const sectionsToObserve = document.querySelectorAll(
    ".stats-section, .tech-showcase"
  );
  if (sectionsToObserve.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.classList.contains("stats-section")) {
              animateStats();
            }
            if (entry.target.classList.contains("tech-showcase")) {
              animateProgressBars();
            }
            observer.unobserve(entry.target); // Animate only once
          }
        });
      },
      { threshold: 0.3 }
    );

    sectionsToObserve.forEach((section) => observer.observe(section));
  }

  // --- PARTICLES.JS INITIALIZATION ---
  if (
    typeof particlesJS !== "undefined" &&
    document.getElementById("particles-js")
  ) {
    particlesJS("particles-js", {
      "particles": {
        "number": {
          "value": 150,
          "density": {
            "enable": true,
            "value_area": 800
          }
        },
        "color": {
          "value": "#ffffff"
        },
        "shape": {
          "type": "circle"
        },
        "opacity": {
          "value": 0.5,
          "random": true
        },
        "size": {
          "value": 3,
          "random": true
        },
        "line_linked": {
          "enable": true,
          "distance": 150,
          "color": "#ffffff",
          "opacity": 0.3,
          "width": 1
        },
        "move": {
          "enable": true,
          "speed": 2,
          "direction": "none",
          "random": true,
          "straight": false,
          "out_mode": "out",
          "bounce": false
        }
      },
      "interactivity": {
        "detect_on": "canvas",
        "events": {
          "onhover": {
            "enable": true,
            "mode": "repulse"
          },
          "onclick": {
            "enable": false,
            "mode": "push"
          },
          "resize": true
        },
        "modes": {
          "repulse": {
            "distance": 100,
            "duration": 0.4
          }
        }
      },
      "retina_detect": true
    });
  }

  // --- CAREER SIMULATOR ---
  const specializationEl = document.getElementById("specialization");
  const experienceEl = document.getElementById("experience");
  const salaryAmountEl = document.getElementById("salary-amount");
  const expValueEl = document.getElementById("exp-value");

  if (specializationEl && experienceEl && salaryAmountEl && expValueEl) {
    const salaryRanges = {
      ai: [
        45000, 65000, 90000, 120000, 150000, 180000, 220000, 260000, 300000,
        350000, 400000,
      ],
      web: [
        40000, 55000, 75000, 95000, 115000, 135000, 155000, 175000, 195000,
        215000, 235000,
      ],
      data: [
        50000, 70000, 95000, 120000, 145000, 170000, 195000, 220000, 245000,
        270000, 300000,
      ],
      cyber: [
        48000, 68000, 92000, 118000, 144000, 170000, 196000, 222000, 248000,
        274000, 300000,
      ],
      cloud: [
        52000, 72000, 98000, 125000, 152000, 179000, 206000, 233000, 260000,
        287000, 315000,
      ],
    };

    function updateSalary() {
      const specialization = specializationEl.value;
      const experience = parseInt(experienceEl.value);

      // Check if the keys exist before accessing
      if (
        salaryRanges[specialization] &&
        salaryRanges[specialization][experience] !== undefined
      ) {
        const salary = salaryRanges[specialization][experience];
        salaryAmountEl.textContent = `$${salary.toLocaleString()}`;
      }

      expValueEl.textContent = `${experience} años`;
    }

    // Add event listeners
    specializationEl.addEventListener("input", updateSalary);
    experienceEl.addEventListener("input", updateSalary);

    // Initial call to set default value
    updateSalary();
  }

  // --- HIGHLIGHT.JS ---
  if (typeof hljs !== "undefined") {
    hljs.highlightAll();
  }
});

// Smooth scroll function (can be outside DOMContentLoaded as it's just a definition)
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
}

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  item.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});
