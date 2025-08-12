import { ModuleOptions, runtime } from "webpack";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import { BuildOptions } from "./types/types";
import ReactRefreshTypeScript from "react-refresh-typescript";
import { buildBabelLoader } from "./babel/buildBabelLoader";

export function buildLoaders(options: BuildOptions): ModuleOptions["rules"] {
	const isDev = options.mode === "development";

	const assetLoader = {
		test: /\.(png|jpg|jpeg|gif)$/i,
		type: "asset/resource",
	};

	const svgrLoader = {
		test: /\.svg$/,
		use: [
			{
				loader: "@svgr/webpack",
				options: {
					icon: true,
					svgrConfig: {
						plugins: [
							{
								name: "convertColors",
								params: {
									currentColor: true,
								},
							},
						],
					},
				},
			},
		],
	};

	const cssLoaderWithModules = {
		loader: "css-loader",
		options: {
			modules: {
				localIdentName: isDev ? "[path][name]__[local]" : "[hash:base64:8]", // имя классов
			},
		},
	};

	const scssLoader = {
		test: /\.s[ac]ss$/i,
		use: [
			isDev ? "style-loader" : MiniCssExtractPlugin.loader,
			cssLoaderWithModules,
			"sass-loader",
		],
	};

	//const tsLoader = {
	//	// ts-loader умеет рабоать с jsx
	//	// если бы мы не использовали ts
	//	// то нужно было бы подключать babel-loader чтобы обрабатывать jsx
	//	test: /\.tsx?$/, // то что мы будем обрабатывать
	//	use: "ts-loader", // то как
	//	exclude: /node_modules/, // то что не обрабатываем
	//};

	const tsLoader = {
		exclude: /node_modules/,
		test: /\.tsx?$/,
		use: [
			{
				loader: "ts-loader",
				options: {
					transpileOnly: true, // благодаря этой опции лоадер будет осуществлять только сборку, только компиляцию тайпскрипта а проверку типов делать не будет
					getCustomTransformers: () => ({
						before: [isDev && ReactRefreshTypeScript()].filter(Boolean),
					}),
				},
			},
		],
	};

	const babelLoader = buildBabelLoader(options);

	return [
		// порядок важен
		assetLoader,
		scssLoader,
		//tsLoader,
		babelLoader,
		svgrLoader,
	];
}
