let keysPressed = {};

let yp1, yp2;
let xB1, xB2;
let yB1, yB2;

const speedPlayer = 12;
const speedBullet = 20;

let scoreP1 = 0;
let scoreP2 = 0;

let kd1=0;
let kd2 =0;
let countS1 =0;
let countSS1=0;
let countS2=0;
let countSS2=0;

const p1 = document.getElementById('player1');
const p2 = document.getElementById('player2');

const gameField = document.getElementById('gameField');
const rules = document.getElementById('rules');
const buttonStart = document.getElementById('startButton');

let countB1 = 0;
let countB2 = 0;
let countPU = 0;

let yPUT;
let yPUB;

let maxScore = null;

let yP2t = parseInt(window.getComputedStyle(p2).top) - 40;
let yP2b = parseInt(window.getComputedStyle(p2).top) + 40;

let yP1t = parseInt(window.getComputedStyle(p1).top) - 40;
let yP1b = parseInt(window.getComputedStyle(p1).top) + 40;



// Events

window.addEventListener('keydown', (e) => {
    keysPressed[e.key.toLowerCase()] = true;
});

window.addEventListener('keyup', (e) => {
    keysPressed[e.key.toLowerCase()] = false;
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        startGame();
    }
});

document.addEventListener("keydown", function (event) {
    if (countB1 == 0 && buttonStart.style.visibility === 'hidden') {
        if (event.key === "d") {
            shootP1();
        }
    }
});

document.addEventListener("keydown", function (event) {
    if (countB2 == 0 && buttonStart.style.visibility === 'hidden') {
        if (event.key === "ö") {
            shootP2();
        }
    }
});

// Bewegung

function moveUpP1() {
    if (yp1 <= 120) {
        yp1 == 0;
        document.getElementById('player1').style.top = yp1 + 'px';
    } else {
        yp1 -= speedPlayer;
        document.getElementById('player1').style.top = yp1 + 'px';
    }
}

function moveDownP1() {
    if (yp1 >= 800) {
        yp1 == 0;
        document.getElementById('player1').style.top = yp1 + 'px';
    } else {
        yp1 += speedPlayer;
        document.getElementById('player1').style.top = yp1 + 'px';
    }
}

function moveUpP2() {
    if (yp2 <= 120) {
        yp2 == 0;
        document.getElementById('player2').style.top = yp2 + 'px';
    } else {
        yp2 -= speedPlayer;
        document.getElementById('player2').style.top = yp2 + 'px';
    }
}

function moveDownP2() {
    if (yp2 >= 800) {
        yp2 == 0;
        document.getElementById('player2').style.top = yp2 + 'px';
    } else {
        yp2 += speedPlayer;
        document.getElementById('player2').style.top = yp2 + 'px';
    }
}

// Loop

function gameLoop() {
    if (keysPressed['w']) {
        moveUpP1();
    } else if (keysPressed['s']) {
        moveDownP1();
    }

    if (keysPressed['o']) {
        moveUpP2();
    } else if (keysPressed['l']) {
        moveDownP2();
    }


    if (scoreP1 >= 2 && scoreP2 >= 2 && countPU < 1) {
        //spawnPowerUp();
    }

    requestAnimationFrame(gameLoop);
}

// Spielstart

function startGame() {

    let maxScoreInput = document.getElementById("maxScoreInput").value;
    maxScore = parseInt(maxScoreInput);

    if (isNaN(maxScore) || maxScore <= 0) {
        maxScore = null;
    }

    if (!(buttonStart.style.visibility === 'hidden') && !(rules.style.visibility === 'hidden')) {
        rules.style.visibility = (rules.style.visibility === 'hidden') ? 'visible' : 'hidden';
        buttonStart.style.visibility = (buttonStart.style.visibility === 'hidden') ? 'visible' : 'hidden';
        spawnp1();
        spawnp2();

        yp1 = parseInt(window.getComputedStyle(p1).top) || 0;
        yp2 = parseInt(window.getComputedStyle(p2).top) || 0;

        gameLoop();
    }
}

function spawnp1() {
    let p1 = document.getElementById("player1");
    p1.style.display = "block";
}

function spawnp2() {
    let p2 = document.getElementById("player2");
    p2.style.display = "block";
}


// Shooting

