const title = document.querySelector(".hero h2");

const roles = ["IT Student", "Future Developer", "Web Development Learner"];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {
  const currentRole = roles[roleIndex];

  title.textContent = currentRole.substring(0, charIndex);

  if (!deleting) {
    charIndex++;

    if (charIndex > currentRole.length) {
      deleting = true;
      setTimeout(typingEffect, 1200);
      return;
    }
  } else {
    charIndex--;

    if (charIndex < 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      charIndex = 0;
    }
  }

  setTimeout(typingEffect, deleting ? 50 : 100);
}

typingEffect();

const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });
});

const revealElements = document.querySelectorAll(
  ".section-heading, .about-image, .about-text, .skill-card, .project-card, .experience-card, .contact-text, .contact-details",
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  },
);

revealElements.forEach((element) => {
  element.classList.add("reveal");
  observer.observe(element);
});

const topButton = document.createElement("button");

topButton.innerHTML = "↑";
topButton.className = "back-to-top";

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    topButton.classList.add("visible");
  } else {
    topButton.classList.remove("visible");
  }
});

topButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

const footer = document.querySelector("footer p");

footer.textContent = `© ${new Date().getFullYear()} Sakhim. All Rights Reserved.`;

const email = "khimsa434@gmail.com";

console.log("Contact email:", email);
