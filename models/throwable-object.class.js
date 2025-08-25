class ThrowableObject extends MoveableObject {
    bottleSplash;
    IMAGES_BOTTLE = [
        'img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/2_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/3_bottle_rotation.png',
        'img/6_salsa_bottle/bottle_rotation/4_bottle_rotation.png'
    ]

    IMAGES_SPLASH = [
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/1_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/2_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/3_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/4_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/5_bottle_splash.png',
        'img/6_salsa_bottle/bottle_rotation/bottle_splash/6_bottle_splash.png',

    ]

    constructor(x, y, character, world) {
        super().loadImage('img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png');
        this.loadImages(this.IMAGES_BOTTLE);
        this.loadImages(this.IMAGES_SPLASH);
        this.bottleSplash = false;
        this.x = x;
        this.y = y;
        this.width = 60;
        this.height = 72;
        this.character = character;
        this.world = world;
        this.throw();
        this.animate();
    }

    /**
     * Handles object beeing thrown
     */
    throw() {
        this.speedY = 15;
        this.applyGravity();
        throw_sound.play();
        this.setThrowSpeed();
    }

    /**
     * Updates speed of bottle according to speed and direction of character
     */
    setThrowSpeed() {
        if (this.character.otherDirection) {
            if (this.world.keyboard.LEFT) { this.speedX = -15; }
            else this.speedX = -8;
        } else {
            if (this.world.keyboard.RIGHT) { this.speedX = 15; }
            else this.speedX = 8;
        }
        setStoppableInterval(() => { this.x += this.speedX; }, 25);
    }

    /**
     * Animates thrown bottle
     */
    animate() {
        setStoppableInterval(() => { 
                if (!this.bottleSplash) {
                    this.playAnimation(this.IMAGES_BOTTLE); 
                } else {
                    this.playAnimation(this.IMAGES_SPLASH);
                }
                }, 100);
    }
}