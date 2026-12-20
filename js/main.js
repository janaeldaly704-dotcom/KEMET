const startButton = document.getElementById("startButton");

const welcomeScreen = document.getElementById("welcomeScreen");

const languageScreen = document.getElementById("languageScreen");

const soundButton = document.getElementById("soundButton");

const backgroundMusic = document.getElementById("backgroundMusic");

// Start the journey

startButton.addEventListener("click", function () {

    welcomeScreen.style.display = "none";

    languageScreen.style.display = "flex";

});

// Background music

soundButton.addEventListener("click", async function () {

    try {
        if (backgroundMusic.paused) {

            await backgroundMusic.play();

            soundButton.textContent = "♫ إيقاف الموسيقى";

        } else {

            backgroundMusic.pause();

            soundButton.textContent = "♫ تشغيل الموسيقى";

        }
    } catch (error) {
        soundButton.textContent = "أضيفي ملف الموسيقى أولاً";
    }

});

// Language selection

const languageButtons = document.querySelectorAll(".language-button");

languageButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedLanguage = button.dataset.language;

        alert("Selected language: " + selectedLanguage);

    });

});