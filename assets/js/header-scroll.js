document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector(".site-header");
  const title = document.querySelector(".site-title");

  if (!header || !title) return;

  const updateHeader = () => {
    const scrollY = window.scrollY;
    const isScrolled = scrollY > 50;
    header.classList.toggle("scrolled", isScrolled);
    const shrink = Math.min(scrollY / 50, 1) * 0.325;
    title.style.setProperty("--header-shrink", `${shrink}rem`);
  };

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
});
