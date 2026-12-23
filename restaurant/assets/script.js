document.querySelectorAll(".nav-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.querySelector(button.dataset.target);
    if (!target) return;
    target.classList.toggle("open");
    button.setAttribute("aria-expanded", target.classList.contains("open"));
  });
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-links").forEach((menu) => menu.classList.remove("open"));
  });
});
