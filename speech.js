const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.continuous = true; 
recognition.interimResults = true;

const captionsDiv = document.getElementById('captions');

recognition.onresult = (event) => {
    let transcript = '';
    for(let i = event.resultIndex; i < event.results.length; i++){
        transcript += event.results[i][0].transcript + ' ';
    }
    captionsDiv.textContent = transcript;
}

document.getElementById('startBtn').addEventListener('click', () => {
    recognition.start();
});
