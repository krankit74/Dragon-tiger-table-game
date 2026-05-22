export default class Cards {
    constructor(scene) {
        this.scene = scene;

        this.cardPosition = [
            [766, 421],
            [1156, 421]
        ];

        this.cardImg = [];
    }

    create() {

        this.card_collector = this.scene.add.container(0, 0);

        this.back_card = this.scene.add.image(2000, 90, "spritesheet", "card_back.png").setScale(0.4);

        for (let i = 0; i < this.cardPosition.length; i++) {

            let card = this.scene.add.image(this.cardPosition[i][0], this.cardPosition[i][1], "cardsheets", "1002.png" )
                .setScale(0.4)
                .setVisible(false);
            this.cardImg.push(card);
            this.card_collector.add(card);
        }
    }

    updateCard(data) {

        console.log("data for cards", data);

        this.cardImg[0].setTexture(
            "cardsheets",
            data[0].CardCode + ".png"
        );

        this.cardImg[1].setTexture(
            "cardsheets",
            data[1].CardCode + ".png"
        );

        this.cardImg[0].setVisible(false);
        this.cardImg[1].setVisible(false);

        this.scene.tweens.add({
            targets: this.back_card,
            x: this.cardPosition[0][0],
            y: this.cardPosition[0][1],
            duration: 1000,
            ease: 'Sine.easeOut',

            onComplete: () => {

                this.cardImg[0].setVisible(true);

                this.back_card.setPosition(2000, 90);

                this.scene.tweens.add({
                    targets: this.back_card,
                    x: this.cardPosition[1][0],
                    y: this.cardPosition[1][1],
                    duration: 1000,
                    ease: 'Sine.easeOut',

                    onComplete: () => {

                        this.cardImg[1].setVisible(true);

                        this.back_card.setPosition(2000, 90);
                    }
                });
            }
        });
    }
}