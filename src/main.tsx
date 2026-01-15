import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import "./index.css";
import { AccessibilityProvider } from "./components/common/accessibility/AccessibilityProvider";
import { router } from "./router";

ReactDOM.createRoot(document.getElementById("root")!).render(
    <AccessibilityProvider>
      <RouterProvider router={router} />
    </AccessibilityProvider>
);
