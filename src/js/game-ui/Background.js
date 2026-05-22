import { GameOptions } from "../config/Constant";

export default class Background {
  constructor(scene) {
    console.log("scene", scene);

    this.scene = scene;

  }




  create() {

    // this.scene.add.image(960, 540, "loader-bg")

    this.scene.add.image(960, 540, "spritesheet", "1.jpg");


    const topTextApperence = {
      fontFamily: 'Arial',
      fontSize: '30px',
      fontStyle: 'bold',
      color: '#fbebd0',
      align: 'center'
    }
    this.scene.add.text(90, 10, "32 Cards B", topTextApperence);

    //Round ID (different color)
    const roundTextAppearance = {
      ...topTextApperence,
      color: '#d79a49'
    };

    this.scene.add.text(270, 10, "(Round Id: ", roundTextAppearance);
    this.roundId = this.scene.add.text(438, 10, "0", roundTextAppearance);

    this.time_text = this.scene.add.text(44, 77, "0", {
      fontStyle: 'bold',
      fontSize: '55px',
      color: '#000000'
    })

    


  }

  updateRoundId(rouldId) {
    this.roundId.setText(rouldId + ")")
  }

  updateTimer(gametime) {
    GameOptions.betTime = gametime
    if (GameOptions.betTime > 0) {
      let time = setInterval(() => {
        this.time_text.setText(GameOptions.betTime);
        if (GameOptions.betTime <= 0) {
          clearInterval(time);
        }
        GameOptions.betTime--;
      }, 1000)
    }
    console.log("bettime", GameOptions.betTime);

  }

  

  connectionlossPopup() {
    this.network_img = this.scene.add.spine(960, 740, "connection-loss", "animation")
  }
connectionlossPopupHide() {
  if(this.network_img) {
    this.network_img.destroy();
  }
}
  update(dt) {

  }
}