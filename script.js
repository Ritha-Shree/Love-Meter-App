function calculateLove() {
    const name1 = document.getElementById('name1').value.trim();
    const name2 = document.getElementById('name2').value.trim();

    if (name1 === "" || name2 === "") {
        alert("Enter both names! Don't be shy! 😉");
        return;
    }

    // --- STEP 1: The Math Logic ---
    const combined = (name1 + name2).toLowerCase();
    let score = 0;
    
    // We add up the character codes of every letter
    for (let i = 0; i < combined.length; i++) {
        score += combined.charCodeAt(i);
    }
    
    let percentage = score % 101;

    // --- STEP 2: The Decision & Sound ---
    const resultDiv = document.getElementById('result');
    const messageText = document.getElementById('message');
    const percentageText = document.getElementById('percentage');
    
    const winSound = document.getElementById('sound-win');
    const failSound = document.getElementById('sound-fail');

    // Stop sounds if they are currently playing
    winSound.pause();
    winSound.currentTime = 0;
    failSound.pause();
    failSound.currentTime = 0;

    let message = "";

    if (percentage >= 70) {
        message = " 💖 Perfect Match! You two are adorable! 💖 ";
        percentageText.style.color = "#ff3366";
        winSound.play();
    } else if (percentage >= 40) {
        message = "✨ Good potential... start with coffee! ☕ ";
        percentageText.style.color = "#ff9933";
        failSound.play();
    } else {
        message = "🌚 Not this lifetime... maybe the next? or (Friendzone Alert) 💛 ";
        percentageText.style.color = "#333";
        failSound.play();
    }

    // --- STEP 3: The Reveal ---
    percentageText.innerText = percentage + "%";
    messageText.innerText = message;
    resultDiv.style.display = "block";
}