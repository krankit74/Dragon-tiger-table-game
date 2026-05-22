const path = require("path");

module.exports = {
  mode: "development",
  devtool: false,

  entry: "./src/js/config/main.js",
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist"),
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: "babel-loader",
      },
    ],
  },
  resolve: {
    extensions: [".js"],
  },
  devServer: {
    static: "./src",
    port: 8081,
    client: {
      overlay: false,
    },
  },
  performance: {
    hints: false,
  },
};
