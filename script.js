// Mobile Navigation Toggle
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const navbar = document.getElementById("navbar");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");

  // Animate hamburger icon
  const spans = hamburger.querySelectorAll("span");
  if (navMenu.classList.contains("active")) {
    spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
    spans[1].style.opacity = "0";
    spans[2].style.transform = "rotate(-45deg) translate(7px, -6px)";
  } else {
    spans[0].style.transform = "none";
    spans[1].style.opacity = "1";
    spans[2].style.transform = "none";
  }
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
    const spans = hamburger.querySelectorAll("span");
    spans[0].style.transform = "none";
    spans[1].style.opacity = "1";
    spans[2].style.transform = "none";
  });
});

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  // Add scrolled class for styling
  if (currentScroll > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  lastScroll = currentScroll;
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute("id");

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      current = sectionId;
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    // Prevent default only if it's a hash link on the same page
    const href = this.getAttribute("href");
    if (href.startsWith("#") && href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);

      if (target) {
        const offsetTop = target.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    }
  });
});

// Intersection Observer for Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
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
document.addEventListener("DOMContentLoaded", () => {
  // Animate timeline items
  const timelineItems = document.querySelectorAll(".timeline-item");
  timelineItems.forEach((item, index) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(30px)";
    item.style.transition = `all 0.6s ease ${index * 0.2}s`;
    observer.observe(item);
  });

  // Animate skill cards
  const skillCards = document.querySelectorAll(".skill-category-card");
  skillCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
  });

  // Animate project cards
  const projectCards = document.querySelectorAll(".project-full-card");
  projectCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = `all 0.6s ease ${index * 0.2}s`;
    observer.observe(card);
  });

  // Animate education cards
  const educationCards = document.querySelectorAll(".education-card");
  educationCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = `all 0.6s ease ${index * 0.2}s`;
    observer.observe(card);
  });

  // Animate certification card
  const certificationCard = document.querySelector(".certification-card");
  if (certificationCard) {
    certificationCard.style.opacity = "0";
    certificationCard.style.transform = "translateY(30px)";
    certificationCard.style.transition = "all 0.6s ease";
    observer.observe(certificationCard);
  }

  // Animate contact cards
  const contactCards = document.querySelectorAll(".contact-card-inline");
  contactCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = `all 0.6s ease ${index * 0.2}s`;
    observer.observe(card);
  });
});

// Parallax effect for gradient orbs
window.addEventListener("mousemove", (e) => {
  const mouseX = e.clientX / window.innerWidth;
  const mouseY = e.clientY / window.innerHeight;

  const orb1 = document.querySelector(".orb-1");
  const orb2 = document.querySelector(".orb-2");
  const orb3 = document.querySelector(".orb-3");

  if (orb1 && orb2 && orb3) {
    orb1.style.transform = `translate(${mouseX * 50}px, ${mouseY * 50}px)`;
    orb2.style.transform = `translate(${mouseX * -30}px, ${mouseY * 30}px)`;
    orb3.style.transform = `translate(${mouseX * 40}px, ${mouseY * -40}px)`;
  }
});

// Console Easter Egg
console.log(
  "%c👋 Welcome to my portfolio!",
  "font-size: 24px; font-weight: bold; color: #0d9488; text-shadow: 2px 2px 4px rgba(13, 148, 136, 0.3);",
);
console.log(
  "%c📊 Data Analyst | Power BI | SQL",
  "font-size: 16px; color: #10b981;",
);
console.log(
  "%c📧 Contact: ranjiece@gmail.com",
  "font-size: 14px; color: #94a3b8;",
);

// Performance monitoring
window.addEventListener("load", () => {
  const loadTime =
    window.performance.timing.domContentLoadedEventEnd -
    window.performance.timing.navigationStart;
  console.log(
    `%c⚡ Page loaded in ${loadTime}ms`,
    "font-size: 12px; color: #2dd4bf;",
  );
});

// ------------------ Calculate Experience ------------------ //
document.addEventListener("DOMContentLoaded", () => {
  // March 2023 -> Month is 0-indexed (0=Jan, 2=Mar)
  const firstMonth = new Date(2023, 2);
  const today = new Date();

  let months = (today.getFullYear() - firstMonth.getFullYear()) * 12;
  months += today.getMonth() - firstMonth.getMonth();

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  let experienceText = "";
  if (years > 0 && remainingMonths > 0) {
    experienceText = `${years} years ${remainingMonths} months`;
  } else if (years > 0) {
    experienceText = `${years} years`;
  } else {
    experienceText = `${remainingMonths} months`;
  }

  // Update the HTML dynamically
  const expElem = document.getElementById("experience-years");
  if (expElem) {
    expElem.textContent = experienceText;
  }
});
