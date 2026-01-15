import { createBrowserRouter } from "react-router-dom";

import App from "./App";
import Home from "./pages/Home";
import Cabinet from "./pages/Cabinet";
import Equipe from "./pages/Equipe";
import Contact from "./pages/Contact";
import Domaines from "./pages/Domaines";
import DomaineDetail from "./pages/DomaineDetail";
import Actualites from "./pages/Actualites";
import Honoraires from "./pages/Honoraires";
import ActualiteDetail from "./pages/ActualiteDetail";
import MentionsLegales from "./pages/MentionsLegales";
import PolitiqueConfidentialite from "./pages/PolitiqueConfidentialite";
import GestionCookies from "./pages/GestionCookies";
import CGU from "./pages/CGU";

import { practiceAreasLoader } from "./loaders/practiceAreasLoader";

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      // Pages principales
      { path: "/", element: <Home /> },
      { path: "/cabinet", element: <Cabinet /> },
      { path: "/equipe", element: <Equipe /> },

      // Domaines: loader => la page n'apparaît qu'une fois les données chargées
      { path: "/domaines", element: <Domaines />, loader: practiceAreasLoader },

      // (optionnel) tu pourras aussi mettre un loader sur DomaineDetail plus tard
      { path: "/domaines/:slug", element: <DomaineDetail /> },

      { path: "/honoraires", element: <Honoraires /> },
      { path: "/actualites", element: <Actualites /> },
      { path: "/actualites/:slug", element: <ActualiteDetail /> },

      { path: "/contact", element: <Contact /> },

      // Pages légales
      { path: "/mentions-legales", element: <MentionsLegales /> },
      { path: "/politique-de-confidentialite", element: <PolitiqueConfidentialite /> },
      { path: "/gestion-des-cookies", element: <GestionCookies /> },
      { path: "/cgu", element: <CGU /> },

      // 404
      { path: "*", element: <div className="pt-24 px-4">Page introuvable</div> },
    ],
  },
]);
