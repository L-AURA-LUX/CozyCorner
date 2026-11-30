
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener("touchstart", function(event) {

    touchStartX = event.changedTouches[0].screenX;

}, { passive: true });


document.addEventListener("touchend", function(event) {

    touchEndX = event.changedTouches[0].screenX;

    let swipeDistance = touchStartX - touchEndX;

    if (
        swipeDistance > 80 &&
        document.body.classList.contains("landing-page")
    ) {

        window.location.href = "MenuPage.html";

    }

}, { passive: true });


/* LUMINA URMARESTE CURSORUL */
const landingPage = document.querySelector(".landing-page");

if (landingPage) {
    landingPage.addEventListener("mousemove", function(event) {
        landingPage.style.setProperty("--cursor-x", event.clientX + "px");
        landingPage.style.setProperty("--cursor-y", event.clientY + "px");
    });

    landingPage.addEventListener("mouseleave", function() {
        landingPage.style.setProperty("--cursor-x", "-1000px");
        landingPage.style.setProperty("--cursor-y", "-1000px");
    });
}

