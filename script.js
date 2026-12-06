const intro = document.getElementById("introScreen");
const main = document.getElementById("invitation");
const envelope = document.getElementById("envelope");
const envelopeSeal = document.getElementById("envelopeSeal");
const openBtn = document.getElementById("openBtn");

const musicToggle = document.getElementById("musicToggle");
const music = new Audio("audio2.mpeg");
music.loop = true;
music.preload = "auto";


const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

let opened = false;

// Wedding ceremony: 30 January 2027 at 3.00 PM Sri Lanka time (UTC+05:30).
const weddingDate = new Date("2027-01-30T15:00:00+05:30").getTime();

function playMusic() {
  music.play().then(() => {
    if (musicToggle) {
      musicToggle.classList.add("playing");
      musicToggle.textContent = "Ⅱ";
      musicToggle.setAttribute("aria-label", "Pause background music");
    }
  }).catch((error) => {
    console.warn("Wedding music could not be played:", error);
    if (musicToggle) {
      musicToggle.classList.remove("playing");
      musicToggle.textContent = "♪";
    musicToggle.setAttribute("aria-label", "Play background music");
      musicToggle.setAttribute("aria-label", "Play background music");
    }
  });
}

function pauseMusic() {
  music.pause();
  if (musicToggle) {
    musicToggle.classList.remove("playing");
    musicToggle.textContent = "♪";
    musicToggle.setAttribute("aria-label", "Play background music");
  }
}

function toggleMusic(event) {
  if (event) event.stopPropagation();
  if (music.paused) playMusic();
  else pauseMusic();
}

function openInvitation(event) {
  if (event) event.stopPropagation();
  if (opened) return;

  opened = true;
  if (envelope) envelope.classList.add("open");
  if (envelopeSeal) envelopeSeal.style.opacity = "0";
  playMusic();

  window.setTimeout(() => {
    if (intro) intro.style.display = "none";
    if (main) main.classList.remove("hidden");

    const revealItems = main ? main.querySelectorAll(".reveal") : [];
    revealItems.forEach((item, index) => {
      window.setTimeout(() => item.classList.add("visible"), index * 140);
    });
  }, 850);
}

function updateCountdown() {
  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const difference = weddingDate - Date.now();

  if (difference <= 0) {
    daysEl.textContent = "0";
    hoursEl.textContent = "0";
    minutesEl.textContent = "0";
    secondsEl.textContent = "0";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  daysEl.textContent = days;
  hoursEl.textContent = hours;
  minutesEl.textContent = minutes;
  secondsEl.textContent = seconds;
}

if (openBtn) openBtn.addEventListener("click", openInvitation);
if (envelope) envelope.addEventListener("click", openInvitation);
if (musicToggle) musicToggle.addEventListener("click", toggleMusic);

updateCountdown();
window.setInterval(updateCountdown, 1000);


function createFallingPetals() {
  const layer = document.getElementById("petalLayer");
  if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const petalCount = window.innerWidth < 600 ? 10 : 18;
  for (let i = 0; i < petalCount; i += 1) {
    const petal = document.createElement("span");
    petal.className = "falling-petal";
    petal.style.left = Math.random() * 100 + "%";
    petal.style.animationDuration = (12 + Math.random() * 12) + "s";
    petal.style.animationDelay = (-Math.random() * 22) + "s";
    petal.style.opacity = (0.25 + Math.random() * 0.45).toFixed(2);
    petal.style.transform = "scale(" + (0.65 + Math.random() * 0.7).toFixed(2) + ")";
    layer.appendChild(petal);
  }
}
createFallingPetals();


function createFallingHearts() {
  const layer = document.getElementById("petalLayer");
  if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const heartCount = window.innerWidth < 600 ? 5 : 9;
  for (let i = 0; i < heartCount; i += 1) {
    const heart = document.createElement("span");
    heart.className = "falling-heart";
    heart.textContent = "♥";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (10 + Math.random() * 9) + "px";
    heart.style.animationDuration = (15 + Math.random() * 13) + "s";
    heart.style.animationDelay = (-Math.random() * 25) + "s";
    layer.appendChild(heart);
  }
}
createFallingHearts();
