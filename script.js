// WELCOME SCREEN
const welcomeScreen = document.getElementById("welcome-screen");
const enterBook = document.getElementById("enterBook");
const container = document.querySelector(".container");

// BOOK
const bookElement = document.getElementById("book");

const pageFlip = new St.PageFlip(bookElement, {
    width: 400,
    height: 520,
    size: "stretch",
    minWidth: 280,
    maxWidth: 800,
    minHeight: 360,
    maxHeight: 650,
    showCover: true,
    maxShadowOpacity: 0.4,
    flippingTime: 1000,
    useMouseEvents: true,
    mobileScrollSupport: false
});

pageFlip.loadFromHTML(document.querySelectorAll(".page"));

// BUTTONS
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const pageNumber = document.getElementById("pageNumber");

// MUSIC
const music = document.getElementById("backgroundMusic");
music.volume = 0.5;

// OPEN BOOK
enterBook.addEventListener("click", function () {
    welcomeScreen.style.display = "none";
    container.style.display = "block";

    pageFlip.update();

    music.play().catch(function (error) {
        console.log("Musik belum bisa diputar:", error);
    });
});

// PAGE NUMBER
function updateControls() {
    const current = pageFlip.getCurrentPageIndex();
    const total = pageFlip.getPageCount();

    if (current === 0) {
        pageNumber.textContent = "Cover";
    } else if (current === total - 1) {
        pageNumber.textContent = "Back Cover";
    } else {
        const first = current;
        const last = Math.min(current + 1, total - 2);

        pageNumber.textContent =
            `Halaman ${first}–${last} dari 6`;
    }

    prevBtn.disabled = current === 0;
    nextBtn.disabled = current >= total - 1;
}

// NAVIGATION
nextBtn.addEventListener("click", function () {
    pageFlip.flipNext();
});

prevBtn.addEventListener("click", function () {
    pageFlip.flipPrev();
});

pageFlip.on("flip", updateControls);

updateControls();