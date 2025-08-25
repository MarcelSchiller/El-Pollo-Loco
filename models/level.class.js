class Level {
    enemies;
    clouds;
    backgroundObjects;
    pickableObjects;
    level_end_x = 2300;


    constructor(enemies, clouds, backgroundObjects, pickableObjects){
        this.enemies = enemies;
        this.clouds = clouds;
        this.backgroundObjects = backgroundObjects;
        this.pickableObjects = pickableObjects;
    }
}