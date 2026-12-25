
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("show");
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("email-btn").addEventListener("click", async function() {
    try {
        await navigator.clipboard.writeText("ubeshkhan1024@gmail.com");
        this.textContent = "Email Copied!";
    } catch {
        this.textContent = "Copy failed";
    }
});
