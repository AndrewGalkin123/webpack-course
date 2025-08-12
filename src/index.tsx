import { createRoot } from "react-dom/client";
import { App } from "./components/App/App";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { LazyAbout } from "@/pages/about/About.lazy";
import { Shop } from "@/pages/shop";
import { Suspense } from "react";

const root = document.getElementById("root");

if (!root) {
	throw new Error("root not found");
}

const container = createRoot(root);

// Babel . Сейчас за комппиляцию всего кода отвечает тс лоадер и мы будем заменять его на babel он намного более настраевыемый

// fork ts выносит проверку типов в отдельный процесс

// Tree shaking - вебпак оптимизирует приложение и в билд версию дойдет только то что нужно (неиспользуемые функции переменные и тд не попадут в итог сборку)

// Если бы не использовали лейзи лоадинг то чанков бы не было и файл основной js в prod
// весил бы намного больше что напрямую влияет на скорость сайта и подгрузки его

const router = createBrowserRouter([
	{
		path: "/",
		element: <App />,
		children: [
			{
				path: "/about",
				element: (
					<Suspense fallback={"Loading..."}>
						<LazyAbout />
					</Suspense>
				),
			},
			{
				path: "/shop",
				element: (
					<Suspense fallback={"Loading..."}>
						<Shop />
					</Suspense>
				),
			},
		],
	},
]);

container.render(<RouterProvider router={router}></RouterProvider>);
