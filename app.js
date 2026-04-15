let lastDisplayedIndex = -1;

function displayRandomWord() {
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * favoriteWords.length);
    } while (randomIndex === lastDisplayedIndex);

    lastDisplayedIndex = randomIndex;
    document.getElementById("word").textContent = `"${favoriteWords[randomIndex]}"`;
}

function applyColorScheme() {
    const isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.body.className = isDarkMode ? "dark-mode" : "light-mode";
}

displayRandomWord();
applyColorScheme();

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyColorScheme);
