document.addEventListener("DOMContentLoaded", () => {
  // Sloganın süzülerek gelmesini sağlayan takip sistemi
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active"); // Ekrana girince görünür yap
        } else {
          entry.target.classList.remove("active"); // Ekrandan çıkınca tekrar gizle (yukarı çıkınca efektin tekrar etmesi için)
        }
      });
    },
    { threshold: 0.1 },
  );

  // Sadece .reveal sınıfı olan başlığı takibe al
  const revealElement = document.querySelector(".reveal");
  if (revealElement) {
    observer.observe(revealElement);
  }

  // MOBİL MENÜ KODU (Bu da lazım)
  const menuBtn = document.getElementById("mobile-menu");
  const navLinks = document.querySelector(".nav-links");

  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }
});
