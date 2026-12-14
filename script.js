// ==================================
// PAGE MUSIC
// ==================================

const pageSong = document.body.dataset.song;

if (pageSong) {

    const pageAudio = new Audio(pageSong);
    pageAudio.loop = true;

    pageAudio.play().catch(() => {
        console.log("Waiting for user interaction to play music.");
    });

    document.addEventListener("click", function startMusic() {
        pageAudio.play().catch(() => {});
    }, { once: true });

}


// ==================================
// PAGE 2: RUNAWAY NO BUTTON
// ==================================

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

let attempts = 0;

if (noBtn && yesBtn) {

    function escapeButton() {

        attempts++;

        const padding = 30;

        const maxX = window.innerWidth - noBtn.offsetWidth - padding;
        const maxY = window.innerHeight - noBtn.offsetHeight - padding;

        const x = padding + Math.random() * Math.max(0, maxX - padding);
        const y = padding + Math.random() * Math.max(0, maxY - padding);

        noBtn.style.position = "fixed";
        noBtn.style.left = x + "px";
        noBtn.style.top = y + "px";

        yesBtn.style.transform = `scale(${1 + attempts * 0.08})`;

        if (attempts >= 6) {
            noBtn.style.display = "none";
        }
    }

    noBtn.addEventListener("mouseenter", escapeButton);

    noBtn.addEventListener("touchstart", function(event) {
        event.preventDefault();
        escapeButton();
    });

}


// ==================================
// MEMORIES: PHOTO VIEWER AND MUSIC
// ==================================

const memoryCards = document.querySelectorAll(".memory-card");
const viewer = document.getElementById("photoViewer");
const expandedPhoto = document.getElementById("expandedPhoto");
const photoCaption = document.getElementById("photoCaption");
const closeViewer = document.getElementById("closeViewer");
const playMusic = document.getElementById("playMusic");
const memoryAudio = document.getElementById("memoryAudio");

if (viewer && memoryCards.length && memoryAudio) {

    let currentSong = "";

    function openMemory(card) {

        const image = card.querySelector("img");
        const caption = card.querySelector("p");
        const song = card.dataset.song;

        expandedPhoto.src = image.src;
        photoCaption.innerHTML = caption.innerHTML;

        viewer.classList.add("active");

        if (song !== currentSong) {

            memoryAudio.pause();
            memoryAudio.currentTime = 0;

            currentSong = song;
            memoryAudio.src = song;

        }

        memoryAudio.play().then(() => {
            playMusic.textContent = "⏸ Pause music";
        }).catch(() => {
            playMusic.textContent = "▶ Play music";
        });

    }

    memoryCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                openMemory(card);
            }

        });

        card.addEventListener("click", () => {
            openMemory(card);
        });

    });

    playMusic.addEventListener("click", () => {

        if (memoryAudio.paused) {

            memoryAudio.play().then(() => {
                playMusic.textContent = "⏸ Pause music";
            }).catch(() => {
                playMusic.textContent = "▶ Play music";
            });

        } else {

            memoryAudio.pause();
            playMusic.textContent = "▶ Play music";

        }

    });

    closeViewer.addEventListener("click", () => {

        viewer.classList.remove("active");

        memoryAudio.pause();
        memoryAudio.currentTime = 0;

        currentSong = "";

    });

}


// ==================================
// PAGE 5: ACTIVITY SELECTION
// ==================================

const activityCards = document.querySelectorAll(".activity-card");
const choiceMessage = document.getElementById("choiceMessage");
const continueBtn = document.getElementById("continueBtn");

if (activityCards.length > 0 && choiceMessage && continueBtn) {

    // Hide continue button until an activity is selected
    continueBtn.style.display = "none";

    activityCards.forEach(card => {

        card.addEventListener("click", function() {

            // Remove previous selection
            activityCards.forEach(item => {
                item.classList.remove("selected");
            });

            // Highlight selected activity
            this.classList.add("selected");

            // Get selected activity
            const activity = this.dataset.activity;

            // Save selection
            localStorage.setItem("chosenActivity", activity);

            // Display confirmation
            choiceMessage.textContent =
                `🥹 Well, ${activity} it is! I'll make it happen. ❤️`;

            // Show continue button
            continueBtn.style.display = "inline-block";

        });

    });
    
}

// ==================================
// PAGE 6: FINAL SURPRISE
// ==================================

const finalActivity = document.getElementById("finalActivity");

if (finalActivity) {

    const chosenActivity = localStorage.getItem("chosenActivity");

    if (chosenActivity) {

        finalActivity.textContent =
            `${chosenActivity} it is! I can't wait. ❤️`;

    } else {

        finalActivity.textContent =
            "You still owe me a choice! 😂❤️";

    }

}
// ==================================
// PAGE 7 - DELETE MY NUMBER
// ==================================

const deleteBtn = document.getElementById("deleteBtn");
const keepBtn = document.getElementById("keepBtn");

const lastPageContent = document.getElementById("lastPageContent");
const lastReveal = document.getElementById("lastReveal");

const finalSong = document.getElementById("finalSong");


// KEEP ME BUTTON ESCAPES

if (keepBtn) {

    function escapeButton() {

        const maxX = Math.max(10, window.innerWidth - keepBtn.offsetWidth - 15);
        const maxY = Math.max(10, window.innerHeight - keepBtn.offsetHeight - 15);

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        keepBtn.style.position = "fixed";
        keepBtn.style.left = randomX + "px";
        keepBtn.style.top = randomY + "px";
        keepBtn.style.zIndex = "999";
    }

    keepBtn.addEventListener("mouseenter", escapeButton);

    keepBtn.addEventListener("touchstart", function(event) {
        event.preventDefault();
        escapeButton();
    });

    keepBtn.addEventListener("click", function(event) {
        event.preventDefault();
        escapeButton();
    });

}


// DELETE MY NUMBER

if (deleteBtn) {

    deleteBtn.addEventListener("click", function() {

        // Hide the buttons
        lastPageContent.style.display = "none";

        // Reveal the message screen
        lastReveal.classList.add("show-reveal");

        // Start the song
        finalSong.play().catch(error => {
            console.log("Music playback error:", error);
        });

        // Reveal each message section gradually
        const sections = document.querySelectorAll(".fade-section");

        sections.forEach((section, index) => {

            setTimeout(() => {
                section.classList.add("visible");
            }, 1800 + (index * 2500));

        });

    });

}