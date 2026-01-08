// Scroll animations
AOS.init({
  duration:1200,
  once:true
});

// Particle background with mouse interaction
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
const particleCount = 70;

// Mouse position
let mouse = { x: null, y: null };

window.addEventListener("mousemove", (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
});

for (let i = 0; i < particleCount; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 1,
    dx: (Math.random() - 0.5),
    dy: (Math.random() - 0.5)
  });
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(56,189,248,0.7)";

  particles.forEach(p => {
    // Move particles
    p.x += p.dx;
    p.y += p.dy;

    // Bounce edges
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

    // Mouse interaction
    if(mouse.x && mouse.y){
      let dx = p.x - mouse.x;
      let dy = p.y - mouse.y;
      let dist = Math.sqrt(dx*dx + dy*dy);
      if(dist < 80){
        p.x += dx/20;
        p.y += dy/20;
      }
    }

    // Draw particle
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(animate);
}

animate();


animate();
// Resume Modal
function openResume(){
  document.getElementById("resumeModal").style.display="flex";
}

function closeResume(){
  document.getElementById("resumeModal").style.display="none";
}

// Auto-hide resume buttons on scroll
let lastScroll = 0;
const resumeBox = document.querySelector(".resume-actions");

window.addEventListener("scroll", ()=>{
  let current = window.scrollY;
  if(current > lastScroll){
    resumeBox.style.opacity="0";
    resumeBox.style.pointerEvents="none";
  }else{
    resumeBox.style.opacity="1";
    resumeBox.style.pointerEvents="auto";
  }
  lastScroll = current;
});
// Mini Header on Scroll
const miniHeader = document.getElementById("miniHeader");

window.addEventListener("scroll", ()=>{
  if(window.scrollY > 200){
    miniHeader.classList.add("show");
  }else{
    miniHeader.classList.remove("show");
  }
});
// Canvas Resize Optimization
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
// Custom Cursor
const cursor = document.createElement("div");
cursor.classList.add("cursor-glow");
document.body.appendChild(cursor);

window.addEventListener("mousemove", e => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

// Cursor expand on hover for buttons
document.querySelectorAll("a, button").forEach(el => {
  el.addEventListener("mouseenter", () => {
    cursor.style.width = "35px";
    cursor.style.height = "35px";
    cursor.style.background = "rgba(56,189,248,0.4)";
  });
  el.addEventListener("mouseleave", () => {
    cursor.style.width = "18px";
    cursor.style.height = "18px";
    cursor.style.background = "rgba(56,189,248,0.8)";
  });
});
// Magnetic Button Effect
document.querySelectorAll(".links a, .project-links a, .resume-btn").forEach(btn => {
  btn.addEventListener("mousemove", e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width/2;
    const y = e.clientY - rect.top - rect.height/2;
    btn.style.transform = `translate(${x*0.2}px, ${y*0.2}px)`;
  });
  btn.addEventListener("mouseleave", () => {
    btn.style.transform = `translate(0,0)`;
  });
});

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  fetch("backend/save_contact.php", {
    method: "POST",
    body: new FormData(this)
  })
  .then(res => res.text())
  .then(data => {
    alert("Message sent successfully!");
    this.reset();
  });
});
