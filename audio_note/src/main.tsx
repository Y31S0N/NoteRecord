import "./index.css";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";

import { AuthProvider } from "./context/AuthContext";
import { router } from "./routes/router";

createRoot(document.getElementById("root")!).render(
  <GoogleOAuthProvider clientId="607985306172-ma1rt6nlambaqr0lqukk2ru6jicb5po5.apps.googleusercontent.com">
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </GoogleOAuthProvider>
);
