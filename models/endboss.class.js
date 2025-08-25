class Endboss extends MoveableObject {

    height = 400;
    width = 400;
    y = 50;
    energy = 3;
    offset = {
        top: 40,
        left: 20,
        right: 20,
        bottom: 12
    }

    IMAGES_WALKING = [
        '../img/4_enemie_boss_chicken/2_alert/G5.png',
        '../img/4_enemie_boss_chicken/2_alert/G6.png',
        '../img/4_enemie_boss_chicken/2_alert/G7.png',
        '../img/4_enemie_boss_chicken/2_alert/G8.png',
        '../img/4_enemie_boss_chicken/2_alert/G9.png',
        '../img/4_enemie_boss_chicken/2_alert/G10.png',
        '../img/4_enemie_boss_chicken/2_alert/G11.png',
        '../img/4_enemie_boss_chicken/2_alert/G12.png'

    ];

    IMAGES_HURT = [
        'img/4_enemie_boss_chicken/4_hurt/G21.png',
        'img/4_enemie_boss_chicken/4_hurt/G22.png',
        'img/4_enemie_boss_chicken/4_hurt/G23.png'
    ]

    IMAGES_DEAD = [
        'img/4_enemie_boss_chicken/4_hurt/G21.png',
        'img/4_enemie_boss_chicken/4_hurt/G22.png',
        'img/4_enemie_boss_chicken/4_hurt/G23.png',
        'img/4_enemie_boss_chicken/5_dead/G24.png',
        'img/4_enemie_boss_chicken/5_dead/G25.png',
        'img/4_enemie_boss_chicken/5_dead/G26.png'

    ]

 

    constructor() {
        super().loadImage('../img/4_enemie_boss_chicken/2_alert/G5.png')
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_HURT);
        this.loadImages(this.IMAGES_DEAD);
        this.x = 1900;
        this.animate();
    }


    /**
     * Animates Endboss according to its state
     */
    animate() {
        this.animationInterval = setStoppableInterval(() => {
            if (this.isHurt()) {
                this.playAnimation(this.IMAGES_HURT);
            }
            else
                this.playAnimation(this.IMAGES_WALKING);
        }, 200);
    }

    /**
     * Stops animation by clearing the interval
     */
    stopAnimation() {
        clearInterval(this.animationInterval);
    }

    /**
     * Handles endboss beeing hurt
     */
    hurt() {
        this.energy -= 1;
        this.lastHit = new Date().getTime();
        chicken_sound.play();

        if (this.isDead()) {
            this.die();
        }
    }

    /**
     * Handles dead of endboss
     */
    die() {
        this.stopAnimation();
        this.enemyIsDead = true;
        setStoppableInterval(() => {
            this.playAnimation(this.IMAGES_DEAD);
            this.y += 15;
        }, 50);
    }
}