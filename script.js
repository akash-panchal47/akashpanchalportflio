AOS.init({
  duration: 1200,
  easing: 'ease-in-out',
  once: true
});

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const closeBtn = document.getElementById("closeBtn");
const navOverlay = document.getElementById("navOverlay");

menuBtn.onclick = () => {
  navLinks.classList.add("active");
  navOverlay.style.display = "block";
};

closeBtn.onclick = () => {
  navLinks.classList.remove("active");
  navOverlay.style.display = "none";
};

// Close sidebar if clicking overlay
navOverlay.onclick = () => {
  navLinks.classList.remove("active");
  navOverlay.style.display = "none";
};

// Auto hide navbar on scroll
let lastScroll = 0;
const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", () => {
  let currentScroll = window.pageYOffset;

  if (currentScroll > lastScroll && currentScroll > 100) {
    navbar.style.transform = "translateY(-100%)";
  } else {
    navbar.style.transform = "translateY(0)";
  }
  lastScroll = currentScroll;
});
