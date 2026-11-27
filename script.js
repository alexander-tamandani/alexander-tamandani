// Wedding date: 28 November 2026, 08:00 Malawi time (CAT, UTC+2)
const weddingDate = new Date("2026-11-28T08:00:00+02:00");
const pad = value => String(value).padStart(2, "0");

function updateCountdown() {
  const now = new Date();
  let diff = weddingDate - now;
  if (diff <= 0) {
    document.getElementById("countdown").innerHTML = '<p class="eyebrow">TODAY WE CELEBRATE LOVE</p>';
    return;
  }
  const days = Math.floor(diff / 86400000);
  diff %= 86400000;
  const hours = Math.floor(diff / 3600000);
  diff %= 3600000;
  const minutes = Math.floor(diff / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = pad(hours);
  document.getElementById("minutes").textContent = pad(minutes);
  document.getElementById("seconds").textContent = pad(seconds);
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Slideshow: automatically advances every 5 seconds; arrows and dots also work.
const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".dot")];
let currentSlide = 0;
let slideTimer;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
}
function restartSlideshow() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => showSlide(currentSlide + 1), 5000);
}
document.querySelector(".prev").addEventListener("click", () => { showSlide(currentSlide - 1); restartSlideshow(); });
document.querySelector(".next").addEventListener("click", () => { showSlide(currentSlide + 1); restartSlideshow(); });
dots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); restartSlideshow(); }));
restartSlideshow();

// Share button uses the phone/browser's native share sheet when available.
document.getElementById("shareButton").addEventListener("click", async () => {
  const shareData = {
    title: "Alexander & Tamandani's Wedding",
    text: "Join us to celebrate the wedding of Alexander Makanjira and Tamandani Simbeye on 28 November 2026.",
    url: window.location.href
  };
  try {
    if (navigator.share) await navigator.share(shareData);
    else {
      await navigator.clipboard.writeText(shareData.url);
      alert("Invitation link copied. You can now share it with friends and family.");
    }
  } catch (error) {
    if (error.name !== "AbortError") alert("Please copy the page link from your browser and share it.");
  }
});
