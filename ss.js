// ====== GET ELEMENTS ======
const fileInput = document.getElementById("db");
const img = document.getElementById("preview");

const ranges = document.querySelectorAll(".edit input[type='range']");
const clearBtn = document.querySelector(".clear-btn");

const downloadBtn = document.querySelector(".button:nth-child(2)");

// ====== 1️⃣ SHOW IMAGE WHEN INSERT ======
fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
});

// ====== 2️⃣ APPLY FILTERS ======
function applyFilters() {
  const [
    brightness,
    contrast,
    saturation,
    blur,
    grayscale,
    sepia,
    hue,
    opacity
  ] = ranges;

  img.style.filter = `
    brightness(${brightness.value}%)
    contrast(${contrast.value}%)
    saturate(${saturation.value}%)
    blur(${blur.value}px)
    grayscale(${grayscale.value}%)
    sepia(${sepia.value}%)
    hue-rotate(${hue.value}deg)
    opacity(${opacity.value}%)
  `;
}

// live update when slider moves
ranges.forEach(range => {
  range.addEventListener("input", applyFilters);
});

// ====== 3️⃣ CLEAR / RESET ======
clearBtn.addEventListener("click", () => {
  const defaults = [100, 100, 100, 0, 0, 0, 0, 100];

  ranges.forEach((range, i) => {
    range.value = defaults[i];
  });

  img.style.filter = "none";
});


// ====== 4️⃣ DOWNLOAD IMAGE ======
downloadBtn.addEventListener("click", () => {
  if (!img.src) return;

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;

  ctx.filter = img.style.filter;
  ctx.drawImage(img, 0, 0);

  const link = document.createElement("a");
  link.download = "edited-image.png";
  link.href = canvas.toDataURL();
  link.click();
});
