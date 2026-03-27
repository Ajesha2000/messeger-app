import webpack, { Configuration, DefinePlugin } from "webpack";
import { BuildOptions } from "./types/types";
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import path from "path";

export function buildPlugins(options: BuildOptions): Configuration["plugins"] {
  const { paths, mode } = options;

  const isDev = mode === "development";
  const isProd = !isDev;

  const plugins: Configuration["plugins"] = [
    new HtmlWebpackPlugin({
      template: path.resolve(paths.public, "index.html"),
      //favicon: path.resolve(paths.public, "logo.svg"),
    }),
  ];

  if (isDev) {
    plugins.push(new webpack.ProgressPlugin());
  }

  if (isProd) {
    plugins.push(
      new MiniCssExtractPlugin({
        filename: "css/[name].[contenthash:8].css",
        chunkFilename: "css/[name].[contenthash:8].css",
      }),
    );
  }

  return plugins;
}
