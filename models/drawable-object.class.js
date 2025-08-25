class DrawableObject {
    x = -500;
    y = 300;
    height = 150;
    width = 100;
    img;
    imageCache = {};
    currentImage = 0;
    offset = {
        top: 8,
        left: 8,
        right: 8,
        bottom: 8
    }

    /**
     * Loads image from given path
     * @param {string} path - Path of the image
     */
    loadImage(path) {
        this.img = new Image();
        this.img.src = path;
    }

    /**
     * Loads multiple images from an array of paths.
     * @param {string[]} array - Array of image paths.
     */
    loadImages(array) {
        array.forEach((path) => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = img;
        });
    }

    /**
     * Draws the drawable object on the canvas context.
     * @param {CanvasRenderingContext2D} ctx - The canvas rendering context.
     */
    draw(ctx) {
        ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
        this.drawFrame(ctx);
    }


    /**
     * Draws a frame around the drawable object.
     * @param {CanvasRenderingContext2D} ctx - The canvas rendering context.
     */
    drawFrame(ctx) {
        if (this instanceof Character || this instanceof Chicken || this instanceof Endboss ||
            this instanceof Coin || this instanceof Bottle || this instanceof ThrowableObject || this instanceof Cactus) {
            ctx.beginPath();
            ctx.lineWidth = '2';
            ctx.strokeStyle = 'red';
            ctx.rect(
                this.x + this.offset.left,
                this.y + this.offset.top,
                this.width - (this.offset.right + this.offset.left),
                this.height - (this.offset.bottom + this.offset.top)
            );
            ctx.stroke();
        }
    }

    /**
     * Plays an animation for the object.
     * @param {string[]} images - Array of image paths for the animation.
     */
    playAnimation(images) {
        let i = this.currentImage % images.length;
        let path = images[i];
        this.img = this.imageCache[path];
        this.currentImage++;
    }

    /**
     * Checks if the object is colliding with another object.
     * @param {object} obj - The other object to check collision with.
     * @returns {boolean} True if the object is colliding with the other object, false otherwise.
     */
    isColliding(obj) {
        return (
            (this.x + this.width - this.offset.right) >= (obj.x + obj.offset.left) &&
            (this.x + this.offset.left) <= (obj.x + obj.width - obj.offset.right) &&
            (this.y + this.height - this.offset.bottom) >= (obj.y + obj.offset.top) &&
            (this.y + this.offset.top) <= (obj.y + obj.height - obj.offset.bottom))
    }
}
