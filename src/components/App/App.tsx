import React, { useState } from "react";
import classes from "./App.module.scss";
import { Link, Outlet } from "react-router-dom";
import catPng from "@/assets/cat.png";
import lionJpg from "@/assets/lion.jpg";
import PandaSvg from "@/assets/panda.svg";

//function TODO(a: number) {
//	console.log("TODOFUNCTION");
//}

export const App = () => {
	const [count, setCount] = useState<number>(0);

	const increment = () => setCount((prev) => prev + 1);

	//if (__PLATFORM__ === "desktop") {
	//	return <div>IS DESKTOP PLATFORM</div>;
	//}
	//if (__PLATFORM__ === "mobile") {
	//	return <div>IS MOBILE PLATFORM</div>;
	//}
	//if (__ENV__ === "development") {
	//	return <div>IS DEVELOPMENT</div>;
	//	addDevTools();
	//}
	//if (__ENV__ === "production") {
	//	return <div>IS PRODUCTION</div>;
	//}

	//TODO("SDA");

	return (
		<div data-testid={"App"}>
			<h1 data-testid={"Platform"}>Platform={__PLATFORM__}</h1>
			<div>
				<img width={100} height={100} src={catPng} />
				<img width={100} height={100} src={lionJpg} />
			</div>
			<div>
				<PandaSvg
					color={"red"}
					className={classes.icon}
					width={100}
					height={100}
				/>
			</div>
			<Link to={"/about"}>About</Link>
			<br></br>
			<Link to={"/shop"}>shop</Link>
			<div className={classes.value}>Count: {count}</div>
			<button className={classes.button} onClick={increment}>
				Click
			</button>
			<Outlet />
		</div>
	);
};
