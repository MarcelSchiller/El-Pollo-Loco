class Cactus extends MoveableObject {
    height = 180;
    width = 120;
    y = 250;
    offset = {
        top: 45,
        left: 16,
        right: 16,
        bottom: 8
    }

    IMAGE = [
        'img/3_enemies_chicken/cactus/cactus.png'
    ]

    constructor(x){
        super().loadImage('../img/3_enemies_chicken/chicken_normal/1_walk/1_w.png');
        this.loadImages(this.IMAGE);
        this.x = x + Math.random() * 500;
        this.playAnimation(this.IMAGE);
    }

    /**
     * Lets cactus shrink after a hit
     */
    die(){
        this.height -= 40;
        this.y += 40;
    }
}