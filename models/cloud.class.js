class Cloud extends MoveableObject {
    width = 500;
    height = 300;
    y = 25;
    speed = 0.1;


    constructor(x) {
        super().loadImage('../img/5_background/layers/4_clouds/1.png')

        this.x = x;
        this.animate();

    }

    /**
     * Animates clouds
     */
    animate() {
        setInterval(() => {
            this.moveLeft();
        }, 1000 / 60);
    }
}
