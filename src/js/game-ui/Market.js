
import { GameOptions } from "../config/Constant";
export default class Market {
    constructor(scene) {
        this.scene = scene;

        this.marketImg = [];
        this.marketHover = [];
        this.marketWin = [];

        this.userbetamt = Array(15).fill(0);
        this.total_bet_amount = Array(15).fill(0);
        this.bet = 0;
    }

    create() {



        // x, y, mainFrame, hoverFrame
        const marketData = [
            [575, 610, "even.png", "Even_Odd_Hover.png", "Even_Odd_Win.png"],
            [770, 610, "odd.png", "Even_Odd_Hover.png", "Even_Odd_Win.png"],

            [620, 715, "down-box2.png", "Down_Box_Hover.png", "Down_Box_Winner.png"],
            [720, 715, "down-box3.png", "Down_Box_Hover.png", "Down_Box_Winner.png"],
            [820, 715, "down-box4.png", "Down_Box_Hover.png", "Down_Box_Winner.png"],
            [520, 715, "down-box1.png", "Down_Box_Hover.png", "Down_Box_Winner.png"],

            [960, 430, "Pair.png", "Even_Odd_Hover.png", "Even_Odd_Win.png"],

            [1150, 610, "even.png", "Even_Odd_Hover.png", "Even_Odd_Win.png"],
            [1345, 610, "odd.png", "Even_Odd_Hover.png", "Even_Odd_Win.png"],

            [1200, 715, "down-box2.png", "Down_Box_Hover.png", "Down_Box_Winner.png"],
            [1300, 715, "down-box3.png", "Down_Box_Hover.png", "Down_Box_Winner.png"],
            [1400, 715, "down-box4.png", "Down_Box_Hover.png", "Down_Box_Winner.png"],
            [1100, 715, "down-box1.png", "Down_Box_Hover.png", "Down_Box_Winner.png"],

            [765, 420, "card-box.png", "card-Hover.png", "Card_Box_Win.png"],
            [1155, 420, "card-box.png", "card-Hover.png", "Card_Box_Win.png"]
        ];


        // Create market and hover images
        marketData.forEach(([x, y, frame, hoverFrame, glowFrame]) => {

            // Main image
            this.marketImg.push(
                this.scene.add.image(
                    x,
                    y,
                    "spritesheet",
                    frame
                )
            );

            // Hover image
            this.marketHover.push(
                this.scene.add.image(
                    x,
                    y,
                    "spritesheet",
                    hoverFrame
                ).setVisible(false)
            );
            //glow image
            this.marketWin.push(
                this.scene.add.image(
                    x,
                    y,
                    "spritesheet",
                    glowFrame
                ).setVisible(false)
            )

        });


        // Extra images
        const extraImages = [
            [765, 530, "dragon.png"],
            [1155, 530, "tiger.png"]
        ];

        extraImages.forEach(([x, y, frame]) => {
            this.scene.add.image(x, y, "spritesheet", frame);
        });

        //text for storing the selfbetamt and live betamt
        this.betAmt = this.scene.add.text(928, 799, "0/0", {
            // fontFamily: 'Arial',
            fontSize: '30px',
            fontStyle: 'bold',
            color: '#ffffff',

        }).setVisible(false);

        this.bet_closed = this.scene.add.image(950, 540, "spritesheet", "close_tab.png").setVisible(false)

        this.coin_collector_container = this.scene.add.container()

        // coin generate and tweens from self user 

        for (let i = 0; i < this.marketImg.length; i++) {
            let count = 0;
            this.marketImg[i].setInteractive({ useHandCursor: true }).on("pointerup", () => {

                count++;
                if (GameOptions.betTime < 0) {
                    this.bet_closed.setVisible(true);
                    setTimeout(() => {
                        this.bet_closed.setVisible(false);
                    }, 900);

                } else {



                    let currBetAmt = GameOptions.CoinAmount[GameOptions.selectedCoinIndex]
                    console.log("curr amount check", count);
                    
                    let current_Bal = GameOptions.user_current_Balance - count * currBetAmt;
                    this.scene.bottomlevel.balanceText.setText(GameOptions.user_curr + " " + current_Bal)
                    // console.log("currBetAmt", currBetAmt);

                    console.log("market", this.marketImg[i].metaData);
                    this.betPlace(this.marketImg[i].metaData, currBetAmt);
                    this.userbetamt[i] = this.userbetamt[i] + currBetAmt
                    this.betAmt.setText(this.userbetamt[i] + "/" + this.total_bet_amount[i]);
                    this.marketImg[i].metaData.currAmt = this.userbetamt[i]
                    // this.bet = this.bet + this.userbetamt[i]

                    const coin = this.scene.add.image(this.scene.coinPannel.coin_img[GameOptions.selectedCoinIndex].x, this.scene.coinPannel.coin_img[GameOptions.selectedCoinIndex].y, "currency_list", "INR.png").setScale(0.7);
                    this.coin_collector_container.add([coin])
                    this.scene.tweens.add({
                        targets: coin,
                        x: GameOptions.POSITIONS[i][0],
                        y: GameOptions.POSITIONS[i][1],
                        duration: 250,
                        ease: "Sine.easeIn",

                    })

                    console.log("curramot", this.userbetamt);
                    this.scene.bottomlevel.updatebetNum(this.userbetamt);
                    // console.log("userbet", this.bet);

                }
            })





            this.marketImg[i].on("pointerover", () => {
                this.marketHover[i].setVisible(true)
                this.betAmt.setText(this.userbetamt[i] + "/" + this.total_bet_amount[i]);

                this.betAmt.setVisible(true)
            })
            this.marketImg[i].on("pointerout", () => {
                this.marketHover[i].setVisible(false)

                this.betAmt.setVisible(false)
            })
        }
    }


