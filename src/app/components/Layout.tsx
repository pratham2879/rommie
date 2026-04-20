import { Outlet, Link, useLocation } from "react-router";
import {
  Home,
  DollarSign,
  CheckSquare,
  CalendarDays,
  Users,
  MessageSquare,
  MessageCircle,
  User,
  ArrowLeft,
} from "lucide-react";
import { useRoommates } from "../context/RoommateContext";

export function Layout() {
  const location = useLocation();
  const { guestNotifications } = useRoommates();

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/expenses", label: "Bills", icon: DollarSign },
    { path: "/chores", label: "Chores", icon: CheckSquare },
    { path: "/calendar", label: "Events", icon: CalendarDays },
    { path: "/roommate-finder", label: "Find", icon: Users },
    { path: "/group-chat", label: "Chat", icon: MessageSquare },
  ];

  const isHome = location.pathname === "/";

  // Count recent guest notifications (last 24h)
  const recentGuestCount = guestNotifications.filter(
    (g) => Date.now() - g.createdAt.getTime() < 86400000
  ).length;

  return (
    <div className="flex flex-col h-screen bg-gray-50 max-w-md mx-auto">
      {/* Header */}
      <header className="bg-purple-600 text-white px-6 py-4 shadow-md">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            {!isHome && (
              <Link
                to="/"
                className="p-2 hover:bg-purple-700 rounded-lg transition-colors"
                title="Back to Home"
              >
                <ArrowLeft className="w-5 h-5" />
              </Link>
            )}
            <div>
              <h1 className="text-xl font-bold">Roomie</h1>
              <p className="text-sm text-purple-100">Shared Living Minus the Drama</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link
              to="/profile"
              className="p-2 hover:bg-purple-700 rounded-lg transition-colors"
              title="Profile"
            >
              <User className="w-6 h-6" />
            </Link>
            {/* Wellness Chat icon only visible on Home */}
            {isHome && (
              <Link
                to="/wellness"
                className="p-2 hover:bg-purple-700 rounded-lg transition-colors"
                title="Wellness Chat"
              >
                <MessageCircle className="w-6 h-6" />
              </Link>
            )}
            {/* Guest notification dot for non-home pages */}
            {!isHome && recentGuestCount > 0 && (
              <Link
                to="/guests"
                className="p-2 hover:bg-purple-700 rounded-lg transition-colors relative"
                title="Guest Notifications"
              >
                <MessageCircle className="w-6 h-6 opacity-0 pointer-events-none" />
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 shadow-lg">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.path === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                  isActive
                    ? "text-purple-600"
                    : "text-gray-500 hover:text-purple-500"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] mt-1">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
