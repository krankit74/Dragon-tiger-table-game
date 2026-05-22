export default class Homeicon {
    constructor (scene) {
        this.scene = scene;
    }
    create() {

          const TextApperence = {
            fontFamily: 'Arial',
            fontSize: '30px',
            fontStyle: 'bold',
            color: '#d79a49',
        }
        // code for home-icon button
        this.mask = this.scene.add.image(960, 540, "spritesheet", "trans.png").setInteractive().setVisible(false)
        
        this.home_icon = this.scene.add.image(1880, 100, "home-icon").setInteractive({ useHandCursor: true }).on("pointerdown", () => {
            this.home_icon_container.setVisible(true);
            this.home_icon_container.list[1].setText( "Are you sure.\n You want to exit the game?")
            this.home_icon_container.list[3].setVisible(true);
            this.home_icon_container.list[2].setPosition(820, 620)
            this.home_icon_container.list[1].setPosition(757, 470)
            this.home_icon_container.list[4].setVisible(false)
            this.mask.setVisible(true);
        })

        this.home_icon_container = this.scene.add.container().setVisible(false)

        this.home_bg = this.scene.add.image(960, 540, "home-bg")
        this.home_text = this.scene.add.text(757, 470, "Are you sure.\n You want to exit the game?", {
            ...TextApperence, color: '#fbebd0',
            align: 'center'
        })
        this.home_cancel = this.scene.add.image(820, 620, "home-cancel").setInteractive({ useHandCursor: true }).on("pointerdown", () => {
            this.home_icon_container.setVisible(false);
            this.mask.setVisible(false);
        })
        this.home_ok = this.scene.add.image(1100, 620, "home-ok").setInteractive({ useHandCursor: true})
        this.cross_btn = this.scene.add.image(1226, 430, "cross-btn").setVisible(false).setInteractive({ useHandCursor: true}).on("pointerdown", () => {
            this.home_icon_container.setVisible(false);
            this.mask.setVisible(false);
        })

        this.home_icon_container.add([
            this.home_bg,
            this.home_text,
            this.home_cancel,
            this.home_ok,
            this.cross_btn
            
        ]).setVisible(false)
    }

    updateConfirm(msg, pm) {
      console.log("pm data ", pm, msg);
      if(pm == 0) {
         this.home_icon.setVisible(false)
      }
      else if(pm == 1 ) {
        this.home_icon_container.setVisible(true);
        this.home_icon.setVisible(true)
        this.home_icon_container.list[3].setVisible(true)
        this.home_icon_container.list[1].setText(msg)
      }
    }

    updateNotification (msg) {
        this.home_icon_container.setVisible(true);
        this.home_icon_container.list[1].setText(msg).setPosition(670, 470)
        this.home_icon_container.list[2].setPosition(950, 620)
        this.home_icon_container.list[3].setVisible(false);
        this.home_icon_container.list[4].setVisible(true);
    }

    updateGoToHome(msg) {
        this.home_icon_container.setVisible(true);
        this.home_icon_container.list[3].setVisible(false)
        this.home_icon_container.list[4].setVisible(false)
        this.home_icon_container.list[2].setPosition(950, 620)
        this.home_icon_container.list[1].setText(msg).setPosition(670, 470)

    }
    updateSelfbet(msg){
       this.home_icon_container.setVisible(true);
       this.home_icon_container.list[1].setText(msg)
    }
}