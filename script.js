function unlock() {
    const password = document.getElementById("password").value;

    if (password === "forever") {
        document.querySelector(".welcome").style.display = "none";

        document.getElementById("surprise").style.display = "block";

        const song = document.getElementById("birthdaySong");

        song.volume = 0.5;
        song.play().catch(() => {
            alert("Tap anywhere to start our birthday music ❤️");
        });

    } else {
        document.getElementById("message").innerHTML =
            "Oops! That's not our secret password ❤️";
    }
}
function blowCandles() {

    const section = document.getElementById("cakeSection");
    const button = document.getElementById("blowButton");

    section.classList.add("blown");

    document.getElementById("cakeMessage").innerHTML =
        "WISH GRANTED! ❤️✨";

    document.getElementById("wishMessage").style.display =
        "block";

    button.innerHTML = "Birthday Wish Made! ❤️";
    button.disabled = true;

    const confettiBox = document.getElementById("confettiBox");

    for (let i = 0; i < 50; i++) {

        const piece = document.createElement("span");

        piece.className = "confetti-piece";
        piece.style.left = Math.random() * 100 + "%";
        piece.style.background =
            ["#e8c477", "#a52e43", "#ffffff"][i % 3];

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        confettiBox.appendChild(piece);

        setTimeout(() => piece.remove(), 4000);
    }
    startFireworks();
}
const memories = [
    {
        words: "If I had to choose my favourite person in this entire world, my heart would find you every single time. ❤️",
        photo: "ph1.jpg.png"
    },
    {
        words: "There's something about you that makes even the simplest moments feel unforgettable. 🥹",
        photo: "ph2.jpg.png"
    },
    {
        words: "One day, I'll watch you achieve everything you've dreamed of — and I'll be the loudest person cheering for you. ⚽🏆",
        photo: "ph3.jpg.png"
    },
    {
        words: "The world may see a footballer chasing his dreams, but I see the boy whose happiness means everything to me. ❤️",
        photo: "ph4.jpg.png"
    },
    {
        words: "Among all the beautiful things life could give me, finding you will always be one of my favourites. My today, my tomorrow, my forever. ♾️",
        photo: "ph.5jpg.png"
    }
];
let memoryIndex = -1;
let finalMessageShown = false;

function revealMemory() {

    const words = document.getElementById("memoryWords");
    const photo = document.getElementById("memoryPhoto");
    const button = document.getElementById("memoryButton");

    if (memoryIndex === 4 && !finalMessageShown) {

    finalMessageShown = true;

    openLoveLetter();

    return;
    }

    memoryIndex++;

    const memory = memories[memoryIndex];

    words.style.animation = "none";
    void words.offsetWidth;
    words.style.animation = "wordsPop 1s ease";

    words.innerHTML = memory.words;
    words.classList.remove("show-words");

    void words.offsetWidth;

    words.classList.add("show-words");
    photo.classList.remove("show-photo");
    photo.style.display = "none";

    button.disabled = true;

    setTimeout(() => {
    photo.src = "images/" + memory.photo;

photo.onload = () => {
    photo.style.display = "block";

    requestAnimationFrame(() => {
        photo.classList.add("show-photo");
    });
};

photo.onerror = () => {
    console.log("Image not found:", photo.src);
};

        button.disabled = false;

        button.innerHTML =
            memoryIndex === 4
            ? "One Last Message ❤️"
            : "Continue Our Story →";

    }, 1300);
}
const myLoveLetter = `Happy Birthday, my love! ❤️

I don't know how to put all my feelings into words, but ur very special to me.

I wish you endless happiness, success and strength. May every dream you chase become a beautiful reality.

Keep working hard. Keep believing in yourself. I know you are capable of achieving incredible things.

May success follow you in every step. May you shine brighter every day. And whenever you look back, remember that someone is always cheering for you.

I am so proud of you, my champion. ⚽

Happy Birthday once again, darling.

Forever yours. ♾️❤️`;

function openLoveLetter() {

    const overlay = document.getElementById("loveLetter");
    const text = document.getElementById("typedLetter");

    overlay.style.display = "flex";

    text.textContent = "";

    let i = 0;

    const typing = setInterval(() => {

        text.textContent += myLoveLetter.charAt(i);

        i++;

        if (i >= myLoveLetter.length) {
            clearInterval(typing);
        }

    }, 45);
}

function closeLoveLetter() {

    document.getElementById("loveLetter").style.display = "none";

}
