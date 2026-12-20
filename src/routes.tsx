import { createBrowserRouter } from "react-router-dom";
import Layout from "./pages/Layout";
import HomePage from "./pages/HomePage";
import ContributionsPage from "./pages/ContributionsPage";
import HelpPage from "./pages/HelpPage";
import OAuthCallbackPage from "./pages/OAuthCallbackPage";
import PrivacyPage from "./pages/PrivacyPage";
import LexemePage from "./pages/LexemePage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "contributions", element: <ContributionsPage /> },
      { path: "help", element: <HelpPage /> },
      { path: "privacy", element: <PrivacyPage /> },
      { path: "oauth-callback", element: <OAuthCallbackPage /> },
      { path: "lexeme/:id", element: <LexemePage /> },
    ]
  }
]);

export default router;
