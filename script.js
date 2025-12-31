// Get DOM elements
const timeDisplay = document.getElementById('timeDisplay');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapsList = document.getElementById('lapsList');
const clearLapsBtn = document.getElementById('clearLapsBtn');

// Stopwatch variables
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let lapCounter = 0;

// Format time to HH : MM : SS : MS
function formatTime(milliseconds) {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const ms = Math.floor((milliseconds % 1000) / 10);

    return `${pad(hours)} : ${pad(minutes)} : ${pad(seconds)} : ${pad(ms)}`;
}

// Add leading zero to single digit numbers
function pad(number) {
    return number.toString().padStart(2, '0');
}

// Update time display
function updateDisplay() {
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    timeDisplay.textContent = formatTime(elapsedTime);
}

// Start the stopwatch
function start() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateDisplay, 10);
        isRunning = true;
        
        // Update button states
        startBtn.disabled = true;
        pauseBtn.disabled = false;
        lapBtn.disabled = false;
    }
}

// Pause the stopwatch
function pause() {
    if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
        
        // Update button states
        startBtn.disabled = false;
        pauseBtn.disabled = true;
        lapBtn.disabled = true;
    }
}

// Reset the stopwatch (only resets the current timer, not laps)
function reset() {
    clearInterval(timerInterval);
    isRunning = false;
    startTime = 0;
    elapsedTime = 0;
    
    // Reset display
    timeDisplay.textContent = '00 : 00 : 00 : 00';
    
    // Update button states
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    lapBtn.disabled = true;
    
    // Note: Laps are NOT cleared here - they persist until page reload or Clear All Laps button
}

// Record a lap time and reset the stopwatch to 00
function recordLap() {
    if (isRunning) {
        lapCounter++;
        
        // Remove "no laps" message if it exists
        const noLapsMsg = lapsList.querySelector('.no-laps');
        if (noLapsMsg) {
            noLapsMsg.remove();
        }
        
        // Create lap item
        const lapItem = document.createElement('div');
        lapItem.className = 'lap-item';
        
        const lapNumber = document.createElement('span');
        lapNumber.className = 'lap-number';
        lapNumber.textContent = `Lap ${lapCounter}`;
        
        const lapTime = document.createElement('span');
        lapTime.className = 'lap-time';
        lapTime.textContent = formatTime(elapsedTime);
        
        lapItem.appendChild(lapNumber);
        lapItem.appendChild(lapTime);
        
        // Add lap to the list (newest at top)
        lapsList.insertBefore(lapItem, lapsList.firstChild);
        
        // Reset the stopwatch to 00:00:00:00 and continue running
        elapsedTime = 0;
        startTime = Date.now();
        timeDisplay.textContent = '00 : 00 : 00 : 00';
    }
}

// Clear all recorded laps
function clearAllLaps() {
    lapCounter = 0;
    lapsList.innerHTML = '<p class="no-laps">No laps recorded yet</p>';
}

// Event listeners
startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', recordLap);
clearLapsBtn.addEventListener('click', clearAllLaps);

// Keyboard shortcuts (optional enhancement)
document.addEventListener('keydown', (e) => {
    // Space bar for Start/Pause
    if (e.code === 'Space') {
        e.preventDefault();
        if (!isRunning && !startBtn.disabled) {
            start();
        } else if (isRunning && !pauseBtn.disabled) {
            pause();
        }
    }
    // 'R' key for Reset
    if (e.code === 'KeyR') {
        reset();
    }
    // 'L' key for Lap
    if (e.code === 'KeyL' && !lapBtn.disabled) {
        recordLap();
    }
});