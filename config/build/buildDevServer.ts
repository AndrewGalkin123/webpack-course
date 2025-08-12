import type { Configuration as DevServerConfiguration } from "webpack-dev-server";
import { BuildOptions } from "./types/types";

export function buildDevServer(options: BuildOptions): DevServerConfiguration {
	return {
		port: options.port ?? 3000,
		open: true,
		// только для дев сервера
		historyApiFallback: true,
		hot: true, // позволяет обновлять код без перезагрузки страницы (HMR - Hot Model Replacement) но чтобы оно начало работать на реакт и тд нужно
		// еще проделать пару моментов . В первую очередь скачать React Refresh Webpack Plugin
		// и то что все состояния будут сохраняться
	};
}
