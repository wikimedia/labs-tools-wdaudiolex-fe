import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import router from "./routes";
import "@wikimedia/codex-design-tokens/theme-wikimedia-ui-root.css";
import "./index.css";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

ReactDOM.createRoot( document.getElementById( "root" ) ).render(
	<React.StrictMode>
		<RouterProvider router={router} />
	</React.StrictMode>
);
