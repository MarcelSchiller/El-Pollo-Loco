let allSounds = [
    new Audio("audio/backgroundMusic.mp3"),
    new Audio("audio/blop.mp3"),
    new Audio("audio/bottlePick.mp3"),
    new Audio("audio/coinPick.mp3"),
    new Audio("audio/chicken.mp3"),
    new Audio("audio/hurt.mp3"),
    new Audio("audio/jump.mp3"),
    new Audio("audio/walking.mp3"),
    new Audio("audio/win.mp3"),
    new Audio("audio/gameover.mp3"),
    new Audio("audio/throw.mp3")
];

let sound = false;
let music = allSounds[0];
let cactus_sound = allSounds[1];
let bottle_sound = allSounds[2];
let coin_sound = allSounds[3];
let chicken_sound = allSounds[4];
let hurt_sound = allSounds[5];
let jump_sound = allSounds[6];
let walking_sound = allSounds[7];
let win_sound = allSounds[8];
let lost_sound = allSounds[9];
let throw_sound = allSounds[10]

/**
 * Initializes the game by muting all sounds
 */
function initSound() {
    muteSound();
}

/**
 * Mutes all sounds
 */
function muteSound() {
    allSounds.forEach((sound) => {
        sound.muted = true;
        /*sound.pause();*/
    });
    sound = false;
}

/**
 * Unmutes all sounds
 */
function unmuteSound() {
    allSounds.forEach((sound) => {
        sound.muted = false;
    });
    sound = true;

    music.play();
    music.loop = true;
}

/**
 * Pauses all audios
 */
function stopAllAudio(){
    allSounds.forEach((sound) => {
        sound.pause();
    })
}

/**
 *  Toggles the sound on/off and changes the volume icon accordingly
 */
function toggleSound() {
    let soundIcon = document.getElementById("audioIcon");
    if (sound) {
        soundIcon.src = './img/10_buttons/mute.png';
        muteSound();
    } else {
        soundIcon.src = './img/10_buttons/volume.png';
        unmuteSound();
    }
}

/**
 * Plays specific sound
 */
function playCoinSound() {
    coin_sound.play();
}

/**
 * Plays specific sound
 */
function playBottleSound() {
    bottle_sound.play();
}

/**
 * Plays specific sound
 */
function playCactusSound() {
    cactus_sound.volume = 0.5;
}

/**
 * Plays specific sound
 */
function playWinSound() {
    win_sound.play();
}

/**
 * Plays specific sound
 */
function playLostSound() {
    lost_sound.play();
}

/**
 * Pauses sounds played by winning or loosing the game
 */
function pauseWinLooseSounds() {
    win_sound.pause();
    lost_sound.pause();
}

