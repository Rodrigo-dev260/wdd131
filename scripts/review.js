// Retrieve current count from localStorage, increment by 1, and save back
let reviewCount = Number(window.localStorage.getItem("reviewCount-ls")) || 0;
reviewCount++;
window.localStorage.setItem("reviewCount-ls", reviewCount);

const countDisplay = document.querySelector("#reviewCount");
if (countDisplay) {
  countDisplay.textContent = reviewCount;
}

// Footer dynamic year and last modified date
const yearSpan = document.querySelector("#currentyear");
const lastModParagraph = document.querySelector("#lastModified");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

if (lastModParagraph) {
  lastModParagraph.textContent = `Last Modification: ${document.lastModified}`;
}