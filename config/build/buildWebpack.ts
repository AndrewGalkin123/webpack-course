import webpack from "webpack"; // import all as
import { buildDevServer } from "./buildDevServer";
import { buildLoaders } from "./buildLoaders";
import { buildPlugins } from "./buildPlugins";
import { buildResolvers } from "./buildResolvers";
import { BuildOptions } from "./types/types";

export function buildWebpack(options: BuildOptions): webpack.Configuration {
	const { mode, port, paths } = options;
	const isDev = mode === "development";

	return {
		mode: mode ?? "development",
		entry: paths.entry,
		output: {
			// то куда сборка происходит и как
			path: paths.output,
			filename: "[name].[contenthash].js",
			clean: true,
		},
		plugins: buildPlugins(options),
		module: {
			// loaders
			rules: buildLoaders(options),
		},
		resolve: buildResolvers(options),
		devtool: isDev ? "eval-cheap-source-map" : "source-map", // отвечает больше за помощь в дебаге , когда мы будем просматривать код в браузере
		// будет он такой же как у нас или видоизмененный
		devServer: isDev ? buildDevServer(options) : undefined,
	};
}
