import "./App.css";

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

import Layout from "./components/Layout/Layout.jsx";
import Home from "./components/Home/Home.jsx";
import Register from "./Components/Authentication/Register/Register.jsx";
import Login from "./Components/Authentication/Login/Login.jsx";

let appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "login",
        element: <Login />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={appRouter} />;

  
}

export default App;