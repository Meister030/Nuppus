const menuButton = document.getElementById("menu-toggle");
const nav = document.getElementById("site-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", function () {
    nav.classList.toggle("open");
  });
}