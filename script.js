const background = document.getElementById("background");
const colorBtn = document.getElementById("colorBtn");
const brightness = document.getElementById("brightness");
const contrast = document.getElementById("contrast");
const colorCode = document.getElementById("colorCode");

function randomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function updateFilters() {
    background.style.filter =
        `brightness(${brightness.value}%) contrast(${contrast.value}%)`;
}

colorBtn.addEventListener("click", () => {
    const color = randomColor();
    background.style.backgroundColor = color;
    colorCode.textContent = color;
});

brightness.addEventListener("input", updateFilters);
contrast.addEventListener("input", updateFilters);