const girlName = "Princess"; // 👉 CHANGE THIS to her name or nickname

const message = [
    "Eid Mubarak 🌙",
    "",
    "I don’t say this often, but you’re not just a friend to me…",
    "You’re someone I genuinely enjoy talking to",
    "and trust in my own way 🙂",
    "",
    "And honestly, you might think you’re just normal…",
    "but to me, you’re a little more special than that 💖",
    "",
    "I just pray this Eid brings you all the happiness you deserve ✨",
    "",
    "And no matter what…",
    "I hope you always have someone by your side",
    "",
    "maybe someone like me 🙂"
];

let i = 0;
let j = 0;

function typeEffect() {
    if (i < message.length) {
        if (j < message[i].length) {
            document.getElementById("text").innerHTML += message[i].charAt(j);
            j++;
            setTimeout(typeEffect, 35);
        } else {
            document.getElementById("text").innerHTML += "<br>";
            i++;
            j = 0;
            setTimeout(typeEffect, 500);
        }
    }
}

function startExperience() {
    document.getElementById("music").play();

    // Show her name with delay (feels intentional)
    setTimeout(() => {
        document.getElementById("name").innerHTML = "Hey " + girlName + " 🙂";
    }, 500);

    setTimeout(typeEffect, 1200);

    createHearts();
}

function createHearts() {
    setInterval(() => {
        const heart = document.createElement("div");
        heart.innerHTML = "💖";
        heart.classList.add("heart");

        heart.style.left = Math.random() * 100 + "vw";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 500);
}