    dataforMarket(marketdat) {
        // console.log("market img",this.marketImg );
        console.log("market img", marketdat);
        let count = 0
        for (let i = 0; i < marketdat.length; i++) {

            for (let j = 0; j < marketdat[i].Runners.length; j++) {
                const metaData = {}
                metaData.scode = marketdat[i].Runners[j].scode
                metaData.mcode = marketdat[i].mcode
                metaData.SelectionName = marketdat[i].Runners[j].Name
                metaData.SelectionId = marketdat[i].Runners[j].Id
                metaData.MarketId = marketdat[i].Runners[j].GameMarketId
                metaData.position = GameOptions.POSITIONS[count]
                // metaData.currAmt = this.userbetamt
                this.marketImg[count].metaData = metaData
                count++
            }
        }
        const marketMeta = this.marketImg.map((market) => market.metaData)
        console.log("scode for markets", marketMeta);
        this.scene.events.emit("MARKET_META_DATA", { metaData: marketMeta })
    }

    betPlace(market, betamount) {

        const betPlaceData = {
            BetAmount: betamount,
            MarketId: market.MarketId,
            PlayerId: GameOptions.PLAYER_ID,
            SelectionId: market.SelectionId,
            SelectionName: market.SelectionName,
            mcode: market.mcode,
            scode: market.scode,
        };
        // console.log("betPlaceData",betPlaceData);


        this.scene.socketConnection.sendBetRequestToSignalR(betPlaceData);
    }

    updateTotalBet(s_codeof, total_amount) {

        console.log("data for ttaola ff", s_codeof, this.total_bet_amount);
        this.total_bet_amount = total_amount

        for (let i = 0; i < this.marketImg.length; i++) {
            if (this.marketImg[i].metaData.scode == s_codeof[i]) {
                this.betAmt.setText(this.userbetamt[i] + "/" + this.total_bet_amount[i]);
                console.log("matached total amount", this.total_bet_amount[i]);

            }
        }
    }

    updateWinnerGlow(pcode) {
        console.log("pcode checking", pcode);
        for (let i = 0; i < this.marketImg.length; i++) {
            if (pcode == this.marketImg[i].metaData.scode) {
                this.marketWin[i].setVisible(true)
                this.scene.tweens.add({
                    targets: this.marketWin[i],
                    scale: 1.1,
                    yoyo: true,
                    repeat: 7,
                    duration: 300,
                    onComplete: () => {
                        this.marketWin[i].setVisible(false);
                        this.marketWin[i].setScale(1);
                    },
                });

                for (let i = 0; i < this.coin_collector_container.list.length; i++) {
                    // console.log("coin-image", this.coin_collector_container.list[i]);


                    this.scene.tweens.add({
                        targets: this.coin_collector_container.list[i],
                        x: 950,
                        y: 275,
                        duration: 250,
                        ease: 'Sine.easeOut',
                        onComplete: () => {
                            if (pcode == 'player_1') {
                                this.scene.tweens.add({
                                    targets: this.coin_collector_container.list[i],
                                    x: 700,
                                    y: 342,
                                    duration: 250,
                                    ease: 'Sine.easeOut'
                                })
                            }
                            else if (pcode == 'player_2') {
                                this.scene.tweens.add({
                                    targets: this.coin_collector_container.list[i],
                                    x: 1211,
                                    y: 342,
                                    duration: 250,
                                    ease: 'Sine.easeOut'
                                })
                            }
                        }
                    })

                }

            }
        }
    }
    //    const glow = this.scene.market.glow_img[index];
    //   glow.setVisible(true);


    updateUserBetAmount(selfBet) {
        if (selfBet.length > 0) {
            for (let i = 0; i < this.marketImg[i].length; i++) {
                for (let j = 0; j < selfBet.length; j++) {
                    if (selfBet[j].MarketId == this.marketImg[i].metaData.MarketId) {
                        this.betAmt.setText(selfBet[j].BetAmount + "/" + this.total_bet_amount[i]);

                    }
                }

            }
        }
    }

    updateSelfbet(betamount, sid) {
        for (let i = 0; i < this.marketImg.length; i++) {
            if (sid == this.marketImg[i].metaData.GameMarketId) {
                this.betAmt.setText(betamount + "/" + this.total_bet_amount[i]);
            }

        }
    }



}
