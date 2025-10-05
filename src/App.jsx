import { RouterProvider } from "react-router";
import { router } from "./router/router";
import { Navbar } from "./components/navbar";
import "./App.css";

function App() {
  return <RouterProvider router={router} />;
}

export default App;
