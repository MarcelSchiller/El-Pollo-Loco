class BackgroundObject extends MoveableObject {
    height = 480;
    width = 721;

    constructor(imagePath, x,){
        super().loadImage(imagePath);
        this.y = 480 - this.height;
        this.x = x;
    }
}