/* ================= SMOOTH SCROLL ================= */
document.querySelectorAll('nav a').forEach(anchor => {

    anchor.addEventListener('click', function (e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


/* ================= ACTIVE NAVIGATION ================= */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });

});

/* ================= GENERATE RANDOM RIBBONS ================= */
const ribbons = document.querySelectorAll('.ribbon');

ribbons.forEach(ribbon => {
    // random horizontal position
    ribbon.style.left = Math.random() * window.innerWidth + 'px';
    // random start delay
    ribbon.style.animationDuration = (5 + Math.random() * 5) + 's';
    ribbon.style.fontSize = (20 + Math.random() * 30) + 'px';
});

// Number of ribbons
const ribbonCount = 30;
const container = document.getElementById('ribbons-container');

for (let i = 0; i < ribbonCount; i++) {
    const ribbon = document.createElement('div');
    ribbon.classList.add('ribbon');
    ribbon.textContent = '🎀';

    // Random start position
    ribbon.style.left = Math.random() * window.innerWidth + 'px';
    ribbon.style.top = window.innerHeight + 'px';

    // Random size
    ribbon.style.fontSize = (20 + Math.random() * 30) + 'px';

    container.appendChild(ribbon);

    animateRibbon(ribbon);
}

// Animate each ribbon
function animateRibbon(el) {
    let x = parseFloat(el.style.left);
    let y = parseFloat(el.style.top);

    const dx = (Math.random() - 0.5) * 2; // sway left/right
    const dy = 1 + Math.random() * 2;      // speed

    function move() {
        y -= dy;
        x += dx;
        el.style.top = y + 'px';
        el.style.left = x + 'px';

        // Reset when it goes above the screen
        if (y < -50) {
            y = window.innerHeight + 50;
            x = Math.random() * window.innerWidth;
            el.style.fontSize = (20 + Math.random() * 30) + 'px';
        }

        requestAnimationFrame(move);
    }
    move();
}
