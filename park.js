// Variables
let level = 1;
let trashCount = 3;
let recycled = 0;
const trashTypes = ["🍌", "🍕", "💩", "🥑", "🤡", "🍂", "🍬", "🥤", "🍌", "📰"];

const bin = document.getElementById("bin");
const message = document.getElementById("message");
const levelDisplay = document.getElementById("level");

// Update level display
function updateLevel() {
    levelDisplay.textContent = `Level: ${level}`;
}

function showMessage(text) {
    message.textContent = text;
}

// Create trash items
function createTrash(num) {
    for (let i = 0; i < num; i++) {
        const trash = document.createElement("div");
        trash.className = "trash";
        trash.textContent = trashTypes[Math.floor(Math.random() * trashTypes.length)];
        trash.style.fontSize = `${20 + Math.random() * (60 - level * 5)}px`;
        trash.style.top = ` ${Math.random() * 80 + 10}%`;
        trash.style.left = `${Math.random() * 80 + 10}%`;

        // Make draggable
        trash.draggable = true;
        trash.addEventListener("dragstart", () => {
            trash.classList.add("dragging");
        });

        document.body.appendChild(trash);
    }
}

// Handle bin drop
bin.addEventListener("dragover", (e) => e.preventDefault());

bin.addEventListener("drop", (e) => {
    const dragging = document.querySelector(".dragging");
    if (dragging) {
        dragging.remove();
        AudioEngine.pop();
        recycled++;
        showMessage(`Recycled: ${recycled}`);
        bin.style.transform = "scale(1.2)";
        setTimeout(() => bin.style.transform = "scale(1)", 300);

        // Next level
        if (recycled >= trashCount) {
            level++;
            trashCount += 2;
            recycled = 0;
            showMessage("Level up! New trash incoming...");
            updateLevel();
            createTrash(trashCount);
        }
    }
});

// Function Start Game
function startGame() {
    updateLevel();
    showMessage("Click to start cleaning!");
    createTrash(trashCount);
    requestAnimationFrame(randomChaos);
}

function randomChaos() {
    if (Math.random() < 0.01) {
        const paw = document.createElement("div");
        paw.textContent = "🐾";
        paw.style.position = "absolute";
        paw.style.top = `${Math.random() * 90}%`;
        paw.style.left = `${Math.random() * 90}%`;
        document.body.appendChild(paw);
        setTimeout(() => paw.remove(), 1000);

        document.querySelectorAll(".trash").forEach(trash => {
            trash.style.top = `${Math.random() * 90}%`;
            trash.style.left = `${Math.random() * 90}%`;
        });
    }
    requestAnimationFrame(randomChaos);
}

document.body.addEventListener("click", () => {
    if (!document.querySelector(".trash")) {
        startGame();
    }
});

//sounds
const AudioEngine = (() => {
    const sounds = {
        pop: new Audio('pop.mp3'),
    };

    function playSound(name) {
        if (!sounds[name])
            return;
        const snd = sounds[name].cloneNode();
        snd.play();
    }

    function pop() { playSound('pop'); }
    return { pop };
})();