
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
