document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector(".site-header");
  const title = document.querySelector(".site-title");

  if (!header || !title) return;

  const updateHeader = () => {
    const isScrolled = window.scrollY > 50;
    header.classList.toggle("scrolled", isScrolled);
    title.classList.toggle("scrolled", isScrolled);
  };

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
});
