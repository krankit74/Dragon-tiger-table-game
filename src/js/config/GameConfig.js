import Phaser from "phaser";
import { PreloadScene } from "../scenes/PreloadScene";
import { GameScene } from "../scenes/GameScene";


export const GameConfig = {
  type: Phaser.AUTO,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: 1920,
    height: 1080,
    parent: "game-container",
  },
  plugins: {
    scene: [
      { key: "SpinePlugin", plugin: SpinePlugin, mapping: "spine" },
      // { key: "rexUI", plugin: RexUIPlugin, mapping: "rexUI" },
    ],
  },

  render: {
    antialias: true,
    pixelArt: false,
  },

  scene: [PreloadScene, GameScene],
  pauseOnBlur: false,
};
