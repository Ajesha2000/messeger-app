import { Configuration } from "webpack";
import { BuildOptions } from "./types/types";
import path from "path";

export function buildResolvers(
  options: BuildOptions,
): Configuration["resolve"] {
  return {
    extensions: [".tsx", ".ts", ".js"],
    alias: {
      "@": options.paths.src,
      "@app": path.resolve(options.paths.src, "app"),
      "@entities": path.resolve(options.paths.src, "entities"),
      "@features": path.resolve(options.paths.src, "features"),
      "@pages": path.resolve(options.paths.src, "pages"),
      "@shared": path.resolve(options.paths.src, "shared"),
      "@widgets": path.resolve(options.paths.src, "widgets"),
    },
  };
}
