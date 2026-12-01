document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active"); 
        } else {
          entry.target.classList.remove("active"); 
        }
      });
    },
    { threshold: 0.1 },
  );
  const revealElement = document.querySelector(".reveal");
  if (revealElement) {
    observer.observe(revealElement);
  }
  const menuBtn = document.getElementById("mobile-menu");
  const navLinks = document.querySelector(".nav-links");

  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }
});
