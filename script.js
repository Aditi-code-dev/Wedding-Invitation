
// Set your wedding date here
const weddingDate = new Date("2027-01-25T00:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const difference = weddingDate - now;

    if (difference <= 0) {
        document.querySelector(".countdown").innerHTML =
            "<h3>The Wedding Celebration Has Begun! ♡</h3>";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);


// OPEN WEDDING INVITATION

const openButton = document.getElementById("openInvitation");

openButton.addEventListener("click", function () {

    document.body.classList.add("invitation-open");

});


// Scroll reveal animation

const revealElements = document.querySelectorAll(
    "section, .event-card, .closing-content"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    observer.observe(element);
});

const weddingMusic = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");

// Start music when invitation opens
document.getElementById("openInvitation").addEventListener("click", async function () {
    try {
        await weddingMusic.play();
        musicToggle.textContent = "♫ MUSIC OFF";
    } catch (error) {
        musicToggle.textContent = "♫ MUSIC ON";
    }
});

// Music ON/OFF button
musicToggle.addEventListener("click", function () {
    if (weddingMusic.paused) {
        weddingMusic.play();
        musicToggle.textContent = "♫ MUSIC OFF";
    } else {
        weddingMusic.pause();
        musicToggle.textContent = "♫ MUSIC ON";
    }
});