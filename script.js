// ====== EDIT YOUR MODELS HERE ======
// ====== EDIT YOUR MODELS HERE ======
const models = [
  { name: "B80 Wagon Special Edition", url: "https://baic.ph/b80-wagon/", img: "images/baic-b80-Wagon-model-slider-768x342.webp", info: "Luxury Off-roader", price: "SRP ₱5,398,000" },
  { name: "B40 Ragnar", url: "https://baic.ph/b40-ragnar/", img: "images/baic-b40-Ragnar-model-slider-768x333.webp", info: "Diesel Off-roader", price: "SRP ₱2,368,000" },
  { name: "B60 Beaumont Hybrid", url: "https://baic.ph/b60-beaumont/", img: "images/baic-b60-Beaumont-model-slider-768x333.webp", info: "Diesel Hybrid Off-roader", price: "SRP ₱2,998,000" },
  { name: "B60e Beaumont rEV", url: "https://baic.ph/b60-beaumont-rev/", img: "images/baic-b60-rEV-model-slider-768x333.webp", info: "Plug-in Hybrid Off-roader", price: "SRP ₱3,498,000" },
  { name: "B40 Pro TrailMaster", url: "https://baic.ph/b40-pro-trailmaster/", img: "images/baic-b40-ProTrailmaster-model-slider-768x347.webp", info: "Diesel Off-roader", price: "SRP ₱2,498,000" },
  { name: "B40e Trailmaster rEV", url: "https://baic.ph/b40e-trailmaster-rev/", img: "images/baic-b40e-trailmaster-rEV-slider-768x343.webp", info: "Hybrid Off-roader", price: "SRP ₱2,888,000" },
  { name: "B30e Hybrid Dune", url: "https://baic.ph/b30-dune/", img: "images/baic-b30-Dune-model-slider-768x333.webp", info: "Hybrid Off-roader", price: "4x2: ₱1,599,000<br>4x4: ₱1,888,000" }
];

// Your email, used for the "ask about this model" links
const myEmail = "youremail@example.com";

const list = document.getElementById("modelList");
models.forEach(m => {
  const a = document.createElement("a");
  a.className = "model";
  a.href = m.url;
  a.target = "_blank";
  a.rel = "noopener";
  a.innerHTML = `<img src="${m.img}" alt="${m.name}" loading="lazy"><h3>${m.name}</h3><p>${m.info}</p><span>${m.price}</span>`;
  list.appendChild(a);
});

// Copy phone number button
const copyBtn = document.getElementById("copyBtn");
const copyText = document.getElementById("copyText");
copyBtn.addEventListener("click", async () => {
  const number = copyText.textContent;
  try {
    await navigator.clipboard.writeText(number);
    copyText.textContent = "Copied!";
  } catch (e) {
    copyText.textContent = "Press and hold to copy";
  }
  setTimeout(() => (copyText.textContent = number), 1800);
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
