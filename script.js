
/* ==========================================
   NEW YEAR 2027 - ROMANTIC FLIP BOOK
   JavaScript
========================================== */

const introScreen = document.getElementById("introScreen");
const startBtn = document.getElementById("startBtn");

const bookContainer = document.getElementById("bookContainer");
const pages = document.querySelectorAll(".page");

const pageCounter = document.getElementById("pageCounter");
const progressBar = document.getElementById("progressBar");

let currentPage = 1;
let isTurning = false;

const totalPages = 6;


// ==========================================
// OPEN WEBSITE
// ==========================================

startBtn.addEventListener("click", () => {

    introScreen.classList.add("hide");

    setTimeout(() => {

        introScreen.style.display = "none";

        bookContainer.classList.add("show");

        showPage(1);

    }, 900);

});


// ==========================================
// PAGE TURNING SYSTEM
// ==========================================

function showPage(pageNumber) {

    pages.forEach((page, index) => {

        page.classList.remove(
            "active",
            "turning-in",
            "turning-out"
        );

        if (index + 1 === pageNumber) {

            page.classList.add("active");

        }

    });

    currentPage = pageNumber;

    updateNavigation();

}


function turnPage(direction) {

    if (isTurning) return;

    const nextPage = currentPage + direction;

    if (nextPage < 1 || nextPage > totalPages) return;

    isTurning = true;

    const oldPage = document.getElementById(
        "page" + currentPage
    );

    const newPage = document.getElementById(
        "page" + nextPage
    );

    oldPage.classList.remove("active");

    oldPage.classList.add("turning-out");

    newPage.classList.remove(
        "turning-out",
        "turning-in"
    );

    newPage.classList.add("turning-in");

    setTimeout(() => {

        oldPage.classList.remove("turning-out");

        newPage.classList.remove("turning-in");

        newPage.classList.add("active");

        currentPage = nextPage;

        isTurning = false;

        updateNavigation();

        if (currentPage === 6) {

            revealFinalPage();

        }

    }, 750);

}


// ==========================================
// NEXT AND PREVIOUS BUTTONS
// ==========================================

document.querySelectorAll(".next-btn").forEach(button => {

    button.addEventListener("click", () => {

        turnPage(1);

    });

});


document.querySelectorAll(".prev-btn").forEach(button => {

    button.addEventListener("click", () => {

        turnPage(-1);

    });

});


// ==========================================
// PAGE COUNTER AND PROGRESS BAR
// ==========================================

function updateNavigation() {

    pageCounter.textContent =
        String(currentPage).padStart(2, "0") +
        " / 06";

    progressBar.style.width =
        (currentPage / totalPages * 100) + "%";

}


// ==========================================
// PAGE SURPRISE BUTTONS
// ==========================================

document.querySelectorAll(".surprise-btn").forEach(button => {

    button.addEventListener("click", () => {

        const surpriseId = button.dataset.surprise;

        if (!surpriseId) return;

        const surprise = document.getElementById(surpriseId);

        if (!surprise) return;

        surprise.classList.toggle("show");

        if (surprise.classList.contains("show")) {

            button.textContent = "My Surprise Is Revealed ❤️";

            createHearts(8);

        } else {

            button.textContent = "Reveal Again 💌";

        }

    });

});


// ==========================================
// GIFT BOX OPENING
// ==========================================

const giftBtn = document.getElementById("giftBtn");

const giftBox = document.getElementById("giftBox");

const giftLetter = document.getElementById("giftLetter");

giftBtn.addEventListener("click", () => {

    giftBox.classList.add("open");

    giftBtn.textContent = "Your Gift Is Opened ❤️";

    giftBtn.disabled = true;

    setTimeout(() => {

        giftLetter.classList.add("show");

        createHearts(15);

    }, 800);

});


// ==========================================
// FINAL PAGE REVEAL
// ==========================================

const proposalBtn = document.getElementById("proposalBtn");

const proposalScene = document.getElementById("proposalScene");

const finalProposal = document.getElementById("finalProposal");

let proposalStarted = false;

proposalBtn.addEventListener("click", () => {

    if (proposalStarted) return;

    proposalStarted = true;

    proposalBtn.textContent = "A Special Moment... ❤️";

    proposalBtn.disabled = true;

    // Boy starts moving towards the girl

    proposalScene.classList.add("proposing");

    createHearts(15);

    // Reveal proposal after movement and kneeling

    setTimeout(() => {

        finalProposal.classList.add("show");

        proposalBtn.style.display = "none";

        finalProposal.scrollIntoView({

            behavior: "smooth",

            block: "center"

        });

        createHearts(25);

    }, 4000);

});


