let canvas;
let world;
let startScreen;
let audioIcon;
let stopGameIcon;
let mobileControl;
let keyboard = new Keyboard();
let isFullscreen = false;
let muteModus = false;
let intervalIds = [];


/**
 * Initializes game start
 */
function init() {
  setLoadingScreen();
  initSound();
  createWorld();
  setTimeout(function () {
    setGameScreen();
  }, 2000);
}

/**
 * Creates a new World
 */
function createWorld(){
  canvas = document.getElementById('canvas');
  world = new World(canvas, keyboard, newLevel());
}

/**
 * Displays loading screen
 */
function setLoadingScreen(){
  let loadingScreen = document.getElementById("loadingScreen");
  loadingScreen.style.display = "flex";
  mobileControl.style.display = '';
}

/**
 * Displays game screen
 */
function setGameScreen(){
  loadingScreen.style.display = "none";
  startScreen.style.display = "none";
  audioIcon.style.display = "flex";
  stopGameIcon.style.display = "flex";
}


/**
 * Displays the starting screen
 */
function showStartScreen() {
  startScreen = document.getElementById("startScreen");
  audioIcon = document.getElementById("ingameAudioBtn");
  stopGameIcon = document.getElementById("stopGameBtn");
  mobileControl = document.getElementById("mobileControl");
  startScreen.style.display = "flex";
  audioIcon.style.display = "none";
  stopGameIcon.style.display = "none";
  mobileControl.style.display = "none";
  gameOver();
}

/**
 * Displays the end screen after player won
 */
function showEndScreenWin() {
  let endScreenWin = document.getElementById("endScreenWin");
  let endScreenBtn = document.getElementById("endScreenBtn");
  endScreenWin.style.display = "flex";
  endScreenBtn.style.display = "flex";
  mobileControl.style.display = "none";
  setTimeout(function () {
    gameOver();
  }, 2000);
}

/**
 * Displays end screen after player lost
 */
function showEndScreenLost() {
  let endScreenLost = document.getElementById("endScreenLost");
  let endScreenBtn = document.getElementById("endScreenBtn");
  endScreenLost.style.display = "flex";
  endScreenBtn.style.display = "flex";
  mobileControl.style.display = "none";
  gameOver();
}

/**
 * Clears all intervals when game is over
 */
function gameOver() {
  intervalIds.forEach((interval) => {
    clearInterval(interval);
  });
}

/**
 * Displays game screen and initializes a new game
 */
function restartGame() {
  let endScreenLost = document.getElementById("endScreenLost");
  let endScreenWin = document.getElementById("endScreenWin");
  let endScreenBtn = document.getElementById("endScreenBtn");

  endScreenWin.style.display = "none";
  endScreenLost.style.display = "none";
  endScreenBtn.style.display = "none";
  init();
}

/**
 * Sets an interval and saves the id in global array
 * @param {function} fn - function to run in the interval
 * @param {number} time - time of the interval
 */
function setStoppableInterval(fn, time) {
  let id = setInterval(fn, time);
  intervalIds.push(id);
}

/**
 * Handles touch events to set keyboard flags
 */
document.addEventListener("DOMContentLoaded", function () {
  let arrowLeft = document.getElementById('arrowLeft');
  let arrowRight = document.getElementById('arrowRight');
  let bottle = document.getElementById('bottle');
  let jump = document.getElementById('jump');

  if (arrowLeft) { arrowLeftTouch(); }
  if (arrowRight) { arrowRightTouch(); }
  if (bottle) { bottleTouch(); }
  if (jump) { jumpTouch(); }
})

/**
 * Handles touch events to set keyboard flags
 */
function arrowLeftTouch() {
  arrowLeft.addEventListener('touchstart', (e) => {
    e.preventDefault();
    keyboard.LEFT = true;
  });
  arrowLeft.addEventListener('touchend', (e) => {
    e.preventDefault();
    keyboard.LEFT = false;
  });
}

/**
 * Handles touch events to set keyboard flags
 */
function arrowRightTouch() {
  arrowRight.addEventListener('touchstart', (e) => {
    e.preventDefault();
    keyboard.RIGHT = true;
  });
  arrowRight.addEventListener('touchend', (e) => {
    e.preventDefault();
    keyboard.RIGHT = false;
  })
}

/**
 * Handles touch events to set keyboard flags
 */
function bottleTouch() {
  bottle.addEventListener('touchstart', (e) => {
    e.preventDefault();
    keyboard.D = true;
  });
  bottle.addEventListener('touchend', (e) => {
    e.preventDefault();
    keyboard.D = false;
  });
}

