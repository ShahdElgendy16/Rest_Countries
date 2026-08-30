import { useState } from "react";
import "./App.css";
import Container from "./Components/Container";
import { CountriesProvider } from "./Components/CountriesProvider";
import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./Components/Layout";
import { Ucountry } from "./Components/Ucountry";


function App() {
  const [darkMode, setDarkMode] = useState(false);
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout  darkMode={darkMode} setDarkMode={setDarkMode}/>,
      children: [
        {
          index: true,
          element: <Container />,
        },
        {
          path: "/:id",
          element: <Ucountry />,
        },
      ],
    },
  ]);
  return (
    <CountriesProvider>
      <div className={darkMode ? "app dark" : "app light"}>
        <RouterProvider router={router} />
      </div>
    </CountriesProvider>
  );
}

export default App;