// ==========================================
// FINAL PAGE ENTRANCE
// ==========================================

function revealFinalPage() {

    const shayariLines = document.querySelectorAll(
        ".shayari-box p"
    );

    shayariLines.forEach((line, index) => {

        line.style.opacity = "0";

        line.style.transform = "translateY(12px)";

        line.style.transition = "0.7s ease";

        setTimeout(() => {

            line.style.opacity = "1";

            line.style.transform = "translateY(0)";

        }, 350 + index * 350);

    });

}


// ==========================================
// YES BUTTON
// ==========================================

const yesBtn = document.getElementById("yesBtn");

const thinkBtn = document.getElementById("thinkBtn");

const answerMessage = document.getElementById("answerMessage");

yesBtn.addEventListener("click", () => {

    answerMessage.textContent =
        "Thank you for this beautiful answer! May 2027 bring us many wonderful memories. ❤️🌹";

    createHearts(35);

});


// ==========================================
// LET ME THINK BUTTON
// ==========================================

thinkBtn.addEventListener("click", () => {

    answerMessage.textContent =
        "Of course! Please take all the time you need. Your feelings and comfort matter. 🌷";

});


// ==========================================
// FLOATING HEARTS
// ==========================================

function createHearts(amount) {

    const symbols = ["❤️", "💗", "💕", "🌹", "✨"];

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("span");

        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.position = "fixed";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.bottom = "-30px";

        heart.style.fontSize =
            (15 + Math.random() * 20) + "px";

        heart.style.zIndex = "200";

        heart.style.pointerEvents = "none";

        heart.style.animation =
            `heartFloat ${3 + Math.random() * 3}s linear forwards`;

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 6500);

    }

}


// ==========================================
// ADD HEART ANIMATION
// ==========================================

const heartStyle = document.createElement("style");

heartStyle.textContent = `

@keyframes heartFloat {

    0% {

        transform: translateY(0) rotate(0deg);

        opacity: 1;

    }

    100% {

        transform: translateY(-110vh) rotate(360deg);

        opacity: 0;

    }

}

`;

document.head.appendChild(heartStyle);


// ==========================================
// BACKGROUND STARS
// ==========================================

function createStars() {

    const starContainer = document.getElementById("stars");

    for (let i = 0; i < 35; i++) {

        const star = document.createElement("span");

        star.textContent = "✦";

        star.style.position = "absolute";

        star.style.left = Math.random() * 100 + "%";

        star.style.top = Math.random() * 100 + "%";

        star.style.color = "#f4c58b";

        star.style.fontSize =
            (5 + Math.random() * 10) + "px";

        star.style.opacity = Math.random();

        star.style.animation =
            `twinkle ${1 + Math.random() * 3}s infinite alternate`;

        starContainer.appendChild(star);

    }

}

createStars();


// ==========================================
// FALLING ROSE PETALS
// ==========================================

function createPetals() {

    const petalContainer = document.getElementById("petals");

    for (let i = 0; i < 12; i++) {

        const petal = document.createElement("span");

        petal.textContent = "🌸";

        petal.style.position = "fixed";

        petal.style.left = Math.random() * 100 + "%";

        petal.style.top = "-30px";

        petal.style.fontSize = "14px";

        petal.style.pointerEvents = "none";

        petal.style.opacity = "0.6";

        petal.style.animation =
            `petalFall ${8 + Math.random() * 8}s linear infinite`;

        petal.style.animationDelay =
            Math.random() * 10 + "s";

        petalContainer.appendChild(petal);

    }

}

const petalStyle = document.createElement("style");

petalStyle.textContent = `

@keyframes petalFall {

    0% {

        transform: translateY(-30px) rotate(0deg);

    }

    100% {

        transform: translateY(110vh) rotate(360deg);

    }

}

`;

document.head.appendChild(petalStyle);

createPetals();


// ==========================================
// KEYBOARD NAVIGATION
// ==========================================

document.addEventListener("keydown", event => {

    if (!bookContainer.classList.contains("show")) return;

    if (event.key === "ArrowRight") {

        turnPage(1);

    }

    if (event.key === "ArrowLeft") {

        turnPage(-1);

    }

});


// ==========================================
// INITIAL SETUP
// ==========================================

showPage(1);

console.log("New Year 2027 Romantic Flipbook Ready ❤️");
