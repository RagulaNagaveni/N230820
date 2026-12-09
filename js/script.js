const skills = ["HTML", "CSS", "JavaScript", "Git", "Python", "SQL"];
const skillsList = document.getElementById("skillsList");

skills.forEach((skill) => {
  const item = document.createElement("li");
  item.textContent = skill;
  skillsList.appendChild(item);
});

// Time-based greeting
const hour = new Date().getHours();
let greeting;

if (hour < 12) {
  greeting = "Good morning";
} else if (hour < 17) {
  greeting = "Good afternoon";
} else {
  greeting = "Good evening";
}

document.getElementById("greeting").textContent =
  `${greeting}, welcome to my portfolio!`;

// Insert the current year
document.getElementById("year").textContent = new Date().getFullYear();

// Dark and light theme toggle
const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
});

// Ask before opening a project link
document.querySelectorAll(".project-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    const shouldOpen = window.confirm("Open this project in a new tab?");
    if (!shouldOpen) {
      event.preventDefault();
    }
  });
});

// Contact form validation and on-page feedback
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (name.length < 3) {
    formMessage.textContent = "Name must have at least 3 characters.";
  } else if (!validEmail) {
    formMessage.textContent = "Enter a valid email address.";
  } else if (message.length < 10) {
    formMessage.textContent = "Message must have at least 10 characters.";
  } else {
    formMessage.textContent =
      `Thanks, ${name}! Your message is ready to send.`;
    contactForm.reset();
  }
});

// Show the back-to-top button after scrolling 300px
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 300);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});