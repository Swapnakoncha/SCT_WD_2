let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function updateTime() {
    elapsedTime = Date.now() - startTime;

    const hours = Math.floor(elapsedTime / 3600000);
    const minutes = Math.floor((elapsedTime % 3600000) / 60000);
    const seconds = Math.floor((elapsedTime % 60000) / 1000);
    const milliseconds = Math.floor((elapsedTime % 1000) / 10);

    display.textContent =
        `${String(hours).padStart(2, "0")}:` +
        `${String(minutes).padStart(2, "0")}:` +
        `${String(seconds).padStart(2, "0")}.` +
        `${String(milliseconds).padStart(2, "0")}`;
}

document.getElementById("start").addEventListener("click", () => {
    if (timerInterval) return;

    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateTime, 10);
});

document.getElementById("pause").addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
});

document.getElementById("reset").addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    elapsedTime = 0;
    display.textContent = "00:00:00.00";
    laps.innerHTML = "";
});

document.getElementById("lap").addEventListener("click", () => {
    if (!timerInterval) return;

    const li = document.createElement("li");
    li.textContent = display.textContent;
    laps.appendChild(li);
});

display.textContent = "00:00:00.00";