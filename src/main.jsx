import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import router from "./routes";
import WikiThemeProvider from "./components/wikimedia/WikiThemeProvider";
import "@wikimedia/codex-design-tokens/theme-wikimedia-ui-root.css";
import "@wikimedia/codex/dist/codex.style.css";
import "./index.css";

ReactDOM.createRoot( document.getElementById( "root" ) ).render(
	<React.StrictMode>
		<WikiThemeProvider>
			<RouterProvider router={router} />
		</WikiThemeProvider>
	</React.StrictMode>
);
