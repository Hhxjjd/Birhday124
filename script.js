const intro = document.getElementById("intro");
const scene = document.getElementById("scene");
const music = document.getElementById("bgMusic");

const images = [
  "assets/image1.jpg",
  "assets/image2.jpg",
  "assets/image 3.jpg"
];

const loveTexts = [
  "My Love 💖","My Meba ❤️","My Panda 🐼",
  "Mi Rey 👑","Forever 💞","My Heart 💓",
  "Askim 💕","My Future Husband🌹","Te Amo 💖"
];

let cards = [];
let stars = [];
let hearts = [];
let zoom = 0;

// 🎬 START
intro.addEventListener("click", () => {
  intro.style.opacity = 0;

  setTimeout(() => {
    intro.classList.add("hidden");
    scene.classList.remove("hidden");
    init();
    animate();

    if (music) music.play().catch(()=>{});
    startHearts();
  }, 600);
});

// ⭐ STARS (reduced for mobile)
function createStars() {
  for (let i = 0; i < 60; i++) {
    let s = document.createElement("div");
    s.className = "star";
    s.style.left = Math.random() * window.innerWidth + "px";
    s.style.top = Math.random() * window.innerHeight + "px";

    scene.appendChild(s);

    stars.push({
      el: s,
      speed: 0.1 + Math.random() * 0.3
    });
  }
}

// 💖 HEARTS (lighter)
function createHeart() {
  let h = document.createElement("div");
  h.className = "heart";

  let x = Math.random() * window.innerWidth;

  h.style.left = x + "px";
  h.style.top = window.innerHeight + "px";

  scene.appendChild(h);

  hearts.push({
    el: h,
    y: window.innerHeight,
    speed: 1 + Math.random()
  });
}

function startHearts() {
  setInterval(createHeart, 500);
}

// 🧠 CARDS (reduced count)
function init() {
  createStars();

  const count = window.innerWidth < 600 ? 6 : 10;

  for (let i = 0; i < count; i++) {

    let el = document.createElement("div");
    el.className = "card";

    let img = document.createElement("img");
    img.src = images[i % images.length];

    el.appendChild(img);
    scene.appendChild(el);

    let textEl = document.createElement("div");
    textEl.className = "love-text";
    textEl.innerText = loveTexts[i % loveTexts.length];

    scene.appendChild(textEl);

    setInterval(() => {
      textEl.innerText = loveTexts[Math.floor(Math.random()*loveTexts.length)];
    }, 4000);

    cards.push({
      el,
      textEl,
      angle: Math.random() * Math.PI * 2,
      radius: 120 + Math.random() * 150,
      speed: 0.001 + Math.random() * 0.0015
    });
  }
}

// 📱 TOUCH PARALLAX (smooth)
let target = {x:0, y:0};

window.addEventListener("touchmove", e => {
  let t = e.touches[0];
  target.x = (t.clientX - window.innerWidth/2) * 0.01;
  target.y = (t.clientY - window.innerHeight/2) * 0.01;
});

// 🎞️ ANIMATION
function animate() {
  requestAnimationFrame(animate);

  zoom += 0.0015;

  const cx = window.innerWidth/2 + target.x;
  const cy = window.innerHeight/2 + target.y;

  // stars
  stars.forEach(s=>{
    let y = parseFloat(s.el.style.top);
    y += s.speed;
    if (y > window.innerHeight) y = 0;
    s.el.style.top = y+"px";
  });

  // hearts
  hearts.forEach((h,i)=>{
    h.y -= h.speed;
    h.el.style.top = h.y+"px";

    if (h.y < -10){
      h.el.remove();
      hearts.splice(i,1);
    }
  });

  // cards
  cards.forEach(c=>{
    c.angle += c.speed;

    let x = cx + Math.cos(c.angle)*c.radius;
    let y = cy + Math.sin(c.angle)*c.radius*0.5;

    c.el.style.transform = `
      translate(-50%,-50%)
      translate(${x}px,${y}px)
    `;

    c.textEl.style.left = x+"px";
    c.textEl.style.top = (y + 80)+"px";
  });
}