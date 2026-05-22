import Phaser from "phaser";


export class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: "PreloadScene" });
  }

  preload() {
    this.loadImages();
  }

  create() {

    this.scene.start("GameScene");
  }

  loadImages() {
    this.load.image("loader-bg", "assets/images/1-day-dragon-tiger-Loader.jpg")
   
    //  this.load.spritesheet('loader-gif', 'assets/images/New_Loader_GIF.gif', { 
    //     frameWidth: 100, 
    //     frameHeight: 100 
    // });
    this.load.multiatlas("spritesheet", "assets/sprite/1_Day_Dragon_Tiger_SpriteSheet.json")
    this.load.multiatlas("avatar_circle", "assets/avatar_circle/Avtar.json")
    this.load.image("coin-pic", "assets/images/coin.png")
    //  this.load.image("trial-img", "assets/1-day-dragon-tiger.jpg")
    this.load.image("home-icon", "assets/images/exit/table_home_icon.png")
    this.load.image("home-bg", "assets/images/exit/home bg.png")
    this.load.image("home-cancel", "assets/images/exit/red_bttn.png")
    this.load.image("home-ok", "assets/images/exit/green_bttn.png")
    this.load.image("cross-btn", "assets/images/exit/cross.png")
    this.load.image("yellow-btn", "assets/images/exit/yellow_bttn.png")
    this.load.spine("connection-loss", "assets/sprite/connection/skeleton.json", "assets/sprite/connection/skeleton.atlas")

    this.load.multiatlas("cardsheets", "assets/sprite/cards/Cards_Sprite_Sheet.json")

    this.load.image("win-strip", "assets/images/win.png")
    this.load.image("loss-strip", "assets/images/loss.png")

    this.load.multiatlas(
      "currency_list",
      "https://ik.imagekit.io/iyafbeire/currency%20list/currency%20list.json",
    );

    this.load.start();
  }
}
