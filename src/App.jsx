import { createBrowserRouter, RouterProvider } from "react-router";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "./components/ui/toaster";
import { TooltipProvider } from "./components/ui/tooltip";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
import Layout from "./components/layout/Layout";
import Courses from "./pages/Courses";
import About from "./pages/About";
import AskQuestion from "./pages/AskQuestion";
import Quiz from "./pages/Quiz";
import Achievements from "./pages/Achievements";
import Contact from "./pages/Contact";
import Gallery from "./pages/Galllery";

const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      {
        path: "/",
        element: <Home />,
      },

      {
        path: "/courses",
        element: <Courses />,
      },
      {
        path: "/about",
        element: <About />,
      },

      {
        path: "/ask",
        element: <AskQuestion />,
      },
      {
        path: "/quiz",
        element: <Quiz />,
      },
      {
        path: "/achievements",
        element: <Achievements />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/gallery",
        element: <Gallery />,
      },
    ],
  },
]);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <RouterProvider router={router} />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
