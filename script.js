
const cursor = document.querySelector(".cursor");
const hoverItems = document.querySelectorAll("a,button,#menu");
const menu = document.querySelector("#menu");
const Dropdown = document.querySelector('#dropdown');
const DropdownLinks = document.querySelectorAll("#dropdown a");



let mouseX = 0;
let mouseY = 0;
let currentX = 0;
let currentY = 0;


menu.onclick = () => {
    Dropdown.classList.toggle("active");
};

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});
DropdownLinks.forEach(link => {
    Dropdown.addEventListener("click", () => {
        Dropdown.classList.remove("active");
    });
});

function animateCursor() {
    currentX += (mouseX - currentX) * 0.12;
    currentY += (mouseY - currentY) * 0.12;

    cursor.style.left = currentX + "px";
    cursor.style.top = currentY + "px";

    requestAnimationFrame(animateCursor);
}

animateCursor();


hoverItems.forEach(item => {
    item.addEventListener("mouseenter", () => {
        cursor.style.width = "50px";
        cursor.style.height = "50px";
        cursor.style.background = "rgba(60,60,60,.35)";
        cursor.style.border = "1px solid rgba(255,255,255,.18)";
        cursor.style.pointerEvents = "none";
    });

    item.addEventListener("mouseleave", () => {
        cursor.style.width = "28px";
        cursor.style.height = "28px";
        cursor.style.background = "rgba(30,30,30,.25)";
        cursor.style.border = "1px solid rgba(255,255,255,.08)";
    });
});

