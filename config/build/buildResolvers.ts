import { Configuration } from "webpack";
import { BuildOptions } from "./types/types";

export function buildResolvers(
	options: BuildOptions
): Configuration["resolve"] {
	return {
		extensions: [".tsx", ".ts", ".js"], // расширение которые нужно обработать
		alias: {
			// настройка путей чтобы было удобнее
			"@": options.paths.src,
		},
	};
}
