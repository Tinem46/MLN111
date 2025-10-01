import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/layout";
import Home from "./page/home";
import ClimateIssues from "./page/climateIssues";
import InternationalExamples from "./page/internationalExamples";
import Solutions from "./page/solutions";
import VietnamConnection from "./page/vietnamConnection";
import ReadDocument from "./page/readDocument";
import About from "./page/about";
import ClimateAnalysis from "./page/climateAnalysis";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  const router = createBrowserRouter([
    // Main app routes (with header/footer)
    {
      path: "/",
      element: (
        <>
          <ScrollToTop />
          <Layout />
        </>
      ),
      children: [
        {
          path: "",
          element: <Home />,
        },
        {
          path: "/climate-issues",
          element: <ClimateIssues />,
        },
        {
          path: "/international-examples",
          element: <InternationalExamples />,
        },
        {
          path: "/solutions",
          element: <Solutions />,
        },
        {
          path: "/vietnam-connection",
          element: <VietnamConnection />,
        },
        {
          path: "/about",
          element: <About />,
        },
        {
          path: "/climate-analysis",
          element: <ClimateAnalysis />,
        },
        {
          path: "/read/:documentId",
          element: <ReadDocument />,
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
