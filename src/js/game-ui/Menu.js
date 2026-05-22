export default class Menu {
    constructor(scene) {
        this.scene = scene
        console.log("this scens for checking", this.scene);
        this.paytable_data = []

    }

    create() {
        const TextApperence = {
            fontFamily: 'Arial',
            fontSize: '30px',
            fontStyle: 'bold',
            color: '#d79a49',
        }
        
        const ActiveTextAppearance = {
            ...TextApperence,
            color: '#fbebd0'
        };

        // code of Menu
        this.menu_container = this.scene.add.container().setVisible(false);

        this.menu_png = this.scene.add.image(70, 1039, "spritesheet", "menu.png").setInteractive({ useHandCursor: true }).on("pointerdown", () => {
            this.menu_container.setVisible(true);
            this.options_container.setVisible(true);
        });



        //child container 1
        this.options_container = this.scene.add.container().setVisible(false);


        this.header1 = this.scene.add.text(897, 220, "Options", ActiveTextAppearance)
        this.musicButton = this.scene.add.text(836, 434, "Music", ActiveTextAppearance)
        this.musicOn = this.scene.add.image(1130, 450, "spritesheet", "on.png").setInteractive({ useHandCursor: true })
        this.soundText = this.scene.add.text(830, 585, "Sound", ActiveTextAppearance)
        this.soundOn = this.scene.add.image(1130, 600, "spritesheet", "on.png").setInteractive({ useHandCursor: true })

        this.options_container.add([
            this.header1,
            this.musicButton,
            this.musicOn,
            this.soundText,
            this.soundOn
        ])

        //child container2
        this.paytable_container = this.scene.add.container().setVisible(false);



        this.header2 = this.scene.add.text(897, 220, "Paytable", ActiveTextAppearance)
        this.paytable_names = ['Dragon Even', 'Dragon Odd', 'D.Club', 'D.Heart', 'D.Dimond', 'D.Spade', 'Pair', 'Tiger Even', 'Tiger Odd', 'T.Club', 'T.Heart', 'T.Dimond', 'T.spade', 'Dragon', 'Tiger']
        this.paytable_numbers = ['1:2.1', '1:1.79', '1:3.79', '1:3.79', '1:3.79', '1:3.79', '1:2', '1:2.1', '1:1.79', '1:3.79', '1:3.79', '1:3.79', '1:3.79', '1:1.98', '1:1.98']
        let gapx = 0;
        let gapy = 0;
        let initailpos = 550;
        for (let i = 0; i < this.paytable_names.length; i++) {
            this.paytable_data.push(this.scene.add.text(initailpos, 330 + gapy, this.paytable_names[i] + " :- " + this.paytable_numbers[i], ActiveTextAppearance))
            gapy += 60;
            if (i == 7) {
                gapy = 0;
                initailpos = 1080;
            }
        }

        this.paytable_container.add([
            this.header2,
            ...this.paytable_data
        ])

        //child container3
        this.rules_container = this.scene.add.container().setVisible(false);


        this.header3 = this.scene.add.text(897, 220, "Rules", ActiveTextAppearance)
        this.rules_data = this.scene.add.image(960, 520, "spritesheet", "1-day-dragon-tiger1.png")
        this.rules_data_pic = this.scene.add.image(960, 785, "spritesheet", "1-day-dragon-tiger2.png").setScale(0.6);

        this.rules_container.add([
            this.header3,
            this.rules_data,
            this.rules_data_pic

        ])

        // this.active_button = this.scene.add.image(960, 168, "spritesheet", "active_button.png")
        this.popup_png = this.scene.add.image(960, 540, "spritesheet", "popup.png")

        this.mainHeader1 = this.scene.add.text(694, 156, "OPTIONS", ActiveTextAppearance)
        this.normal_button1 = this.scene.add.image(760, 168, "spritesheet", "active_button.png").setInteractive({ useHandCursor: true }).on("pointerdown", () => {
            this.options_container.setVisible(true);
            this.paytable_container.setVisible(false);
            this.rules_container.setVisible(false);
            // this.active_button.setPosition(760, 168);
            this.normal_button1.setFrame("active_button.png")
            this.normal_button2.setFrame("normal_button.png")
            this.normal_button3.setFrame("normal_button.png")

            this.mainHeader1.setColor('#000000')
            this.mainHeader2.setColor('#d79a49')
            this.mainHeader3.setColor('#d79a49')

        });

        this.mainHeader2 = this.scene.add.text(883, 156, "PAYTABLE", TextApperence)
        this.normal_button2 = this.scene.add.image(960, 168, "spritesheet", "normal_button.png").setInteractive({ useHandCursor: true }).on("pointerdown", () => {
            this.options_container.setVisible(false);
            this.paytable_container.setVisible(true);
            this.rules_container.setVisible(false);
            // this.active_button.setPosition(960, 168);
            this.normal_button2.setFrame("active_button.png")
            this.normal_button1.setFrame("normal_button.png")
            this.normal_button3.setFrame("normal_button.png")

            this.mainHeader1.setColor('#d79a49')
            this.mainHeader2.setColor('#000000')
            this.mainHeader3.setColor('#d79a49')

        });

        this.mainHeader3 = this.scene.add.text(1112, 156, "RULES", TextApperence)
        this.normal_button3 = this.scene.add.image(1160, 168, "spritesheet", "normal_button.png").setInteractive({ useHandCursor: true }).on("pointerdown", () => {
            this.options_container.setVisible(false);
            this.paytable_container.setVisible(false);
            this.rules_container.setVisible(true);
            // this.active_button.setPosition(1160, 168);
            this.normal_button3.setFrame("active_button.png")
            this.normal_button2.setFrame("normal_button.png")
            this.normal_button1.setFrame("normal_button.png")

            this.mainHeader1.setColor('#d79a49')
            this.mainHeader2.setColor('#d79a49')
            this.mainHeader3.setColor('#000000')

        });

        this.closed_button = this.scene.add.image(960, 885, "spritesheet", "close_button.png").setInteractive({ useHandCursor: true }).on("pointerdown", () => {
            this.options_container.setVisible(false);
            this.paytable_container.setVisible(false);
            this.rules_container.setVisible(false);
            this.menu_container.setVisible(false);

        });


        this.menu_container.add([
            this.popup_png,
            this.normal_button1,
            //   this.active_button,
            this.mainHeader1,
            this.normal_button2,
            this.mainHeader2,
            this.normal_button3,
            this.mainHeader3,
            this.closed_button

        ])


        


    }
}