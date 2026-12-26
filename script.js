const button = document.getElementById("openGift");

button.addEventListener("click", function () {

    document.getElementById("gift").textContent = "🎉🎁🎊";

    document.getElementById("message").textContent =
        "Merry Christmas, My Dear Friends! ❤️";

    document.getElementById("extra").textContent =
        "May your life be filled with happiness, love, success and beautiful memories. Thank you for being part of my life. Stay blessed and keep smiling! ❤️🎄";

    button.textContent = "Enjoy Your Surprise ❤️";
    button.disabled = true;
});

const snow = document.getElementById("snow");

for (let i = 0; i < 45; i++) {
    const flake = document.createElement("div");

    flake.className = "flake";
    flake.textContent = "❄";

    flake.style.left = Math.random() * 100 + "%";
    flake.style.animationDuration =
        (3 + Math.random() * 6) + "s";
    flake.style.animationDelay =
        Math.random() * 5 + "s";
    flake.style.fontSize =
        (10 + Math.random() * 15) + "px";

    snow.appendChild(flake);
}
const friends = [
    "Priya ❤️",
    "Deepika ❤️",
    "Devraj ❤️",
    "Ravikiran ❤️"
];

document.getElementById("friends").textContent =
    friends.join(", ");