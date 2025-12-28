const PERIOD = 30; // seconds
const ring = document.getElementById("ring");
const label = document.getElementById("label");

// SVG circle geometry (matches r in the HTML)
const r = Number(ring.getAttribute("r"));
const C = 2 * Math.PI * r;

ring.style.strokeDasharray = `${C} ${C}`;
ring.style.strokeDashoffset = "0";

let lastShown = null;

export function tick() {
    const nowSec = Date.now() / 1000; // unix time in seconds (fractional)
    const elapsed = nowSec % PERIOD; // how far into the current 30s window
    const remaining = (PERIOD - elapsed) % PERIOD; // 0 exactly on boundary

    // Progress: full at start, empty at boundary
    const progress = remaining / PERIOD; // 1 -> 0 over the cycle
    ring.style.strokeDashoffset = String(C * (1 - progress));

    // Display integer seconds remaining (shows 0 exactly on boundary)
    const shown = remaining === 0 ? 0 : Math.ceil(remaining);

    if (shown !== lastShown) {
        label.textContent = String(shown);
        
        lastShown = shown;
    }

    requestAnimationFrame(tick);
}
