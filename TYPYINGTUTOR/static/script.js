const canvas = document.getElementById("bg");

if (canvas) {

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
const mouse = { x: null, y: null };

// create particles
for (let i = 0; i < 120; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 1,
        vy: (Math.random() - 0.5) * 1
    });
}

// mouse movement
window.addEventListener("mousemove", e => {
    mouse.x = e.x;
    mouse.y = e.y;
});

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // move particles
    particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // draw dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "#38bdf8";
        ctx.fill();
    });

    // connect lines
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            let dx = particles[i].x - particles[j].x;
            let dy = particles[i].y - particles[j].y;
            let dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 120) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = "rgba(56,189,248,0.15)";
                ctx.stroke();
            }
        }
    }

    // mouse interaction glow
    particles.forEach(p => {
        let dx = p.x - mouse.x;
        let dy = p.y - mouse.y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 150) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = "#0ea5e9";
            ctx.fill();
        }
    });

    requestAnimationFrame(animate);
}

animate();

// resize fix
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

}
const textContainer = document.getElementById("text");
const input = document.getElementById("input");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");

let startTime = null;

// render letters
textContainer.innerHTML = TEXT.split("").map(char =>
    `<span class="char">${char}</span>`
).join("");

const chars = document.querySelectorAll(".char");

// typing
input.addEventListener("input", () => {

    if (!startTime) startTime = new Date();

    let typed = input.value;
    let correct = 0;

    chars.forEach((char, i) => {
        let letter = typed[i];

        if (letter == null) {
            char.classList.remove("correct", "wrong", "current");
        } else if (letter === char.innerText) {
            char.classList.add("correct");
            char.classList.remove("wrong");
            correct++;
        } else {
            char.classList.add("wrong");
            char.classList.remove("correct");
        }
    });

    // cursor
    chars.forEach(c => c.classList.remove("current"));
    if (chars[typed.length]) {
        chars[typed.length].classList.add("current");
    }

    // accuracy
    let accuracy = typed.length ? Math.floor((correct / typed.length) * 100) : 100;
    accuracyEl.textContent = accuracy + "%";

    // wpm
    let time = (new Date() - startTime) / 1000 / 60;
    let wpm = Math.floor((typed.length / 5) / time || 0);
    wpmEl.textContent = wpm + " wpm";

    // 🔥 AUTO FINISH
    if (typed.length === TEXT.length) {
        finishTest();
    }
});

function finishTest() {

    let typed = input.value;
    let correct = 0;

    chars.forEach((char, i) => {
        if (typed[i] === char.innerText) correct++;
    });

    let accuracy = Math.floor((correct / typed.length) * 100);

    let time = (new Date() - startTime) / 1000 / 60;
    let wpm = Math.floor((typed.length / 5) / time || 0);

    window.location.href = `/result?wpm=${wpm}&accuracy=${accuracy}`;
}