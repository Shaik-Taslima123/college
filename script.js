// Welcome Message
window.onload = function() {
    alert("Welcome to ABC College Website!");
};

// Update Footer Year
const footer = document.querySelector("footer p");

footer.innerHTML = `© ${new Date().getFullYear()} ABC College. All Rights Reserved.`;

// Smooth Scrolling
document.querySelectorAll("nav a").forEach(function(link) {
    link.addEventListener("click", function(event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});