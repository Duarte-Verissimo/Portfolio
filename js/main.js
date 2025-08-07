// JavaScript for Portfolio Website

document.addEventListener("DOMContentLoaded", function () {
  // Mobile menu functionality
  const mobileMenuButton = document.getElementById("mobile-menu");
  const mobileMenuNav = document.getElementById("mobile-nav");

  if (mobileMenuButton && mobileMenuNav) {
    mobileMenuButton.addEventListener("click", function () {
      mobileMenuNav.classList.toggle("hidden");
    });
  }

  // Close mobile menu when clicking on a link
  const mobileNavLinks = document.querySelectorAll("#mobile-nav .nav-link");
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", function () {
      if (mobileMenuNav) {
        mobileMenuNav.classList.add("hidden");
      }
    });
  });

  // Smooth scrolling for all navigation links
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
});

// Handle window resize - Fix undefined variables
window.addEventListener("resize", function () {
  const mobileMenuNav = document.getElementById("mobile-nav");

  if (window.innerWidth > 768) {
    // Close mobile menu on larger screens
    if (mobileMenuNav) {
      mobileMenuNav.classList.add("hidden");
    }
  }
});

// Update current year
const yearElement = document.getElementById("current-year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements for animation
const animateElements = document.querySelectorAll(
  ".section, .project-card, .skill-category, .timeline-item, .education-item, .project"
);
animateElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

// Active navigation highlighting
const sections = document.querySelectorAll("section[id]");
const navLinksForHighlight = document.querySelectorAll('.nav-link[href^="#"]');

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinksForHighlight.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// Navbar scroll effect
window.addEventListener("scroll", () => {
  const navbar = document.querySelector("nav");
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.style.backgroundColor = "rgba(18, 19, 20, 0.98)";
    } else {
      navbar.style.backgroundColor = "rgba(18, 19, 20, 0.95)";
    }
  }
});
