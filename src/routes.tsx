import { createBrowserRouter } from "react-router-dom";
import Layout from "./pages/Layout";
import HomePage from "./pages/HomePage";
import ContributionsPage from "./pages/ContributionsPage";
import HelpPage from "./pages/HelpPage";
import OAuthCallbackPage from "./pages/OAuthCallbackPage";
import PrivacyPage from "./pages/PrivacyPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "contributions", element: <ContributionsPage /> },
      { path: "help", element: <HelpPage /> },
      { path: "privacy", element: <PrivacyPage /> },
      { path: "oauth-callback", element: <OAuthCallbackPage /> }
    ]
  }
]);

export default router;
