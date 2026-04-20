import { useState } from "react";
import { Plus, X, Clock, CalendarDays, User, Bell } from "lucide-react";
import { useRoommates } from "../context/RoommateContext";

function timeAgo(date: Date): string {
  const diff = (Date.now() - date.getTime()) / 1000;
  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export function Guests() {
  const { guestNotifications, addGuestNotification, roommateNames } = useRoommates();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    guestName: "",
    date: "",
    time: "",
    duration: "2 hours",
    postedBy: "You",
  });

  const handlePost = () => {
    if (!form.guestName.trim() || !form.date || !form.time) return;
    addGuestNotification({
      postedBy: form.postedBy,
      guestName: form.guestName.trim(),
      date: new Date(form.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      time: new Date(`1970-01-01T${form.time}`).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }),
      duration: form.duration,
    });
    setForm({ guestName: "", date: "", time: "", duration: "2 hours", postedBy: "You" });
    setShowForm(false);
  };

  return (
    <div className="p-6 space-y-6 pb-24">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-1">
          <Bell className="w-6 h-6 text-purple-600" />
          <h2 className="text-2xl font-bold text-gray-900">Guest Notifications</h2>
        </div>
        <p className="text-gray-600 text-sm">
          Let your roommates know when you're having guests — no approval needed
        </p>
      </div>

      {/* Post Guest Visit Button */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="w-full bg-purple-600 text-white rounded-xl py-4 font-medium flex items-center justify-center gap-2 hover:bg-purple-700 transition-colors shadow-md"
      >
        <Plus className="w-5 h-5" />
        Post Guest Visit
      </button>

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-xl p-6 border-2 border-purple-200 shadow-md space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-gray-900">Guest Visit Details</h3>
            <button
              onClick={() => setShowForm(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Posted By
            </label>
            <select
              value={form.postedBy}
              onChange={(e) => setForm({ ...form, postedBy: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              {roommateNames.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Guest Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={form.guestName}
              onChange={(e) => setForm({ ...form, guestName: e.target.value })}
              placeholder="e.g., Emma"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Time <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Expected Duration
            </label>
            <select
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option>1 hour</option>
              <option>2 hours</option>
              <option>3 hours</option>
              <option>Half day</option>
              <option>All day</option>
              <option>Overnight</option>
            </select>
          </div>

          <button
            onClick={handlePost}
            disabled={!form.guestName.trim() || !form.date || !form.time}
            className="w-full bg-purple-600 text-white rounded-lg py-3 font-medium hover:bg-purple-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Notify Roommates
          </button>
        </div>
      )}

      {/* Notification Info Banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
        <Bell className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-amber-900">Informational Only</p>
          <p className="text-xs text-amber-700 mt-0.5">
            Guest notices are for awareness only — no approval needed. All roommates
            have equal right to shared space.
          </p>
        </div>
      </div>

      {/* Notifications List */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-3">Recent Notices</h3>
        {guestNotifications.length === 0 ? (
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-8 text-center">
            <User className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">No guest notices yet</p>
            <p className="text-gray-400 text-sm mt-1">
              Be the first to post a guest visit!
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {guestNotifications.map((n) => (
              <div
                key={n.id}
                className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">
                      <span className="text-purple-700">{n.postedBy}</span> is having a
                      guest —{" "}
                      <span className="font-semibold text-gray-900">{n.guestName}</span>
                    </p>
                    <div className="flex flex-wrap gap-3 mt-2">
                      <span className="flex items-center gap-1 text-xs text-gray-600">
                        <CalendarDays className="w-3.5 h-3.5" />
                        {n.date}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-gray-600">
                        <Clock className="w-3.5 h-3.5" />
                        {n.time} · {n.duration}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400 flex-shrink-0">
                    {timeAgo(n.createdAt)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