/**
 * Handles touch events to set keyboard flags
 */
function jumpTouch() {
  jump.addEventListener('touchstart', (e) => {
    e.preventDefault();
    keyboard.UP = true;
  });
  jump.addEventListener('touchend', (e) => {
    e.preventDefault();
    keyboard.UP = false;
  });
}

/**
 * Handles keydown events to set keyboard flags
 */
document.addEventListener('keydown', (event) => {
  if (event.keyCode == 39) {
    keyboard.RIGHT = true;
  }
  if (event.keyCode == 37) {
    keyboard.LEFT = true;
  }
  if (event.keyCode == 38) {
    keyboard.UP = true;
  }
  if (event.keyCode == 40) {
    keyboard.DOWN = true;
  }
  if (event.keyCode == 32) {
    keyboard.SPACE = true;
  }
  if (event.keyCode == 68) {
    keyboard.D = true;
  }
})

/**
 * Handles keydown events to set keyboard flags
 */
document.addEventListener('keyup', (event) => {
  if (event.keyCode == 39) {
    keyboard.RIGHT = false;
  }
  if (event.keyCode == 37) {
    keyboard.LEFT = false;
  }
  if (event.keyCode == 38) {
    keyboard.UP = false;
  }
  if (event.keyCode == 40) {
    keyboard.DOWN = false;
  }
  if (event.keyCode == 32) {
    keyboard.SPACE = false;
  }
  if (event.keyCode == 68) {
    keyboard.D = false;
  }
})


/**
 * Updates the fullscreen button on the start screen based on the fullscreen mode.
 */
function updateFullscreenBtn() {
  let src;
  let funct;
  if (isFullscreen) {
    src = 'img/10_buttons/fullscreen-exit.png';
    funct = 'closeFullscreen()';
  }
  if (!isFullscreen) {
    src = 'img/10_buttons/fullscreen.png';
    funct = 'enterFullscreen("stage")';
  }
  document.getElementById('ingameFullscreen').innerHTML = `<img src="${src}">`
  let fullscreenBtn = document.getElementById("ingameFullscreen");
  fullscreenBtn.setAttribute("onclick", funct);
}

/**
 * Enters fullscreen mode for a specified element.
 *
 * @param {string} id - The ID of the HTML element to enter fullscreen.
 */
function enterFullscreen(id) {
  isFullscreen = true;
  let fullscreen = document.getElementById(id);
  openFullscreen(fullscreen);
  updateFullscreenBtn();
}

/**
 * Opens fullscreen mode for a specified element.
 *
 * @param {HTMLElement} elem - The HTML element to enter fullscreen.
 */
function openFullscreen(elem) {
  if (elem.requestFullscreen) {
    elem.requestFullscreen();
  } else if (elem.webkitRequestFullscreen) { /* Safari */
    elem.webkitRequestFullscreen();
  } else if (elem.msRequestFullscreen) { /* IE11 */
    elem.msRequestFullscreen();
  }
  isFullscreen = true;
  applyFullScreenStyles();
}

/**
 * Exits fullscreen mode.
 */
function closeFullscreen() {
  if (document.exitFullscreen) {
    document.exitFullscreen();
  } else if (document.webkitExitFullscreen) { /* Safari */
    document.webkitExitFullscreen();
  } else if (document.msExitFullscreen) { /* IE11 */
    document.msExitFullscreen();
  }
  isFullscreen = false;
  updateFullscreenBtn();
  removeFullScreenStyles();
}

/**
 * Adds styles for fullscreen mode
 */
function applyFullScreenStyles() {
  let startScreenDiv = document.getElementById("startScreen");
  let canvas = document.getElementById("canvas");
  let startBtn = document.getElementById("startBtn");

  startScreenDiv.style.width = "150vh";
  startScreenDiv.style.height = "100vh";
  startBtn.style.padding = "5%";
  startBtn.style.height = "80px";
  startBtn.style.width = "80px";
  canvas.style.border = "none";
}

/**
 * Removes styles used for fullscreen
 */
function removeFullScreenStyles() {
  let startScreenDiv = document.getElementById("startScreen");
  let canvas = document.getElementById("canvas");
  let startBtn = document.getElementById("startBtn");

  startScreenDiv.style.width = "720px";
  startScreenDiv.style.height = "480px";
  startBtn.style.padding = "2%";
  startBtn.style.height = "50px";
  startBtn.style.width = "50px";
  canvas.style.border = "2px solid #ff6d1f";
}