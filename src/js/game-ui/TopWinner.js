export default class TopWinner {
    constructor(scene) {
        console.log("scene", scene);
        this.scene = scene;
        this.positions = [
            { x: 340, y: 180 },
            { x: 280, y: 400 },
            { x: 340, y: 620 },
            { x: 1620, y: 180 },
            { x: 1680, y: 400 },
            { x: 1620, y: 620 }
        ];
        this.profileName = []
        this.profilePic = []
        this.playerAmt = []
        this.PlayerId = []
        this.marketInfo = []
        this.glow_topWinner = []


    }

    create() {
        // this.coin_collector = this.scene.add.container()

        const nameOffset = 74; // difference between avatar circle and name_tigle


        this.positions.forEach(pos => {
            this.glow_topWinner.push(this.scene.add.image(pos.x, pos.y, "spritesheet", "top_winner.png").setVisible(false))
            this.profilePic.push(this.scene.add.image(pos.x, pos.y, "avatar_circle", "Profile1.png"));
            this.scene.add.image(pos.x, pos.y + nameOffset, "spritesheet", "name_tigle.png");
            this.profileName.push(this.scene.add.text(pos.x - 40, pos.y + 63, "Player", {
                fontSize: '25px',
                fontStyle: 'bold',
                color: '#ffffff'
            }));
            this.scene.add.image(pos.x - 75, pos.y + 120, "coin-pic")
            this.playerAmt.push(this.scene.add.text(pos.x - 57, pos.y + 103, "0000", {
                fontFamily: 'Arial',
                fontSize: '30px',
                fontStyle: 'bold',
                color: '#d79a49'
            }))
        });


        this.scene.events.on("MARKET_META_DATA", ({ metaData
        }) => {
            this.marketInfo = metaData
            console.log("metaDatametaData111", this.marketInfo);
        })
    }

    updateTopPlayerInfo(PPic, PName, balanc, ids) {

        console.log("ids of player", ids, PName, PPic);


        for (let i = 0; i < PName.length; i++) {
            if (this.profileName[i]) {
                this.profileName[i].setText(PName[i]);
            }
            if (this.profilePic[i]) {
                this.profilePic[i].setTexture("avatar_circle", "Profile" + PPic[i] + ".png");
            }
            if (this.playerAmt[i]) {
                this.playerAmt[i].setText(balanc[i])
            }
            if (this.PlayerId) {
                this.PlayerId = ids
            }


        }


    }

    createCoinOnTopPlayer(scode, currency, playerid) {
        // console.log("topPlayer ids", scode, currency, playerid);
        // console.log("topPltttttayer ids", this.PlayerId);

        for (let i = 0; i < this.PlayerId.length; i++) {
            if (playerid == this.PlayerId[i]) {
                let playerIndex = i;
                for (let i = 0; i < this.marketInfo.length; i++) {
                    if (scode == this.marketInfo[i].scode) {


                        console.log("valeud of indexs", playerIndex);

                        console.log(" market for top plaeyr", this.profilePic[playerIndex].x, this.profilePic[playerIndex].y);

                        const coin = this.scene.add.image(this.profilePic[playerIndex].x, this.profilePic[playerIndex].y, "currency_list", currency + ".png").setScale(0.7);
                        this.scene.market.coin_collector_container.add([
                            coin
                        ])

                        this.scene.tweens.add({
                            targets: coin,
                            x: this.marketInfo[i].position[0],
                            y: this.marketInfo[i].position[1],
                            duration: 250,
                            ease: "Sine.easeIn",

                        })
                    }
                }
            }
        }
    }

    winnerCoin(curr, Bal, Id, floatAmt) {
        console.log("winnercoin data", curr, Bal, Id, floatAmt);

        for (let i = 0; i < Id.length; i++) {
            if (floatAmt[i] > 0) {
                for (let j = 0; j < this.PlayerId.length; j++) {
                    console.log("jsut for chekdd", Id[i], this.PlayerId[j], i, j);

                    if (Id[i] == this.PlayerId[j]) {
                        let playerIndex = j;
                        if (!this.scene.market.coin_collector_container.list[j])
                            return;

                        this.scene.tweens.add({
                            targets: this.scene.market.coin_collector_container.list[j].setFrame(curr[i] + ".png"),
                            x: this.profilePic[j].x,
                            y: this.profilePic[j].y,
                            duration: 250,
                            ease: 'Sine.easeOut',
                            onComplete: () => {
                                this.playerAmt[j].setText(Bal[i]);
                                this.glow_topWinner[j].setVisible(true)
                                this.scene.market.marketWin.forEach((img) => {
                                    img.setVisible(false);
                                });
                            }
                        })
                      
                        this.scene.tweens.add({
                            targets: this.scene.market.coin_collector_container.list[j+1].setFrame(curr[i+1] + ".png"),
                            x: this.scene.bottomlevel.multi_user_pic.x,
                            y: this.scene.bottomlevel.multi_user_pic.y,
                            duration: 300,
                            ease: 'Sine.easeOut',
                        })
                    }
                }
            }

        }

        setTimeout(() => {
            this.scene.market.coin_collector_container.list.forEach((coinimg) => {
                coinimg.destroy()
            })
            this.scene.market.coin_collector_container.list = []
        }, 300)
        setTimeout(() => {
            this.glow_topWinner.forEach((img) => {
                img.setVisible(false)
            });
            this.scene.bottomlevel.betNum.setText('0')
            //updating the market bet amount by user to 0
            for(let i=0; i<this.scene.market.userbetamt.length; i++){
                this.scene.market.userbetamt[i] = 0;
            }

        }, 900)
        console.log("container image", this.scene.market.coin_collector_container.list);

    }




    update(dt) { }
}