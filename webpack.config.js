const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
  // 1. Entry point: Where Webpack starts bundling
  entry: "./src/index.js",
  mode: "development", // Set the mode to development for better debugging

  // 2. Output: Where Webpack saves the final bundled file
  output: {
    filename: "main.js",
    path: path.resolve(__dirname, "dist"),
    clean: true, // Cleans the dist folder before each build
  },

  devServer: {
    static: "./dist",
    open: true, // Automatically opens your browser
    watchFiles: ["src/**/*"], // Reloads when HTML or CSS changes
  },
  // 3. Plugins: Extends Webpack capabilities
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/index.html", // Uses your HTML file as a template
    }),
  ],

  // 4. Module Loaders: Tells Webpack how to handle non-JS files
  module: {
    rules: [
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: "asset/resource",
      },
    ],
  },
};
