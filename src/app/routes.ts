import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Expenses } from "./pages/Expenses";
import { Chores } from "./pages/Chores";
import { Calendar } from "./pages/Calendar";
import { RoommateFinder } from "./pages/RoommateFinder";
import { WellnessChat } from "./pages/WellnessChat";
import { Profile } from "./pages/Profile";
import { GroupChat } from "./pages/GroupChat";
import { RoommateManagement } from "./pages/RoommateManagement";
import { Guests } from "./pages/Guests";

let routerInstance: ReturnType<typeof createBrowserRouter> | null = null;

export const router = routerInstance || (routerInstance = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "expenses", Component: Expenses },
      { path: "chores", Component: Chores },
      { path: "calendar", Component: Calendar },
      { path: "roommate-finder", Component: RoommateFinder },
      { path: "wellness", Component: WellnessChat },
      { path: "profile", Component: Profile },
      { path: "group-chat", Component: GroupChat },
      { path: "roommate-management", Component: RoommateManagement },
      { path: "guests", Component: Guests },
    ],
  },
]));
