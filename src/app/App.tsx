import { RouterProvider } from "react-router";
import { router } from "./routes";
import { RoommateProvider } from "./context/RoommateContext";

export default function App() {
  return (
    <RoommateProvider>
      <RouterProvider router={router} />
    </RoommateProvider>
  );
}
