function newLevel() {
    const level1 = new Level(
        [
            new Chicken(),
            new Chicken(),
            new Chicken(),
            new Chicken(),
            new Chicken(),
            new Chicken(),
            new Chicken(),
            new Chicken(),
            new Cactus(200),
            new Cactus(700),
            new Cactus(1300),
            new Cactus(1400),
            new Endboss()
        ],
        [
            new Cloud(0),
            new Cloud(1000),
            new Cloud(1500),
            new Cloud(2000),
            new Cloud(2500)
        ],
        [
            new BackgroundObject('img/5_background/layers/air.png', -1440),
            new BackgroundObject('img/5_background/layers/3_third_layer/1.png', -1440),
            new BackgroundObject('img/5_background/layers/2_second_layer/1.png', -1440),
            new BackgroundObject('img/5_background/layers/1_first_layer/1.png', -1440),
            new BackgroundObject('img/5_background/layers/air.png', -720),
            new BackgroundObject('img/5_background/layers/3_third_layer/2.png', -720),
            new BackgroundObject('img/5_background/layers/2_second_layer/2.png', -720),
            new BackgroundObject('img/5_background/layers/1_first_layer/2.png', -720),

            new BackgroundObject('img/5_background/layers/air.png', 0),
            new BackgroundObject('img/5_background/layers/3_third_layer/1.png', 0),
            new BackgroundObject('img/5_background/layers/2_second_layer/1.png', 0),
            new BackgroundObject('img/5_background/layers/1_first_layer/1.png', 0),
            new BackgroundObject('img/5_background/layers/air.png', 720),
            new BackgroundObject('img/5_background/layers/3_third_layer/2.png', 720),
            new BackgroundObject('img/5_background/layers/2_second_layer/2.png', 720),
            new BackgroundObject('img/5_background/layers/1_first_layer/2.png', 720),

            new BackgroundObject('img/5_background/layers/air.png', 1440),
            new BackgroundObject('img/5_background/layers/3_third_layer/1.png', 1440),
            new BackgroundObject('img/5_background/layers/2_second_layer/1.png', 1440),
            new BackgroundObject('img/5_background/layers/1_first_layer/1.png', 1440),
            new BackgroundObject('img/5_background/layers/air.png', 2160),
            new BackgroundObject('img/5_background/layers/3_third_layer/2.png', 2160),
            new BackgroundObject('img/5_background/layers/2_second_layer/2.png', 2160),
            new BackgroundObject('img/5_background/layers/1_first_layer/2.png', 2160)
        ],

        [
            new Coin(300, 150),
            new Coin(400, 50),
            new Coin(500, 150),
            new Coin(1500, 150),
            new Coin(1300, 50),

            new Bottle(-1040, 360),
            new Bottle(-1020, 360),
            new Bottle(-1000, 360),
            new Bottle(-980, 360),
            new Bottle(-960, 360),

            new Bottle(300, 360),
            new Bottle(500, 360),
            new Bottle(700, 360),
            new Bottle(100, 360),
            new Bottle(1000, 360),
        ]
    );

    return level1;
}


