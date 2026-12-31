const canvas = document.querySelector(".art canvas");
const context = canvas.getContext("2d");
const screenPreview = document.querySelector(".screen");
const slideButtons = document.querySelectorAll("[data-slide]");
const frameCount = 8;

function drawWaveform() {
  const width = canvas.clientWidth * 2;
  const height = canvas.clientHeight * 2;
  canvas.width = width;
  canvas.height = height;
  context.translate(width / 2, height / 2);

  for (const side of [-1, 1]) {
    const color = side < 0 ? "60,229,199" : "152,93,255";
    const center = side * width * 0.135;
    const glow = context.createRadialGradient(center, 0, 0, center, 0, height * 0.49);
    glow.addColorStop(0, `rgba(${color},0.29)`);
    glow.addColorStop(1, `rgba(${color},0)`);
    context.fillStyle = glow;
    context.fillRect(-width / 2, -height / 2, width, height);

    for (let index = 0; index < 60; index++) {
      const x = side * index * width / 120;
      const intensity = (1 - Math.abs(index - 20) / 40) ** 2;
      const wave = 0.25 + 0.75 * Math.sin(index * 0.27 + side) ** 4;
      const variation = 0.6 + 0.4 * Math.sin(index * 12.7 + index ** 2);
      const halfHeight = height * (0.008 + 0.23 * intensity * wave * variation);

      context.fillStyle = `rgba(${color},${intensity * 0.9})`;
      context.beginPath();
      context.roundRect(x - 3, -halfHeight, 6, 2 * halfHeight, 3);
      context.fill();
    }
  }
}

function showSlide(button) {
  const slide = button.dataset.slide;
  const position = Number(slide) * 100 / (frameCount - 1);
  screenPreview.dataset.view = slide;
  screenPreview.style.backgroundPosition = `${position}% center`;
  screenPreview.setAttribute("aria-label", button.getAttribute("aria-label"));

  for (const control of slideButtons) {
    control.setAttribute("aria-pressed", control.dataset.slide === slide);
  }
}

for (const button of slideButtons) {
  button.addEventListener("click", () => {
    showSlide(button);
    if (button.classList.contains("card")) {
      document.querySelector(".art").scrollIntoView({ block: "center" });
    }
  });
}

showSlide(slideButtons[0]);
new ResizeObserver(drawWaveform).observe(canvas);
