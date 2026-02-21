// ============================
// SPEECH TO TEXT
// ============================
const startBtn = document.getElementById("start-btn");
const status = document.getElementById("status");
const output = document.getElementById("output");

const startSound = document.getElementById("start-sound");
const stopSound = document.getElementById("stop-sound");

let recognition;
let isRecording = false;

if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onstart = () => {
        status.textContent = "Listening…";
        startSound.play();
        isRecording = true;
        startBtn.textContent = "Stop Recording";
    };

    recognition.onresult = (event) => {
        let text = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
            text += event.results[i][0].transcript;
        }
        output.textContent = text;
    };

    recognition.onerror = (e) => {
        status.textContent = "Error: " + e.error;
    };

    recognition.onend = () => {
        stopSound.play();
        status.textContent = "Recording stopped.";
        isRecording = false;
        startBtn.textContent = "Start Recording";
    };

    startBtn.onclick = () => {
        if (isRecording) recognition.stop();
        else recognition.start();
    };
} else {
    status.textContent = "Speech Recognition not supported in your browser.";
    startBtn.disabled = true;
}

// ============================
// TEXT TO SPEECH (Female Voice)
// ============================
const ttsBtn = document.getElementById("tts-btn");
const ttsInput = document.getElementById("tts-input");

let selectedVoice = null;

function loadVoices() {
    const voices = speechSynthesis.getVoices();

    const female = voices.filter(v =>
        v.name.toLowerCase().includes("female") ||
        v.name.toLowerCase().includes("woman") ||
        v.name.toLowerCase().includes("samantha") ||
        (v.name.toLowerCase().includes("google") &&
         v.name.toLowerCase().includes("english"))
    );

    selectedVoice = female.length > 0 ? female[0] : voices[0];
}

speechSynthesis.onvoiceschanged = loadVoices;

ttsBtn.onclick = () => {
    const text = ttsInput.value.trim();
    if (!text) return alert("Type something first!");

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";

    if (selectedVoice) speech.voice = selectedVoice;

    window.speechSynthesis.speak(speech);
};