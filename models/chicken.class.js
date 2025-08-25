class Chicken extends MoveableObject {
    height = 80;
    width = 80;
    y = 350;
    offset = {
        top: 20,
        left: 8,
        right: 8,
        bottom: 8
    }
    

    IMAGES_WALKING = [
        '../img/3_enemies_chicken/chicken_normal/1_walk/1_w.png',
        '../img/3_enemies_chicken/chicken_normal/1_walk/2_w.png',
        '../img/3_enemies_chicken/chicken_normal/1_walk/3_w.png'
    ];

    IMAGES_DEAD =[
        'img/3_enemies_chicken/chicken_normal/2_dead/dead.png'
    ]

    constructor() {
        super().loadImage('../img/3_enemies_chicken/chicken_normal/1_walk/1_w.png');
        this.loadImages(this.IMAGES_WALKING);
        this.loadImages(this.IMAGES_DEAD);

        this.x = 1000 + Math.random() * 3000;
        this.speed = 0.5 + Math.random() * 3;
        this.animate();
    }

    /**
     * Handles animation and movement of chicken
     */
    animate() {
        this.movementInterval = setInterval(() => {
            this.moveLeft();
        }, 1000 / 60);
        this.animationInterval = setInterval(() => {
            this.playAnimation(this.IMAGES_WALKING);
        }, 200);
    }

    /**
     * Stops animation an movement of chicken
     */
    stopAnimation(){
        clearInterval(this.animationInterval);
        clearInterval(this.movementInterval);
    }

    /**
     *  Handles death of chicken
     */
    die(){
        chicken_sound.play();
        this.stopAnimation();
        this.enemyIsDead = true;
        this.playAnimation(this.IMAGES_DEAD);
        this.enemyDeadAnimation();
    }

}