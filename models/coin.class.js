class Coin extends DrawableObject {

  IMAGES = [
    'img/8_coin/coin_1.png',
    'img/8_coin/coin_2.png'
  ]

  width = 150;
  height = 150;
  x = 250;
  y = 250;
  offset = {
    top: 50,
    left: 50,
    right: 50,
    bottom: 50
}

  constructor(x, y) {
    super().loadImage('img/8_coin/coin_1.png');
    this.loadImages(this.IMAGES);
    this.x = x;
    this.y = y;
    this.animate();
  }

  /**
   * Animates coins
   */
  animate() {
    setStoppableInterval(() => {
      this.playAnimation(this.IMAGES);
    }, 300);
  }
}