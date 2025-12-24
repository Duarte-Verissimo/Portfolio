// JavaScript for Portfolio Website

document.addEventListener("DOMContentLoaded", function () {
  const mobileMenuButton = document.getElementById("mobile-menu");
  const mobileMenuNav = document.getElementById("mobile-nav");

  if (mobileMenuButton && mobileMenuNav) {
    mobileMenuButton.addEventListener("click", function () {
      const isOpen = mobileMenuNav.classList.toggle("mobile-nav--open");
      mobileMenuNav.setAttribute("aria-hidden", String(!isOpen));
      mobileMenuButton.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const mobileNavLinks = document.querySelectorAll("#mobile-nav .nav-link");
  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", function () {
      if (mobileMenuNav && mobileMenuButton) {
        mobileMenuNav.classList.remove("mobile-nav--open");
        mobileMenuNav.setAttribute("aria-hidden", "true");
        mobileMenuButton.setAttribute("aria-expanded", "false");
      }
    });
  });

  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (!href || !href.startsWith("#")) {
        return;
      }

      e.preventDefault();
      const targetId = href.substring(1);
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

window.addEventListener("resize", function () {
  const mobileMenuNav = document.getElementById("mobile-nav");
  const mobileMenuButton = document.getElementById("mobile-menu");

  if (window.innerWidth > 768 && mobileMenuNav && mobileMenuButton) {
    mobileMenuNav.classList.remove("mobile-nav--open");
    mobileMenuNav.setAttribute("aria-hidden", "true");
    mobileMenuButton.setAttribute("aria-expanded", "false");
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
  const navbar = document.querySelector(".site-nav");
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.style.backgroundColor = "rgba(50, 59, 76, 0.98)";
      navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.2)";
    } else {
      navbar.style.backgroundColor = "rgba(50, 59, 76, 0.95)";
      navbar.style.boxShadow = "none";
    }
  }
});

const imageModal = document.getElementById("imageModal");

window.openImageModal = function openImageModal() {
  if (imageModal) {
    imageModal.classList.add("image-modal--visible");
    imageModal.setAttribute("aria-hidden", "false");
  }
};

window.closeImageModal = function closeImageModal() {
  if (imageModal) {
    imageModal.classList.remove("image-modal--visible");
    imageModal.setAttribute("aria-hidden", "true");
  }
};

if (imageModal) {
  imageModal.addEventListener("click", (event) => {
    if (event.target === imageModal) {
      window.closeImageModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    window.closeImageModal();
  }
});
