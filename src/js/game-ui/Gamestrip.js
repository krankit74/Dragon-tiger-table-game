import { GameOptions } from "../config/Constant"

export default class Gamestrip {
    constructor(scene) {
        this.scene = scene
    }

    create() {

        this.ur_bet_container = this.scene.add.container(0, 100)
        const betstatusApperence = {
            fontSize: '70px',
            fontStyle: 'bold',
            color: '#ffffff',
            align: 'center'
        }
        this.bcg_strip1 = this.scene.add.image(960, 100, "spritesheet", "table-name-bg.png")
        this.text1 = this.scene.add.text(750, 74, "text", betstatusApperence)
        this.win_strip = this.scene.add.image(960, 100, "win-strip").setVisible(false)
        this.loss_strip = this.scene.add.image(960, 100, "loss-strip").setVisible(false)


        this.ur_bet_container.add([
            this.bcg_strip1,
            this.text1,

        ]).setVisible(false)
        //method 14 ideal state

        this.method14_img = this.scene.add.image(960, 540, "spritesheet", "method14.png").setVisible(false)



    }

    movetheStrips(strip_text) {
        this.ur_bet_container.setVisible(true)
        this.ur_bet_container.list[1].setText(strip_text)
        this.scene.tweens.add({
            targets: this.ur_bet_container,
            y: 400,
            duration: 1500,
            ease: "Power2",
            onComplete: () => {
                this.ur_bet_container.setPosition(0, 100)
                this.ur_bet_container.setVisible(false)
            }
        })
    }
   updateWinLossStrips(FloaterAmt) {
    if (FloaterAmt > 0) {
        this.bcg_strip1.setTexture("win-strip");
        this.movetheStrips(`You Win ${FloaterAmt}`);
    } else {
        this.bcg_strip1.setTexture("loss-strip");
        this.movetheStrips(`You Lose ${FloaterAmt}`);
    }
}

    updateStrips(GameStates) {
        console.log("gamestates", GameStates);
        if (GameStates == 'INIT') {
            this.bcg_strip1.setTexture("spritesheet", "table-name-bg.png");
            this.movetheStrips("Place Your Bet")
        }
        else if (GameStates == 'Bet Close') {
            this.bcg_strip1.setTexture("spritesheet", "table-name-bg.png");
            this.movetheStrips("Bet Close")
        }

    }

    updateMarketStrips(PlayerName) {
           if(PlayerName ==  "Tiger") {
            this.bcg_strip1.setTexture("spritesheet", "table-name-bg.png");
            this.movetheStrips("Tiger Won")
           }
           else if(PlayerName == "Dragon") {
               this.bcg_strip1.setTexture("spritesheet", "table-name-bg.png");
            this.movetheStrips("Dragon Won")
           }
    }


    updateGameState() {
        this.method14_img.setVisible(true)
        this.scene.time.delayedCall(
            3 * 1000,
            () => {
                if (GameOptions.backurl == "https://www.google.com/") {
                    parent.postMessage("back", "*");
                } else {
                    window.location.href = GameOptions.backurl;
                }
            },
            [],
            this,
        );
    }
}