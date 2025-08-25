class World {
    canvas;
    ctx;
    character = new Character();
    level;
    keyboard;
    camera_x = 0;
    healthBar = new Healthbar();
    bottleBar = new Bottlebar();
    coinBar = new Coinbar();
    throwableObjects = [];
    bottleId = [];
    coinId = [];
    characterPositionY = 0;
    characterFalling = false;
    lastThrow = 0;

    constructor(canvas, keyboard, level) {
        this.ctx = canvas.getContext('2d');
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.level = level;
        this.draw();
        this.setWorld();
        this.run();
    }

    /**
     * Sets world to be used in character class
     */
    setWorld() {
        this.character.world = this;
        this.throwableObjects.world = this;
    }

    /**
     * Handles player losing the game
     */
    gameLost() {
        showEndScreenLost();
        stopAllAudio();
        playLostSound();
    }

    /**
     * Handles player winning the game
     */
    gameWon() {
        showEndScreenWin();
        stopAllAudio();
        playWinSound();
    }

    /**
     * Contains intervalls which are running consistently during the game
     */
    run() {
        this.runInterval = setStoppableInterval(() => {
            this.checkCollisions();
            this.checkPickableObject();
            this.checkBottleCollision();
            this.checkThrowObjects();
        }, 20)
        this.fallingInterval = setStoppableInterval(() => {
            this.checkCharacterFalling();
        }, 100)
    }

    /**
     * Checks if the character is falling
     */
    checkCharacterFalling() {
        if (this.character.y > this.characterPositionY) {
            this.characterFalling = true;
        } else {
            this.characterFalling = false;
        }
        this.characterPositionY = this.character.y;
    }

    /**
     * Handles collisions between character and objects
     */
    checkCollisions() {
        this.level.enemies.forEach((enemy) => {
            if (this.character.isColliding(enemy)) {
                if (this.characterFalling && (enemy instanceof Chicken || enemy instanceof Cactus)) {
                    this.enemyGotHit(enemy);
                }
                else {
                    this.characterGotHit();
                }
            }
        })
    }

    /**
     * Handles character jumping on enemy
     */
    enemyGotHit(enemy) {
        this.character.jump();
        enemy.die();
        if (enemy instanceof Chicken) {
            chicken_sound.play();
        }
        else {
            cactus_sound.play();
        }
    }

    /**
     * Handles character got hit by enemy
     */
    characterGotHit() {
        if (this.character.isDead()) {
            this.character.die();
        } else {
            this.character.hit();
            this.healthBar.setPercentage(this.character.energy);
            hurt_sound.play();
        }
    }

    /**
     * Checks if items are collected
     */
    checkPickableObject() {
        this.level.pickableObjects.forEach((obj, index) => {
            if (this.character.isColliding(obj)) {
                if (obj instanceof Bottle && !this.bottleId.includes(index) && this.character.bottles < 100) {
                    this.bottleCollected(obj, index);
                }
                if (obj instanceof Coin && !this.coinId.includes(index)) {
                    this.coinCollected(obj, index);
                }
            }
        })
    }

    /**
     * Handles bottle beeing collected
     */
    bottleCollected(obj, index) {
        this.character.collectingBottle();
        this.bottleId.push(index);
        this.bottleBar.setPercentage(this.character.bottles);
        this.picked(obj);
        playBottleSound();
    }

    /**
     * Handles coin beeing collected
     */
    coinCollected(obj, index) {
        this.character.collectingCoin();
        this.coinId.push(index);
        this.coinBar.setPercentage(this.character.coins);
        this.picked(obj);
        playCoinSound();
    }

    /**
     * Handles animation if item(object) is collected
     * @param {object} obj - Object which is picked up
     */
    picked(obj) {
        obj.speedY = 10;
        obj.pickInterval = setStoppableInterval(() => {
            obj.height -= 2;
            obj.width -= 1;
            obj.y -= 15;
            obj.x -= 10;
        }, 25)
    }

    /**
     * Checks if character can throw a bottle and handles the throw
     */
    checkThrowObjects() {
        if (this.keyboard.D && (this.character.bottles >= 1) && this.reload(this.lastThrow)) {
            this.lastThrow = new Date().getTime();
            this.character.bottles -= 20;
            this.bottleBar.setPercentage(this.character.bottles);
            let bottle = new ThrowableObject(this.character.x + 50, this.character.y + 110, this.character, this);
            this.throwableObjects.push(bottle);
        }
    }

    /**
     * Checks if bottle is ready to throw
     * @param {number} lastThrow - Time of last throw
     * @returns {boolean} - true if bottle is ready
     */
    reload(lastThrow) {
        this.currentThrow = new Date().getTime();
        return (this.currentThrow - lastThrow > 500);
    }

    /**
     * Checks if bottle hits enemy
     */
    checkBottleCollision() {
        this.level.enemies.forEach((enemy) => {
            this.throwableObjects.forEach((bottle) => {
                if (bottle.isColliding(enemy) && !bottle.bottleSplash) {
                    bottle.bottleSplash = true;
                    if (enemy instanceof Chicken) {
                        enemy.die();
                    }
                    else if (enemy instanceof Endboss) {
                        enemy.hurt();
                        if (enemy.enemyIsDead) {
                            this.gameWon();
                        }
                    }
                }
            })
        })
    }


    /**
     * Draws game world on canvas
     */
    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.translate(this.camera_x, 0);

        this.addObjectsToMap(this.level.backgroundObjects);
        this.addObjectsToMap(this.level.clouds);
        this.addObjectsToMap(this.level.enemies);
        this.addObjectsToMap(this.throwableObjects);
        this.addObjectsToMap(this.level.pickableObjects);
        this.addToMap(this.character);

        this.ctx.translate(-this.camera_x, 0);

        this.addToMap(this.healthBar);
        this.addToMap(this.bottleBar);
        this.addToMap(this.coinBar);

        self = this;
        requestAnimationFrame(function () {
            self.draw();
        });
    };

    /**
     * Adds objects to the canvas
     * @param {object} objects - object to be added to map
     */
    addObjectsToMap(objects) {
        objects.forEach(o => {
            this.addToMap(o);
        })
    }

    /**
     * Adds movable object to map
     * @param {object} mo - object to be added to map
     */
    addToMap(mo) {
        if (mo.otherDirection) {
            this.flipImage(mo);
        }
        mo.draw(this.ctx);
        if (mo.otherDirection) {
            this.flipImageBack(mo);
        }
    }

    /**
     * Flips orientation of object
     * @param {object} mo - Object to be flipped
     */
    flipImage(mo) {
        this.ctx.save();
        this.ctx.translate(mo.width, 0);
        this.ctx.scale(-1, 1);
        mo.x = mo.x * -1;
    }

    /**
     * Flips orientation of object back
     * @param {object} mo - Object to be flipped
     */
    flipImageBack(mo) {
        mo.x = mo.x * -1;
        this.ctx.restore();
    }
}