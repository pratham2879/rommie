import { createContext, useContext, useState, ReactNode } from "react";

export interface Roommate {
  id: string;
  name: string;
  email?: string;
}

export interface GuestNotification {
  id: string;
  postedBy: string;
  guestName: string;
  date: string;
  time: string;
  duration: string;
  createdAt: Date;
}

interface RoommateContextType {
  roommates: Roommate[];
  roommateNames: string[];
  addRoommate: (name: string, email?: string) => void;
  removeRoommate: (id: string) => void;
  guestNotifications: GuestNotification[];
  addGuestNotification: (notification: Omit<GuestNotification, "id" | "createdAt">) => void;
}

const RoommateContext = createContext<RoommateContextType | null>(null);

export function RoommateProvider({ children }: { children: ReactNode }) {
  const [roommates, setRoommates] = useState<Roommate[]>([
    { id: "you", name: "You" },
    { id: "sarah", name: "Sarah" },
    { id: "mike", name: "Mike" },
  ]);

  const [guestNotifications, setGuestNotifications] = useState<GuestNotification[]>([
    {
      id: "guest-1",
      postedBy: "Sarah",
      guestName: "Emma",
      date: "Apr 22",
      time: "7:00 PM",
      duration: "2 hours",
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3),
    },
  ]);

  const roommateNames = roommates.map((r) => r.name);

  const addRoommate = (name: string, email?: string) => {
    setRoommates((prev) => [
      ...prev,
      { id: Date.now().toString(), name, email },
    ]);
  };

  const removeRoommate = (id: string) => {
    setRoommates((prev) => prev.filter((r) => r.id !== id && r.id !== "you"));
  };

  const addGuestNotification = (
    notification: Omit<GuestNotification, "id" | "createdAt">
  ) => {
    setGuestNotifications((prev) => [
      { ...notification, id: Date.now().toString(), createdAt: new Date() },
      ...prev,
    ]);
  };

  return (
    <RoommateContext.Provider
      value={{
        roommates,
        roommateNames,
        addRoommate,
        removeRoommate,
        guestNotifications,
        addGuestNotification,
      }}
    >
      {children}
    </RoommateContext.Provider>
  );
}

export function useRoommates() {
  const ctx = useContext(RoommateContext);
  if (!ctx) throw new Error("useRoommates must be used within RoommateProvider");
  return ctx;
}
