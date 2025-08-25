class Bottle extends DrawableObject {

    IMAGES = [
      'img/6_salsa_bottle/2_salsa_bottle_on_ground.png'
    ]

    
  
    width = 60;
    height = 72;
    offset = {
      top: 12,
      left: 16,
      right: 16,
      bottom: 8
  }
  
    constructor(x, y) {
      super().loadImage('img/6_salsa_bottle/2_salsa_bottle_on_ground.png');
      this.loadImages(this.IMAGES);
      this.x = x;
      this.y = y;
    }  
  }