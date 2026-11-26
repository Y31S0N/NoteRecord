import { createBrowserRouter } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import PrivateLayout from "../layouts/PrivateLayout";

import Inicio from "../pages/public/Inicio";
import Login from "../pages/public/Login";
import NotFound from "../pages/public/notFound404";

import ListaAudios from "../pages/private/listaAudios";
import AudioPrincipal from "../pages/private/audioPrincipal";
import CrearApunteForm from "../pages/private/crearApunteForm";

import ProtectedRoute from "../components/ProtectedRoute";
import Somos from "@/pages/public/Somos";

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: "/", element: <Inicio /> },
      { path: "/login", element: <Login /> },
      { path: "/somos", element: <Somos /> },
    ],
  },
  {
    element: (
      <ProtectedRoute>
        <PrivateLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: "/audios", element: <ListaAudios /> },
      { path: "/audios/:id", element: <AudioPrincipal /> },
      { path: "/otra", element: <CrearApunteForm /> },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);