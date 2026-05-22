export default class GameHistory {
    constructor(scene) {
        console.log("scene", scene);
        this.scene = scene;
        this.historyIcon = [];
    }

    create() {
        this.trans = this.scene.add.image(960, 540, "spritesheet", "trans.png").setInteractive().setVisible(false)

        this.gameHistoy_container = this.scene.add.container().setVisible(false)

        const TextApperence = {
            fontFamily: 'Arial',
            fontSize: '30px',
            fontStyle: 'bold',
            color: '#fbebd0',
        }

        const ActiveTextAppearance = {
            ...TextApperence,
            color: '#d69a48'
        };

        const HistoryText = {
            ...TextApperence,
            color: '#bcbcbc'
        }
        let gapy = 0;
        for (let i = 0; i < 6; i++) {
            this.historyIcon.push(this.scene.add.image(1880, 170 + gapy, "spritesheet", "T-Icon.png").setInteractive({ useHandCursor: true }).on("pointerdown", () => {
                this.gameHistoy_container.setVisible(true)
                this.trans.setVisible(true)
            }))
            gapy += 56;
        }

        this.side_popup = this.scene.add.image(960, 540, "spritesheet", "side-popup1.png")
        this.firstText = this.scene.add.text(450, 195, "Round Id-", TextApperence);
        this.secondText = this.scene.add.text(592, 195, "1 Day Dragon Tiger Result 0", ActiveTextAppearance)
        this.winner_box = this.scene.add.image(825, 330, "spritesheet", "winner-btn.png").setScale(0.7, 1.0)
        this.winner_text_top = this.scene.add.text(776, 310, "Winner", TextApperence)

        this.dragon = this.scene.add.image(830, 375, "spritesheet", "dragon.png")
        this.tiger = this.scene.add.image(1100, 375, "spritesheet", "tiger.png")

        this.card1 = this.scene.add.image(827, 460, "cardsheets", "1001.png").setScale(0.45)
        this.card2 = this.scene.add.image(1097, 460, "cardsheets", "1001.png").setScale(0.45)

        this.winner_text = this.scene.add.text(905, 660, "Winner", HistoryText).setOrigin(0.5)
        this.pair_text = this.scene.add.text(935, 698, "Pair", HistoryText).setOrigin(0.5)
        this.even_text = this.scene.add.text(832, 736, "Odd/Even", HistoryText).setOrigin(0.5)
        this.suit_text = this.scene.add.text(805, 774, "Suit", HistoryText).setOrigin(0.5)

        this.winner_data = this.scene.add.text(1014, 660, "Dragon", TextApperence).setOrigin(0.5)
        this.pair_data = this.scene.add.text(993, 698, "No", TextApperence).setOrigin(0.5)
        this.odd_even_data = this.scene.add.text(1032, 736, "D : Odd | T : Odd", TextApperence).setOrigin(0.5)
        this.suit_data = this.scene.add.text(1015, 774, "D : Spades | T : Hearts", TextApperence).setOrigin(0.5)


        this.close_btn = this.scene.add.image(960, 900, "spritesheet", "close_button.png").setInteractive({ useHandCursor: true }).on("pointerdown", () => {
            this.gameHistoy_container.setVisible(false);
            this.trans.setVisible(false)
        })

        this.gameHistoy_container.add([
            this.side_popup,
            this.firstText,
            this.secondText,
            this.winner_box,
            this.winner_text_top,
            this.dragon,
            this.tiger,
            this.card1,
            this.card2,
            this.winner_text,
            this.pair_text,
            this.even_text,
            this.suit_text,
            this.winner_data,
            this.pair_data,
            this.odd_even_data,
            this.suit_data,
            this.close_btn

        ])
    }

    updateGameHistory(gameHistory) {

        console.log("gamehistroy", gameHistory);

        for (let i = 0; i < this.historyIcon.length; i++) {
            if (gameHistory[i].winner[0].PlayerName === "Dragon") {
                this.historyIcon[i].setTexture("spritesheet", "D-Icon.png")

                // this.odd_even_data.setText("  D " + " : " + gameHistory[i].winner[1].PlayerName + " |" + " T " + " : " + gameHistory[i].winner[2].PlayerName)
                // this.suit_data.setText("  D " + " : " + gameHistory[i].winner[3].PlayerName + " | " + " T " + " : " + gameHistory[i].winner[4].PlayerName)
                // this.winner_data.setText('Dragon');
                // this.winner_box.setPosition(825, 330)
                // this.winner_text_top.setPosition(776, 310)


            } else {
                this.historyIcon[i].setTexture("spritesheet", "T-Icon.png")

                // this.odd_even_data.setText("  D " + " : " + gameHistory[i].winner[1].PlayerName + " |" + " T " + " : " + gameHistory[i].winner[2].PlayerName)
                // this.suit_data.setText("  D " + " : " + gameHistory[i].winner[3].PlayerName + " | " + " T " + " : " + gameHistory[i].winner[4].PlayerName)

                // this.winner_data.setText('Tiger');
                // this.winner_box.setPosition(1100, 330)
                // this.winner_text_top.setPosition(1050, 314)
            }

        }

        for (let i = 0; i < this.historyIcon.length; i++) {
            this.historyIcon[i].on("pointerdown", () => {
                this.secondText.setText("1 Day Dragon Tiger Result " + gameHistory[i].winner[0].roundid)

                this.card1.setFrame(gameHistory[i].CardDetails[0].Cards + ".png")
                this.card2.setFrame(gameHistory[i].CardDetails[1].Cards + ".png")



                if (gameHistory[i].winner[0].PlayerName === "Dragon") {

                    this.odd_even_data.setText("  D " + " : " + gameHistory[i].winner[1].PlayerName + " |" + " T " + " : " + gameHistory[i].winner[2].PlayerName)
                    this.suit_data.setText("  D " + " : " + gameHistory[i].winner[3].PlayerName + " | " + " T " + " : " + gameHistory[i].winner[4].PlayerName)

                    this.winner_data.setText('Dragon');
                    this.winner_box.setPosition(825, 330)
                    this.winner_text_top.setPosition(776, 310)


                } else if (gameHistory[i].winner[0].PlayerName === "Tiger") {

                    this.odd_even_data.setText("  D " + " : " + gameHistory[i].winner[1].PlayerName + " |" + " T " + " : " + gameHistory[i].winner[2].PlayerName)
                    this.suit_data.setText("  D " + " : " + gameHistory[i].winner[3].PlayerName + " | " + " T " + " : " + gameHistory[i].winner[4].PlayerName)

                    this.winner_data.setText('Tiger');
                    this.winner_box.setPosition(1100, 330)
                    this.winner_text_top.setPosition(1050, 314)
                }
            })
        }
    }

    update() { }
}