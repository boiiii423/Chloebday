const button = document.getElementById("openButton");

const openingScreen = document.getElementById("openingScreen");
const birthdayScreen = document.getElementById("birthdayScreen");

button.addEventListener("click", function() {

    openingScreen.classList.add("fade-out");

    setTimeout(function() {

        openingScreen.style.display = "none";

        birthdayScreen.style.display = "flex";
        birthdayScreen.classList.add("fade-in");

        const sections = document.querySelectorAll(".section");

        sections.forEach(function(section) {
            section.style.display = "flex";
});

        createSparkles();

    }, 1000);

});

function createSparkles() {

    const shapes = ["💎", "✨", "✦", "✧", "⋆"];

    for (let i = 0; i < 60; i++) {

        const sparkle = document.createElement("div");

        sparkle.classList.add("sparkle");

        sparkle.textContent =
            shapes[Math.floor(Math.random() * shapes.length)];

        sparkle.style.left =
            Math.random() * 100 + "vw";

        sparkle.style.top =
            Math.random() * -30 + "vh";

        sparkle.style.animationDelay =
            Math.random() * 1.5 + "s";

        sparkle.style.animationDuration =
            Math.random() * 2 + 2 + "s";

        sparkle.style.fontSize =
            Math.random() * 18 + 12 + "px";

        document.body.appendChild(sparkle);

        setTimeout(function() {
            sparkle.remove();
        }, 6000);
    }
}