import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Mainlayout from "./layouts/Mainlayout";
import Home from "./pages/Home";
import Weather from "./pages/Weather";
import Guard from "./pages/Guard";
import Aboutus from "./pages/Aboutus";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Mainlayout,
    children: [
      { index: true, element: <Home /> },
      { path: "weather", element: <Weather /> },
      { path: "guard", element: <Guard /> },
      { path: "aboutus", element: <Aboutus /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
