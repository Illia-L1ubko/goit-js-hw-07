function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const body = document.querySelector("body");
const buttonChangeColor = document.querySelector(".change-color");
const colorSpan = document.querySelector(".color");

buttonChangeColor.addEventListener("click", () => {
  const newColor = getRandomHexColor();

  body.style.backgroundColor = newColor;
  colorSpan.textContent = newColor;
});