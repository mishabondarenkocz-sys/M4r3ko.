const btn = document.querySelector(".ano");

btn.addEventListener("click", () => {
  const maxX = window.innerWidth - btn.offsetWidth;
  const maxY = window.innerHeight - btn.offsetHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  btn.style.position = "absolute";
  btn.style.left = x + "px";
  btn.style.top = y + "px";
});

const noBtn = document.querySelector(".ne");
const popup = document.getElementById("popup");

noBtn.addEventListener("click", () => {
  popup.style.display = "flex";
});