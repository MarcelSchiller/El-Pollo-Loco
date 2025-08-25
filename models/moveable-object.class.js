class MoveableObject extends DrawableObject {
    speed = 0.2;
    otherDirection = false;
    speedY = 0;
    acceleration = 2;
    lastHit = 0;
    enemyIsDead = false;

    /**
     * Applys gravity
     */
    applyGravity() {
        setStoppableInterval(() => {
            if (this.isAboveGround() || this.speedY > 0) {
                this.y -= this.speedY;
                this.speedY -= this.acceleration;
                if (this instanceof Character && this.y > 185) {
                    this.y = 185;
                }
            }
        }, 1000 / 25);
    }

    /**
     * Checks if charactor or throwable objects are above the ground
     * @returns {boolean} - Returns true when obj is above ground
     */
    isAboveGround() {
        if (this instanceof ThrowableObject) {
            return true;
        }
        return this.y < 185;
    }

    /**
     * Checks if moveable object is dead
     * @returns {boolean} - True if it is dead, false if it is alive
     */
    isDead() {
        return this.energy == 0;
    }

    /**
     * Animates death of moveable object
     */
    enemyDeadAnimation() {
        setStoppableInterval(() => {
            this.y += 5;
        }, 50)
    }

    /**
     * Checks if character is still hurting after a hit (hurting lasts 1 sec)
     * @returns {boolean} - true if character still hurting
     */
    isHurt() {
        let timepassed = new Date().getTime() - this.lastHit;
        timepassed = timepassed / 1000;
        return timepassed < 1;
    }

    /**
     * Moves object to right
     */
    moveRight() {
        this.x += this.speed;
    }

    /**
     * Moves object to left
     */
    moveLeft() {
        this.x -= this.speed;
    }

    /**
     * Lets object jump
     */
    jump() {
        this.speedY = 25;
        jump_sound.play();
    }
}