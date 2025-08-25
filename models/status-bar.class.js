class Statusbar extends DrawableObject{

    setPercentage(percentage) {
        this.percentage = percentage;
        let path = this.IMAGES[this.imageIndex()];
        this.img = this.imageCache[path];
    }

    /**
     * Checks value of percentage
     * @returns {number} - Returns according number 0-5
     */
    imageIndex() {
        if (this.percentage == 100) {
            return 5;
        }
        else if (this.percentage >= 80) {
            return 4;
        }
        else if (this.percentage >= 60) {
            return 3;
        }
        else if (this.percentage >= 40) {
            return 2;
        }
        else if (this.percentage >= 20) {
            return 1;
        }
        else {
            return 0;
        }
    }
}