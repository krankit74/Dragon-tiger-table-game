import { GameOptions } from "../config/Constant";

export default class Bottomlevel {
    constructor(scene) {
        console.log("scene", scene);
        this.scene = scene;
        this.groupKey = null;
        this.marketInfo = [];

    }

    create() {
        // this.coin_store = this.scene.add.container()

        const TextApperence = {
            fontFamily: 'Arial',
            fontSize: '30px',
            fontStyle: 'bold',
            color: '#d79a49',
            align: 'left'
        }

        this.scene.add.image(780, 1036, "spritesheet", "balance_bg.png")
        this.scene.add.text(626, 1019, "Bal. :", { ...TextApperence, color: '#ffffff' })
        this.balanceText = this.scene.add.text(713, 1019, "xyz 0", TextApperence).setVisible(true)

        this.scene.add.image(1160, 1037, "spritesheet", "bet_win_bg.png")

        this.scene.add.text(1075, 1019, "Bet:  ", { ...TextApperence, color: '#ffffff' })
        this.betNum = this.scene.add.text(1147, 1019, "0", TextApperence)


        this.playerId = this.scene.add.text(160, 1025, "dev23...", {
            ...TextApperence,
            color: '#ffffff'
        })

        this.multi_user_pic = this.scene.add.image(1820, 1016, "spritesheet", "multi_users.png")
        this.multi_user = this.scene.add.text(1797, 1030, "000", { ...TextApperence, color: '#ffffff' })

        this.scene.events.on("MARKET_META_DATA", ({ metaData
        }) => {
            this.marketInfo = metaData
            console.log("metaDatametaData", this.marketInfo);
        })
    }

    updatebetNum(betNum) {
        let betamt = 0
        console.log("function data", betNum);
        betNum.forEach(element => {
            betamt = betamt + element
        });

        this.betNum.setText(betamt)
    }

    updateUserInfo(id, bal, curr, grukey, selfbet) {
        GameOptions.user_curr = curr;
        GameOptions.user_current_Balance = bal;
        this.playerId.setText(id)
        this.balanceText.setText(curr + " " + bal);
        this.groupKey = grukey;
        if (selfbet.length > 0) {
            let userbetamount = 0;
            for (let i = 0; i < selfbet.length; i++) {
                userbetamount = userbetamount + selfbet[i].BetAmount
            }
            this.betNum.setText(userbetamount)
        }

    }

    updateLivePlayer(totalPlayer) {
        this.multi_user.setText(totalPlayer)
    }


    createCoinOnlivePlayer(data) {
        console.log("live plyaer data", GameOptions.CURRENCY_LIST);
        for (let i = 0; i < data.length; i++) {
            if (data[i] == this.marketInfo[i].scode) {
                const coin = this.scene.add.image(this.multi_user_pic.x, this.multi_user_pic.y, "currency_list", GameOptions.CURRENCY_LIST[Math.floor(Math.random() * GameOptions.CURRENCY_LIST.length)] + ".png").setScale(0.7);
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

    updateUserBal(bal_23) {
        this.balanceText.setText(GameOptions.user_curr + " " + bal_23)
    }

    updateSelfbet(Balance) {
        this.balanceText.setText(GameOptions.user_curr + " " + Balance)
    }



    update(dt) { }
}