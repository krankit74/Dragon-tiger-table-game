export default class Tutorial {
    constructor(scene) {
        this.scene = scene
        this.clickno = 1;
    }

    create() {
        this.skipApperence = {
            fontFamily: 'TiroDevanagari',
            color: '#010915',
            fontSize: '30px',
            align: 'left'
        }
        this.nextApperence = {
            ...this.skipApperence,
            fontStyle: 'bold',
            color: '#FFFFFF',
            align: 'center'

        }
        this.tutorial_mask = this.scene.add.image(960, 540, "spritesheet", "Mask.png").setInteractive().setVisible(false)
        this.tutorial_container = this.scene.add.container(950, 540).setVisible(false)
        this.tutorial_img = this.scene.add.image(1880, 526, "spritesheet", "how_to_play.png").setInteractive({ useHandCursor: true });
        this.bet_amount_img = this.scene.add.image(970, 827, "spritesheet", "choose_bet_amount.png").setVisible(false)



        //scene1


        this.popup_bg = this.scene.add.image(0, 0, "spritesheet", "popup_bg.png")

        this.skip_text = this.scene.add.text(-330, -55, "Skip", this.skipApperence).setInteractive({ useHandCursor: true })
        this.next_button = this.scene.add.image(260, -40, "spritesheet", "next_bttn.png").setInteractive({ useHandCursor: true })
        this.next_text = this.scene.add.text(260, -40, "Next", this.nextApperence).setOrigin(0.5)
        this.text_t1 = this.scene.add.text(-330, 10, "Let's begin the journey", this.skipApperence)

        this.down_arrow = this.scene.add.image(0, 105, "spritesheet", "popup_bg_arrow.png").setVisible(false)
        this.back_text = this.scene.add.text(96, -55, "Back", this.skipApperence).setInteractive({ useHandCursor: true }).setVisible(false)

        this.tutorial_container.add([
            this.popup_bg,
            this.skip_text,
            this.next_button,
            this.next_text,
            this.text_t1,
            this.down_arrow,
            this.back_text


        ])

        this.skip_text.on("pointerdown", () => {
            this.tutorial_container.setVisible(false);
            this.tutorial_mask.setVisible(false);
            this.bet_amount_img.setVisible(false);
            this.tutorial_container.list[5].setVisible(false)
            this.tutorial_container.list[6].setVisible(false)
        })

        this.tutorial_img.on("pointerdown", () => {
            this.tutorial_container.setVisible(true)
            this.tutorial_mask.setVisible(true)
        })


        this.back_text.on("pointerdown", () => {
            this.clickno--;
            if (this.clickno > 0) {

                this.updatetourdata(this.clickno)
            }
        })


        this.next_button.on("pointerdown", () => {
            this.clickno++;
            if (this.clickno > 0 && this.clickno < 7) {

                this.updatetourdata(this.clickno)
            }
        })


    }

    updatetourdata(i) {

        console.log("clicked on ", i);
        if (i == 1) {
            this.bet_amount_img.setVisible(false);
            this.tutorial_container.setPosition(950, 540);
            this.tutorial_container.list[5].setVisible(false)
        }
        else if (i == 2) {



            this.bet_amount_img.setVisible(true)
            this.tutorial_container.setPosition(950, 740)
            this.tutorial_container.list[5].setVisible(true)
            this.tutorial_container.list[6].setVisible(true)
            this.bet_amount_img.setTexture("spritesheet", "choose_bet_amount.png").setPosition(970, 827)
        }
        else if (i == 3) {


            this.tutorial_container.setPosition(950, 200)
            this.bet_amount_img.setTexture("spritesheet", "choose_your_market.png").setPosition(960, 550)
            this.tutorial_container.list[5].setPosition(7, 101).setAngle(0)

        }
        else if (i == 4) {


            this.tutorial_container.setPosition(1550, 600)
            this.bet_amount_img.setTexture("spritesheet", "view_history.png").setPosition(1880, 310)
            this.tutorial_container.list[5].setPosition(329, -104).setAngle(180)

        }
        else if (i == 5) {


            this.tutorial_container.setPosition(380, 870)
            this.tutorial_container.list[5].setPosition(-315, 105).setAngle(0)
            this.bet_amount_img.setTexture("spritesheet", "tap_menu.png").setPosition(70, 1037)
            this.finish_text.setText("Next", this.nextApperence).setInteractive({ useHandCursor: true })
            this.skip_text.setVisible(true)
        }
        else if (i == 6) {


            this.tutorial_container.setPosition(1550, 675)
            this.tutorial_container.list[5].setPosition(330, -100).setAngle(180);
            this.bet_amount_img.setTexture("spritesheet", "how_to_play.png").setPosition(1880, 526)

            this.skip_text.setVisible(false)
            this.finish_text = this.next_text.setText("Finish", this.nextApperence).setInteractive({ useHandCursor: true }).on("pointerdown", () => {
                this.tutorial_container.setPosition(950, 540)
                this.tutorial_container.setVisible(false)
                this.tutorial_mask.setVisible(false)
                this.bet_amount_img.setVisible(false)
            })




        }


    }

    updatetutorial(tourInfo) {
        console.log("tourdata", tourInfo);
        this.tutorial_container.list[6].setText(tourInfo.back)
        // this.finish_text.setText(tourInfo.finish)
        this.tutorial_container.list[3].setText(tourInfo.next)
        this.tutorial_container.list[1].setText(tourInfo.skip)
        this.tutorial_container.list[4].setText(tourInfo.step1)

        this.skipApperence.color = tourInfo.color
        this.skipApperence.fontFamily = tourInfo.fontFamily
        this.skipApperence.fontSize = tourInfo.fontSize
        this.skipApperence.align = tourInfo.align
        
    }
}