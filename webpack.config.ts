import path from "path";
import webpack from "webpack"; // import all as
import { buildWebpack } from "./config/build/buildWebpack";
import {
	BuildMode,
	BuildPaths,
	BuildPlatform,
} from "./config/build/types/types";

// Source map
// Непонятно как дебажить код и для этого помогает source map
// Это карта исходного кода которая помогает нам понять в каком исходном виде был код

interface EnvVariables {
	mode?: BuildMode;
	port?: number;
	analyzer?: boolean;
	platform?: BuildPlatform;
}

export default (env: EnvVariables) => {
	const paths: BuildPaths = {
		output: path.resolve(__dirname, "build"),
		entry: path.resolve(__dirname, "src", "index.tsx"),
		html: path.resolve(__dirname, "public", "index.html"),
		src: path.resolve(__dirname, "src"),
	};
	const config: webpack.Configuration = buildWebpack({
		port: env.port ?? 3000,
		mode: env.mode ?? "development",
		paths,
		analyzer: env.analyzer,
		platform: env.platform ?? "desktop",
	});
	return config;
};