function shootP1() {
    if (countB1 > 0) return;

    const newBullet = document.createElement('div');
    const yP1 = parseInt(window.getComputedStyle(p1).top) + 40;

    newBullet.className = 'bullet1';
    newBullet.style.top = yP1 + 'px';
    newBullet.style.left = '165px';
    newBullet.style.position = 'absolute';
    newBullet.style.visibility = 'visible';

    gameField.appendChild(newBullet);

    playAudioPop();

    countB1++;
    countS1++;
    bullet1M(newBullet);
}

function bullet1M(bullet) {
    let x = parseInt(bullet.style.left);

    const animate = () => {
        x += speedBullet;
        bullet.style.left = x + 'px';

        const yP2 = parseInt(window.getComputedStyle(p2).top);
        const top = yP2;
        const bottom = yP2 + 80;
        const y = parseInt(bullet.style.top);

        if (x >= 850 && y >= top && y <= bottom) {
            bullet.remove();
            countB1 = 0;
            scoreP1++;
            countSS1++;

            if (maxScore && scoreP1 >= maxScore) {
                endGame("Spieler 1");
                return;
            }

            if (scoreP1 % 10 === 0 && scoreP1 !== 0) {
                playAudioScore10();
            } else {
                playAudioCoin();
            }

            updateScore(x);
            return;
        }

        if (x >= 895) {
            bullet.remove();
            countB1 = 0;
            return;
        }

        if (countPU > 0 && x >= 370 && x <= 390 && y <= yPUB && y >= yPUT) {
            console.log('ja');
        }

        requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
}

function shootP2() {
    if (countB2 > 0) return;

    const newBullet = document.createElement('div');
    const yP2 = parseInt(window.getComputedStyle(p2).top) + 40;

    newBullet.className = 'bullet2';
    newBullet.style.top = yP2 + 'px';
    newBullet.style.left = '850px';
    newBullet.style.position = 'absolute';
    newBullet.style.visibility = 'visible';

    gameField.appendChild(newBullet);

    playAudioPop();

    countB2++;
    countS2++;
    bullet2M(newBullet);
}

function bullet2M(bullet) {
    let x = parseInt(bullet.style.left);

    const animate = () => {
        x -= speedBullet;
        bullet.style.left = x + 'px';

        const yP1 = parseInt(window.getComputedStyle(p1).top);
        const top = yP1;
        const bottom = yP1 + 80;
        const y = parseInt(bullet.style.top);

        if (x <= 130 && y >= top && y <= bottom) {
            bullet.remove();
            countB2 = 0;
            scoreP2++;
            countSS2++;

            if (maxScore && scoreP2 >= maxScore) {
                endGame("Spieler 2");
                return;
            }

            if (scoreP2 % 10 === 0 && scoreP2 !== 0) {
                playAudioScore10();
            } else {
                playAudioCoin();
            }

            updateScore();
            return;
        }

        if (x <= 105) {
            bullet.remove();
            countB2 = 0;
            return;
        }
        requestAnimationFrame(animate);

    };

    requestAnimationFrame(animate);
}

function updateScore() {
    kd1 = countS1 === 0 ? 0 : (countSS1 / countS1).toFixed(2);
    kd2 = countS2 === 0 ? 0 : (countSS2 / countS2).toFixed(2);

    document.getElementById('scoreDisplay').innerText = "P1: " + scoreP1 + " | P2: " + scoreP2;

    const kdd = document.getElementById('scoreProzent');
    if (kdd) kdd.style.visibility = 'visible';

    const kdDisplay1 = document.getElementById('scoreProzent1');
    const kdDisplay2 = document.getElementById('scoreProzent2');

    if (kdDisplay1) kdDisplay1.innerText = "P1 Trefferquote: " + kd1;
    if (kdDisplay2) kdDisplay2.innerText = "P2 Trefferquote: " + kd2;
}


function playAudioPop() {
    const sound = new Audio('sounds/sharp-pop-328170.mp3');
    sound.play();
}

function playAudioCoin() {
    const sound = new Audio('sounds/retro-coin-3-236679.mp3');
    sound.play();
}

function playAudioScore10() {
    const sound = new Audio('sounds/coin-recieved-230517.mp3');
    sound.play();
}

function endGame(winner) {
    alert(winner + " hat gewonnen!");
    location.reload();
}

function spawnPowerUp() {

    console.log(scoreP1, scoreP2);
    const newPU = document.createElement('div');

    newPU.className = 'powerUpO';

    yR = Math.random() * (80 - (-675)) + (-675);
    yPUT = yR - 20;
    yPUB = yR + 20;

    newPU.style.visibility = 'visible';
    newPU.style.marginTop = yR + "px";

    gameField.appendChild(newPU);

    countPU++;
}
