import { colors, convertToK, GameOptions} from "../config/Constant";

export default class CoinPannel {
    constructor(scene) {
        console.log("scene", scene);
        this.scene = scene;
        this.coin_img = []
        this.coinAmount = []

    }

    create() {

        const baseTextStyle = {
            fontFamily: 'venu-bold',
            fontSize: '30px',
            strokeThickness: 6,
        };

        // this.positionX = [];
        // this.positionY = [];

        // const amounts = ["100", "200", "500", "1K", "2K", "3K", "5K", "10K"];

        // LEFT PANEL
        let LeftX = [100, 210, 330, 460];
        let LeftY = [748, 815, 868, 912];

        this.hover_mask = this.scene.add.image(100, 748, "spritesheet", "hover_mask.png")

        for (let i = 0; i < 4; i++) {

            this.coin_img.push(this.scene.add.image(LeftX[i], LeftY[i], "spritesheet", "C" + (i + 1) + ".png").setInteractive({ useHandCursor: true }));
            // this.positionX.push(LeftX[i])
            // this.positionY.push(LeftY[i])

            this.coinAmount.push(this.scene.add.text(
                LeftX[i] - 24,
                LeftY[i] - 18,
                "000",
                {
                    ...baseTextStyle,
                    stroke: colors[i]
                }
            ));
        }

        // RIGHT PANEL

        let RightX = [1500, 1620, 1730, 1840];
        let RightY = [906, 863, 810, 744];

        for (let i = 0; i < 4; i++) {

    this.coin_img.push(this.scene.add.image(RightX[i], RightY[i], "spritesheet", "C" + (8 - i) + ".png").setInteractive({ useHandCursor: true }));
            // this.positionX.push(RightX[i]);
            // this.positionY.push(RightY[i]);

            this.coinAmount.push(this.scene.add.text(
                RightX[i] - 24,
                RightY[i] - 18,
                "000",
                {
                    ...baseTextStyle,
                    stroke: colors[i + 4]
                }
            ));
        }
        

            for (let i = 0; i < this.coin_img.length; i++) {
            this.coin_img[i].on("pointerdown", () => {
                this.hover_mask.setPosition(this.coin_img[i].x, this.coin_img[i].y)
                GameOptions.selectedCoinIndex = i
                console.log("selected coin", GameOptions.selectedCoinIndex);
            })

        }
        
        
    }

    
     updateCoins(integers) {
        for (let i = 0; i < integers.length; i++) {
            this.coinAmount[i].setText(convertToK(integers[i]))
        }

    }


    update(dt) { }
}