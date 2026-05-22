import Phaser from "phaser";
import Background from "../game-ui/Background";
import TopWinner from "../game-ui/TopWinner";
import Market from "../game-ui/Market";
import CoinPannel from "../game-ui/CoinPannel";
import Bottomlevel from "../game-ui/Bottomlevel";
import GameHistory from "../game-ui/GameHistory";
import Menu from "../game-ui/Menu";
import Tutorial from "../game-ui/Tutorial";
import SocketConnection from "../connections/socket";
import { GameOptions } from "../config/Constant";
import Cards from "../game-ui/Cards";
import Gamestrip from "../game-ui/Gamestrip";
import Homeicon from "../game-ui/Homeicon";


export class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: "GameScene" });

  }

  create() {

    this.socketConnection = new SocketConnection(this)
    this.socketConnection.create();

    this.background = new Background(this);
    this.background.create();

    this.topWinner = new TopWinner(this);
    this.topWinner.create();

    this.market = new Market(this);
    this.market.create();

    this.coinPannel = new CoinPannel(this);
    this.coinPannel.create();

    this.bottomlevel = new Bottomlevel(this);
    this.bottomlevel.create();

    this.card = new Cards(this);
    this.card.create()

    this.gameStrip = new Gamestrip(this);
    this.gameStrip.create();

    this.gameHistory = new GameHistory(this);
    this.gameHistory.create();


    this.menu = new Menu(this);
    this.menu.create();

    this.tutorial = new Tutorial(this);
    this.tutorial.create();


    this.homeIcon = new Homeicon(this);
    this.homeIcon.create();
  }


  getMyDataFromBackend(eventName, payload) {
    const data = payload.data;
    if (eventName === "METHOD2") {
      console.log("data for M-2", data);
      // let backurl = data.backUrl;
      // let currlist = data.currLst;
      // let playerInfo = data.player;
      // let pmdata = data.pm;
      // let tour = data.tour;

      GameOptions.PLAYER_ID = data.player.PlayerId
      GameOptions.CURRENCY_LIST = data.currLst
      GameOptions.backurl = data.backUrl

      if (this.coinPannel) {
        let stack = data.stack;
        let stackNumber = stack.map(str => Number(str))
        this.coinPannel.updateCoins(stackNumber);
      }

      if (this.market) {
        this.market.dataforMarket(data.gameMarkets)
      }

      if (this.bottomlevel) {
        this.bottomlevel.updateUserInfo(data.player.PlayerId, data.player.Balance, data.player.currency, data.grpKey, data.selfBet)
      }


      if (this.tutorial) {
        this.tutorial.updatetutorial(data.tour)
      }

      if (this.market) {
        this.market.updateUserBetAmount(data.selfBet)
      }

    }

    if (eventName === "METHOD3") {

      console.log("data for M-3", data);
      if (this.background) {
        this.background.updateRoundId(data.GameInfo.RoundId)
      }

      if (this.topWinner) {
        let profilePic = [];
        let profileName = [];
        let PlayerBal = [];
        let topPlayerId = [];
        for (let i = 0; i < data.TopPlayers.length - 1; i++) {
          if (data.TopPlayers[i].PlayerId != GameOptions.PLAYER_ID) {
            profilePic.push(data.TopPlayers[i].PPic);
            profileName.push(data.TopPlayers[i].Name);
            PlayerBal.push(data.TopPlayers[i].Balance);
            topPlayerId.push(data.TopPlayers[i].PlayerId);
          }
        }

        console.log("compressed data", profilePic, profileName, PlayerBal, topPlayerId);

        this.topWinner.updateTopPlayerInfo(profilePic, profileName, PlayerBal, topPlayerId)

      }

      if (this.gameHistory) {
        this.gameHistory.updateGameHistory(data.GameHistory)
      }

      const { UTCSystemCurrentTime, UtcRoundEndTime, RoundId, GameStates, GameCards } = data.GameInfo

      let gameTime = parseInt(Date.parse(UtcRoundEndTime) / 1000) - parseInt(Date.parse(UTCSystemCurrentTime) / 1000)
      if (this.background) {
        this.background.updateTimer(gameTime)
      }

      if (this.bottomlevel) {
        this.bottomlevel.updateLivePlayer(data.TotalPlayers)
      }

      if (this.gameStrip) {
        this.gameStrip.updateStrips(data.GameInfo.GameStates)
      }

      document.getElementById("loader_bg").style.display = "none";
      document.getElementById("loader_gif_img").style.display = "none";

    }

    if (eventName === "METHOD6") {
      console.log("data for M-6", data);

      let s_codeofmarket = []
      let total_bet = []
      for (let i = 0; i < data.length; i++) {
        for (let j = 0; j < data[i].Runners.length; j++) {
          total_bet.push(data[i].Runners[j].TotalBets)
          s_codeofmarket.push(data[i].Runners[j].scode)
        }

      }
      if (this.bottomlevel) {
        // console.log("scode data", s_codeofmarket, total_bet);
        this.bottomlevel.createCoinOnlivePlayer(s_codeofmarket)

      }
      if (this.market) {
        this.market.updateTotalBet(s_codeofmarket, total_bet)
      }
    }

    if (eventName === "METHOD7") {
      console.log("data for m-7", data);
      if (this.gameStrip) {
        this.gameStrip.updateStrips(data.Msg)
      }

    }

    if (eventName === "METHOD8") {
      console.log("data for m-8", data);

      if (this.card) {
        this.card.updateCard(data)
      }

    }

    if (eventName === "METHOD9") {
      console.log("data for m-9", data.winner);
      for (let i = 0; i < data.winner.length; i++) {
        if (this.market) {
          this.market.updateWinnerGlow(data.winner[i].pcode)
        }
        if (this.gameStrip) {
          this.gameStrip.updateMarketStrips(data.winner[0].PlayerName)
        }
      }

    }

    if (eventName === "METHOD11") {
      console.log("data for method11", data);
      if(this.bottomlevel) {
        this.bottomlevel.updateUserBal(data.Balance);
      }

    }

    if (eventName === "METHOD12") {
      console.log("data for M-12", data);
      const { scode, currency, PlayerId, Balance, BetAmount } = data

      if (this.topWinner) {
        this.topWinner.createCoinOnTopPlayer(scode, currency, PlayerId)
      }

    }

    if (eventName === "METHOD14") {
      if (this.gameStrip) {
        this.gameStrip.updateGameState()
      }
    }

    if (eventName === "METHOD23") {
      console.log("METHOD23 data", data);
      const { Balance, FloaterAmt } = data;
      this.bottomlevel.updateUserBal(Balance);
      this.gameStrip.updateWinLossStrips(FloaterAmt);

    }

    if (eventName === "METHOD0") {
      console.log("data for floater amt", data);
      if (this.topWinner) {
        let PlayerBal = [];
        let topPlayerId = [];
        let currency = [];
        let floaterAmt = [];

        for (let i = 0; i < data.length - 1; i++) {
          if (data[i].PlayerId != GameOptions.PLAYER_ID) {
            PlayerBal.push(data[i].Balance);
            topPlayerId.push(data[i].PlayerId);
            currency.push(data[i].currency);
            floaterAmt.push(Number(data[i].FloaterAmt));
          }
        }

        console.log("compressed data fot coin redist", currency, PlayerBal, topPlayerId, floaterAmt);

        this.topWinner.winnerCoin(currency, PlayerBal, topPlayerId, floaterAmt)
      }


    }
  }


  Update() {

  }
}
