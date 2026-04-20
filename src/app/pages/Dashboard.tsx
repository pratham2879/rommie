import { useState } from "react";
import { Flame, Bell, BellOff, CheckCircle2, Clock, MessageCircle, Undo, Users } from "lucide-react";
import { Link } from "react-router";
import { useRoommates } from "../context/RoommateContext";

interface Task {
  id: string;
  title: string;
  type: "chore" | "bill";
  time?: string;
  amount?: number;
  snoozed?: boolean;
  snoozeUntil?: Date;
}

export function Dashboard() {
  const { guestNotifications } = useRoommates();

  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: "Take out trash", type: "chore", time: "Today" },
    { id: "2", title: "Electricity Bill", type: "bill", amount: 45, time: "Due in 2 days" },
    { id: "3", title: "Clean bathroom", type: "chore", time: "Today" },
  ]);

  const [streak] = useState(7);
  const [recentlyCompleted, setRecentlyCompleted] = useState<Task | null>(null);
  const [undoTimeout, setUndoTimeout] = useState<NodeJS.Timeout | null>(null);

  const handleSnooze = (taskId: string) => {
    const snoozeUntil = new Date();
    snoozeUntil.setHours(snoozeUntil.getHours() + 2);
    setTasks(tasks.map((task) =>
      task.id === taskId ? { ...task, snoozed: true, snoozeUntil } : task
    ));
  };

  const handleUnsnooze = (taskId: string) => {
    setTasks(tasks.map((task) =>
      task.id === taskId ? { ...task, snoozed: false, snoozeUntil: undefined } : task
    ));
  };

  const handleComplete = (taskId: string) => {
    const completedTask = tasks.find((task) => task.id === taskId);
    if (completedTask) {
      setTasks(tasks.filter((task) => task.id !== taskId));
      setRecentlyCompleted(completedTask);
      if (undoTimeout) clearTimeout(undoTimeout);
      const timeout = setTimeout(() => setRecentlyCompleted(null), 5000);
      setUndoTimeout(timeout);
    }
  };

  const handleUndo = () => {
    if (recentlyCompleted) {
      setTasks([...tasks, recentlyCompleted]);
      setRecentlyCompleted(null);
      if (undoTimeout) {
        clearTimeout(undoTimeout);
        setUndoTimeout(null);
      }
    }
  };

  const formatSnoozeTime = (snoozeUntil?: Date) => {
    if (!snoozeUntil) return "";
    const diff = snoozeUntil.getTime() - new Date().getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return hours > 0 ? `for ${hours}h ${minutes}m` : `for ${minutes}m`;
  };

  // Recent guest notifications (last 24h)
  const recentGuests = guestNotifications.filter(
    (g) => Date.now() - g.createdAt.getTime() < 86400000
  );

  return (
    <div className="p-6 space-y-6">
      {/* Personalized Greeting */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Hey Alex! 👋</h2>
        <p className="text-gray-600 mt-1">Here's what's on your plate today</p>
      </div>

      {/* Chore Streak */}
      <div className="bg-gradient-to-r from-orange-400 to-pink-500 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm opacity-90">Chore Streak</p>
            <p className="text-4xl font-bold mt-1">{streak} days</p>
            <p className="text-sm mt-2 opacity-90">Keep it going! 🎉</p>
          </div>
          <Flame className="w-16 h-16 opacity-80" />
        </div>
      </div>

      {/* Guest Notifications Card */}
      <Link
        to="/guests"
        className="block bg-white rounded-2xl p-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Guest Notices</h3>
              <p className="text-sm text-gray-500 mt-0.5">
                {recentGuests.length > 0
                  ? `${recentGuests.length} new notice${recentGuests.length > 1 ? "s" : ""} in the last 24h`
                  : "No recent guest visits posted"}
              </p>
            </div>
          </div>
          {recentGuests.length > 0 && (
            <span className="bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
              {recentGuests.length}
            </span>
          )}
        </div>
        {recentGuests.length > 0 && (
          <div className="mt-3 pt-3 border-t border-gray-100">
            {recentGuests.slice(0, 2).map((g) => (
              <p key={g.id} className="text-xs text-gray-600 mb-1">
                <span className="font-medium text-purple-700">{g.postedBy}</span> is having{" "}
                <span className="font-medium">{g.guestName}</span> on {g.date} at {g.time}
              </p>
            ))}
          </div>
        )}
      </Link>

      {/* Wellness Chatbot Quick Access */}
      <Link
        to="/wellness"
        className="block bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <MessageCircle className="w-6 h-6" />
              <h3 className="font-bold text-lg">Wellness Chat</h3>
            </div>
            <p className="text-sm opacity-90">
              Need support? Talk to our AI assistant about roommate issues, stress, or boundaries
            </p>
          </div>
          <div className="text-3xl">💬</div>
        </div>
      </Link>

      {/* My Tasks Today */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-3">My Tasks Today</h3>

        {/* Undo Banner */}
        {recentlyCompleted && (
          <div className="bg-green-100 border border-green-300 rounded-xl p-4 mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
              <span className="text-green-800 font-medium">
                "{recentlyCompleted.title}" completed
              </span>
            </div>
            <button
              onClick={handleUndo}
              className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <Undo className="w-4 h-4" />
              Undo
            </button>
          </div>
        )}

        <div className="space-y-3">
          {tasks.length === 0 ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
              <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-2" />
              <p className="text-green-800 font-medium">All caught up!</p>
              <p className="text-green-600 text-sm mt-1">No tasks for today</p>
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className={`bg-white rounded-xl p-4 shadow-sm border ${
                  task.snoozed ? "border-yellow-200 bg-yellow-50" : "border-gray-200"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          task.type === "chore"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {task.type === "chore" ? "Chore" : "Bill"}
                      </span>
                      {task.snoozed && (
                        <span className="text-yellow-600 text-xs flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Snoozed {formatSnoozeTime(task.snoozeUntil)}
                        </span>
                      )}
                    </div>
                    <h4 className="font-medium text-gray-900">{task.title}</h4>
                    <p className="text-sm text-gray-500 mt-1">
                      {task.amount ? `$${task.amount} • ` : ""}
                      {task.time}
                    </p>
                  </div>
                  <div className="flex gap-2 ml-3">
                    {!task.snoozed ? (
                      <>
                        <button
                          onClick={() => handleComplete(task.id)}
                          className="p-2 rounded-lg bg-green-500 text-white hover:bg-green-600 transition-colors"
                          aria-label="Complete task"
                        >
                          <CheckCircle2 className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleSnooze(task.id)}
                          className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                          aria-label="Snooze task"
                        >
                          <BellOff className="w-5 h-5" />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => handleUnsnooze(task.id)}
                        className="p-2 rounded-lg bg-yellow-500 text-white hover:bg-yellow-600 transition-colors"
                        aria-label="Unsnooze task"
                      >
                        <Bell className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Gentle Reminder */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <Bell className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-medium text-blue-900">Gentle Reminder</h4>
            <p className="text-sm text-blue-700 mt-1">
              No pressure! Just a heads up that you have{" "}
              {tasks.filter((t) => !t.snoozed).length} task
              {tasks.filter((t) => !t.snoozed).length !== 1 ? "s" : ""} pending.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
