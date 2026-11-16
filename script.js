// Hover works with a mouse; tap toggles a preview on touch screens.
const buttons = document.querySelectorAll(".btn");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const active = button.classList.contains("is-active");
    buttons.forEach((item) => item.classList.remove("is-active"));
    if (!active) button.classList.add("is-active");
  });
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".btn")) {
    buttons.forEach((button) => button.classList.remove("is-active"));
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") buttons.forEach((button) => button.classList.remove("is-active"));
});
