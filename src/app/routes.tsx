import { createHashRouter } from "react-router";
import Root from "./components/Root";
import Home from "./pages/Home";
import Survey from "./pages/Survey";
import Results from "./pages/Results";

export const router = createHashRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "survey", Component: Survey },
      { path: "results", Component: Results },
    ],
  },
]);
