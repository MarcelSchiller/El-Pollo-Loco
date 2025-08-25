class Character extends MoveableObject {
    width = 150;
    height = 250;
    y = 100;
    speed = 25;
    energy = 100;
    coins = 0;
    bottles = 0;
    world;
    offset = {
        top: 110,
        left: 30,
        right: 40,
        bottom: 10
    }

    IMAGES_WALKING = [
        '/img/2_character_pepe/2_walk/W-21.png',
        '/img/2_character_pepe/2_walk/W-22.png',
        '/img/2_character_pepe/2_walk/W-23.png',
        '/img/2_character_pepe/2_walk/W-24.png',
        '/img/2_character_pepe/2_walk/W-25.png',
        '/img/2_character_pepe/2_walk/W-26.png'
    ];
    IMAGES_JUMPING = [
        'img/2_character_pepe/3_jump/J-31.png',
        'img/2_character_pepe/3_jump/J-32.png',
        'img/2_character_pepe/3_jump/J-33.png',
        'img/2_character_pepe/3_jump/J-34.png',
        'img/2_character_pepe/3_jump/J-35.png',
        'img/2_character_pepe/3_jump/J-36.png',
        'img/2_character_pepe/3_jump/J-37.png',
        'img/2_character_pepe/3_jump/J-38.png',
        'img/2_character_pepe/3_jump/J-39.png'
    ];
    IMAGES_DEAD = [
        'img/2_character_pepe/5_dead/D-51.png',
        'img/2_character_pepe/5_dead/D-52.png',
        'img/2_character_pepe/5_dead/D-53.png',
        'img/2_character_pepe/5_dead/D-54.png',
        'img/2_character_pepe/5_dead/D-55.png',
        'img/2_character_pepe/5_dead/D-56.png',
        'img/2_character_pepe/5_dead/D-57.png'
    ];
    IMAGES_HURT = [
        'img/2_character_pepe/4_hurt/H-41.png',
        'img/2_character_pepe/4_hurt/H-42.png',
        'img/2_character_pepe/4_hurt/H-43.png'
    ];
    IMAGES_IDLE = [
        'img/2_character_pepe/1_idle/idle/I-1.png',
        'img/2_character_pepe/1_idle/idle/I-2.png',
        'img/2_character_pepe/1_idle/idle/I-3.png',
        'img/2_character_pepe/1_idle/idle/I-4.png',
        'img/2_character_pepe/1_idle/idle/I-5.png',
        'img/2_character_pepe/1_idle/idle/I-6.png',
        'img/2_character_pepe/1_idle/idle/I-7.png',
        'img/2_character_pepe/1_idle/idle/I-8.png',
        'img/2_character_pepe/1_idle/idle/I-9.png',
        'img/2_character_pepe/1_idle/idle/I-10.png',
        'img/2_character_pepe/1_idle/long_idle/I-11.png',
        'img/2_character_pepe/1_idle/long_idle/I-12.png',
        'img/2_character_pepe/1_idle/long_idle/I-13.png',
        'img/2_character_pepe/1_idle/long_idle/I-14.png',
        'img/2_character_pepe/1_idle/long_idle/I-15.png',
        'img/2_character_pepe/1_idle/long_idle/I-16.png',
        'img/2_character_pepe/1_idle/long_idle/I-17.png',
        'img/2_character_pepe/1_idle/long_idle/I-18.png',
        'img/2_character_pepe/1_idle/long_idle/I-19.png',
        'img/2_character_pepe/1_idle/long_idle/I-20.png',


    ]


    constructor() {
        super().loadImage('../img/2_character_pepe/2_walk/W-21.png');
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_JUMPING);
        this.loadImages(this.IMAGES_DEAD);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_IDLE);

        this.animate();
        this.applyGravity();
    }

    /**
     * Handles death of character
     */
    die() {
        this.removeCharacter();
        this.world.gameLost();
    }

    /**
     * Updates bottle count
     */
    collectingBottle() {
        this.bottles += 20;
        if (this.bottles > 100) {
            this.bottles = 100;
        }
    }

    /**
     * Updates coin count
     */
    collectingCoin() {
        this.coins += 20;
        if (this.coins > 100) {
            this.coins = 100;
        }
    }

    /**
     * Updates energy and saves the time when character got hit
     */
    hit() {
        if (!this.isHurt()) {
            this.energy -= 20;
            this.lastHit = new Date().getTime();
        }
        if (this.energy < 0) {
            this.energy = 0;
        }
    }

    /**
     * Removes the character from screen
     */
    removeCharacter() {
        this.img = new Image();
        this.y = 500;
    }


    /**
     * Animates the character
     */
    animate() {
        this.moveInterval = setStoppableInterval(() => {
            this.moveCharacter();
            this.updateCamaraPosition();
        }, 1000 / 25);
        this.animationInterval = setStoppableInterval(() => {
            this.updateCharacterState();
        }, 1000 / 10);
    }

    /**
     * Handles movement of the Character 
     */
    moveCharacter() {
        walking_sound.pause();
        if (this.world.keyboard.RIGHT && this.x <= this.world.level.level_end_x) {
            this.otherDirection = false;
            this.moveRight();
            walking_sound.play();
        }
        if (this.world.keyboard.LEFT && this.x >= -1040) {
            this.otherDirection = true;
            this.moveLeft();
            walking_sound.play();
        }
        if ((this.world.keyboard.SPACE || this.world.keyboard.UP) && !this.isAboveGround()) {
            this.jump();
        }
    }

    /**
     * Updates camara Position according to position of character
     */
    updateCamaraPosition() {
        this.world.camera_x = - this.x + 200;
    }

    /**
     * Updates character animation according to its state
     */
    updateCharacterState() {
        if (this.isHurt()) {
            this.playAnimation(this.IMAGES_HURT);
        }
        else if (this.isAboveGround()) {
            this.playAnimation(this.IMAGES_JUMPING);
        } else {
            if (this.world.keyboard.RIGHT || this.world.keyboard.LEFT) {
                this.playAnimation(this.IMAGES_WALKING);
            } else {
                this.playAnimation(this.IMAGES_IDLE);
            }
        }
    }

}