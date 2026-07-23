import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { ServicesHub } from "./pages/ServicesHub";
import { ServiceDetail } from "./pages/ServiceDetail";
import { Portfolio } from "./pages/Portfolio";
import { AreasHub } from "./pages/AreasHub";
import { AreaDetail } from "./pages/AreaDetail";
import { About } from "./pages/About";
import { Reviews } from "./pages/Reviews";
import { AdviceHub } from "./pages/AdviceHub";
import { AdviceDetail } from "./pages/AdviceDetail";
import { Contact } from "./pages/Contact";
import { GetQuote } from "./pages/GetQuote";
import { Privacy, Cookies, NotFound } from "./pages/Legal";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "services", element: <ServicesHub /> },
      { path: "services/:serviceId", element: <ServiceDetail /> },
      { path: "our-work", element: <Portfolio /> },
      { path: "areas", element: <AreasHub /> },
      { path: "areas/:areaId", element: <AreaDetail /> },
      { path: "about", element: <About /> },
      { path: "reviews", element: <Reviews /> },
      { path: "advice", element: <AdviceHub /> },
      { path: "advice/:slug", element: <AdviceDetail /> },
      { path: "contact", element: <Contact /> },
      { path: "get-a-quote", element: <GetQuote /> },
      { path: "privacy", element: <Privacy /> },
      { path: "cookies", element: <Cookies /> },
      { path: "*", element: <NotFound /> }
    ],
  },
]);

export default function App() {
  return (
    <HelmetProvider>
      <RouterProvider router={router} />
    </HelmetProvider>
  );
}
