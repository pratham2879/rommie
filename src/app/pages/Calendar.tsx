import { useState } from "react";
import { Plus, Users, Moon, Wrench, X, Calendar as CalendarIcon, MessageSquare, ThumbsUp, ThumbsDown, ChevronLeft, ChevronRight } from "lucide-react";

interface RoommateResponse {
  roommate: string;
  status: "pending" | "approved" | "declined";
  comment?: string;
}

interface CalendarEvent {
  id: string;
  type: "guest" | "quiet" | "maintenance";
  title: string;
  date: string;
  time?: string;
  description?: string;
  addedBy?: string;
  responses?: RoommateResponse[];
  status?: "pending" | "approved" | "declined";
  snoozed?: boolean;
}

export function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const [events, setEvents] = useState<CalendarEvent[]>([
    {
      id: "1",
      type: "guest",
      title: "Sarah's Friends Visiting",
      date: "2026-03-28",
      time: "7:00 PM",
      description: "3 people staying for dinner",
      addedBy: "Sarah",
      status: "pending",
      snoozed: false,
      responses: [
        { roommate: "You", status: "pending" },
        { roommate: "Mike", status: "approved", comment: "Sounds good!" },
      ],
    },
    {
      id: "2",
      type: "quiet",
      title: "Quiet Hours",
      date: "2026-03-29",
      time: "10:00 PM - 8:00 AM",
      description: "Mike has early morning exam",
      addedBy: "Mike",
      status: "approved",
    },
    {
      id: "3",
      type: "maintenance",
      title: "Fix Kitchen Sink",
      date: "2026-03-30",
      time: "2:00 PM",
      description: "Landlord coming to repair leak",
      addedBy: "You",
      status: "approved",
    },
    {
      id: "4",
      type: "guest",
      title: "Weekend BBQ",
      date: "2026-04-05",
      time: "5:00 PM",
      description: "Hosting some friends for dinner",
      addedBy: "You",
      status: "approved",
    },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedType, setSelectedType] = useState<"guest" | "quiet" | "maintenance">("guest");
  const [newEvent, setNewEvent] = useState({
    title: "",
    date: "",
    time: "",
    description: "",
  });


  const roommates = ["You", "Sarah", "Mike"];

  const handleAddEvent = () => {
    if (newEvent.title && newEvent.date) {
      const event: CalendarEvent = {
        id: Date.now().toString(),
        type: selectedType,
        title: newEvent.title,
        date: newEvent.date,
        time: newEvent.time,
        description: newEvent.description,
        addedBy: "You",
        status: selectedType === "guest" ? "pending" : "approved",
        responses: selectedType === "guest" 
          ? roommates.filter(r => r !== "You").map(r => ({ roommate: r, status: "pending" as const }))
          : undefined,
      };
      setEvents([...events, event].sort((a, b) => a.date.localeCompare(b.date)));
      setNewEvent({ title: "", date: "", time: "", description: "" });
      setShowAddForm(false);
    }
  };


  const getEventIcon = (type: string) => {
    switch (type) {
      case "guest":
        return <Users className="w-5 h-5" />;
      case "quiet":
        return <Moon className="w-5 h-5" />;
      case "maintenance":
        return <Wrench className="w-5 h-5" />;
      default:
        return <CalendarIcon className="w-5 h-5" />;
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case "guest":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "quiet":
        return "bg-purple-100 text-purple-700 border-purple-200";
      case "maintenance":
        return "bg-orange-100 text-orange-700 border-orange-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700 border-green-200";
      case "declined":
        return "bg-red-100 text-red-700 border-red-200";
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return "Tomorrow";
    } else {
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    }
  };

  const getApprovalProgress = (responses?: RoommateResponse[]) => {
    if (!responses) return null;
    const total = responses.length;
    const approved = responses.filter(r => r.status === "approved").length;
    return { approved, total };
  };

  // Calendar helper functions
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const getEventsForDate = (dateString: string) => {
    return events.filter(event => event.date === dateString);
  };

  const navigateMonth = (direction: "prev" | "next") => {
    setCurrentMonth(prev => {
      const newDate = new Date(prev);
      if (direction === "prev") {
        newDate.setMonth(newDate.getMonth() - 1);
      } else {
        newDate.setMonth(newDate.getMonth() + 1);
      }
      return newDate;
    });
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentMonth);
  const monthName = currentMonth.toLocaleDateString("en-US", { month: "long", year: "numeric" });

  // Filter events by selected date
  const displayedEvents = selectedDate
    ? events.filter(event => event.date === selectedDate)
    : events;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">House Calendar</h2>
        <p className="text-gray-600 mt-1">Stay in the loop, avoid surprises</p>
      </div>

      {/* Calendar View */}
      <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
        {/* Month Navigation */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => navigateMonth("prev")}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h3 className="font-bold text-gray-900">{monthName}</h3>
          <button
            onClick={() => navigateMonth("next")}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Day Labels */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="text-center text-xs font-medium text-gray-500 py-1">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {/* Empty cells for days before month starts */}
          {Array.from({ length: startingDayOfWeek }).map((_, index) => (
            <div key={`empty-${index}`} className="aspect-square" />
          ))}

          {/* Actual days */}
          {Array.from({ length: daysInMonth }).map((_, index) => {
            const day = index + 1;
            const dateString = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const dayEvents = getEventsForDate(dateString);
            const isToday = dateString === new Date().toISOString().split("T")[0];
            const isSelected = dateString === selectedDate;

            return (
              <button
                key={day}
                onClick={() => setSelectedDate(isSelected ? null : dateString)}
                className={`aspect-square rounded-lg flex flex-col items-center justify-center relative transition-colors ${
                  isToday
                    ? "bg-purple-100 border-2 border-purple-500"
                    : isSelected
                    ? "bg-purple-50 border-2 border-purple-400"
                    : dayEvents.length > 0
                    ? "bg-blue-50 hover:bg-blue-100"
                    : "hover:bg-gray-50"
                }`}
              >
                <span className={`text-sm ${isToday ? "font-bold text-purple-700" : "text-gray-700"}`}>
                  {day}
                </span>
                {dayEvents.length > 0 && (
                  <div className="flex gap-1 mt-1">
                    {dayEvents.slice(0, 3).map((event, i) => (
                      <div
                        key={i}
                        className={`w-1.5 h-1.5 rounded-full ${
                          event.type === "guest"
                            ? "bg-blue-500"
                            : event.type === "quiet"
                            ? "bg-purple-500"
                            : "bg-orange-500"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-gray-600">Guest</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 rounded-full bg-purple-500" />
            <span className="text-gray-600">Quiet</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <div className="w-2 h-2 rounded-full bg-orange-500" />
            <span className="text-gray-600">Maintenance</span>
          </div>
        </div>

        {/* Selected Date Info */}
        {selectedDate && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-700">
                {displayedEvents.length} event{displayedEvents.length !== 1 ? "s" : ""} on {formatDate(selectedDate)}
              </p>
              <button
                onClick={() => setSelectedDate(null)}
                className="text-xs text-purple-600 hover:text-purple-700 font-medium"
              >
                Show All
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-3 gap-3">
        <button
          onClick={() => {
            setSelectedType("guest");
            setShowAddForm(true);
          }}
          className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 hover:bg-blue-100 transition-colors"
        >
          <Users className="w-6 h-6 text-blue-600 mx-auto mb-1" />
          <p className="text-xs font-medium text-blue-700">Request Guest</p>
        </button>
        <button
          onClick={() => {
            setSelectedType("quiet");
            setShowAddForm(true);
          }}
          className="bg-purple-50 border-2 border-purple-200 rounded-xl p-4 hover:bg-purple-100 transition-colors"
        >
          <Moon className="w-6 h-6 text-purple-600 mx-auto mb-1" />
          <p className="text-xs font-medium text-purple-700">Quiet Hours</p>
        </button>
        <button
          onClick={() => {
            setSelectedType("maintenance");
            setShowAddForm(true);
          }}
          className="bg-orange-50 border-2 border-orange-200 rounded-xl p-4 hover:bg-orange-100 transition-colors"
        >
          <Wrench className="w-6 h-6 text-orange-600 mx-auto mb-1" />
          <p className="text-xs font-medium text-orange-700">Maintenance</p>
        </button>
      </div>

      {/* Add Event Form */}
      {showAddForm && (
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm space-y-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-gray-900">
              {selectedType === "guest" ? "Request" : "New"} {selectedType.charAt(0).toUpperCase() + selectedType.slice(1)} Event
            </h3>
            <button
              onClick={() => setShowAddForm(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {selectedType === "guest" && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-800">
                🤝 This will send a request to all roommates for approval
              </p>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input
              type="text"
              value={newEvent.title}
              onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
              placeholder={
                selectedType === "guest"
                  ? "e.g., Friends visiting"
                  : selectedType === "quiet"
                  ? "e.g., Study night"
                  : "e.g., Fix heater"
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input
                type="date"
                value={newEvent.date}
                onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
              <input
                type="time"
                value={newEvent.time}
                onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description (Optional)
            </label>
            <textarea
              value={newEvent.description}
              onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
              placeholder="Add any additional details..."
              rows={2}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
            />
          </div>

          <button
            onClick={handleAddEvent}
            className="w-full bg-purple-600 text-white rounded-lg py-3 font-medium hover:bg-purple-700 transition-colors"
          >
            {selectedType === "guest" ? "Send Request" : "Add to Calendar"}
          </button>
        </div>
      )}

      {/* Events List */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-3">
          {selectedDate ? `Events on ${formatDate(selectedDate)}` : "Upcoming Events"}
        </h3>
        <div className="space-y-3">
          {displayedEvents.length === 0 ? (
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center">
              <CalendarIcon className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600 font-medium">
                {selectedDate ? "No events on this date" : "No events scheduled"}
              </p>
              <p className="text-gray-500 text-sm mt-1">
                {selectedDate ? "Select another date or add a new event" : "Add an event to get started"}
              </p>
            </div>
          ) : (
            displayedEvents.map((event) => {
              const progress = getApprovalProgress(event.responses);

              return (
                <div
                  key={event.id}
                  className={`bg-white rounded-xl p-4 border-2 ${getEventColor(
                    event.type
                  )} shadow-sm`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${getEventColor(event.type)}`}>
                      {getEventIcon(event.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="font-medium text-gray-900">{event.title}</h4>
                        <span className="text-xs font-medium text-gray-500">
                          by {event.addedBy}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        📅 {formatDate(event.date)}
                        {event.time && ` • ${event.time}`}
                      </p>
                      {event.description && (
                        <p className="text-sm text-gray-500 mt-2">{event.description}</p>
                      )}

                      {/* Guest Request Status (read-only) */}
                      {event.type === "guest" && event.responses && (
                        <div className="mt-3 space-y-2">
                          {event.status && (
                            <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                              {event.status === "approved" && "✅ Approved"}
                              {event.status === "declined" && "❌ Declined"}
                              {event.status === "pending" && `⏳ Pending (${progress?.approved}/${progress?.total} approved)`}
                            </span>
                          )}
                          <div className="bg-gray-50 rounded-lg p-3 space-y-2">
                            <p className="text-xs font-medium text-gray-700 mb-1">Roommate Responses:</p>
                            {event.responses.map((response) => (
                              <div key={response.roommate} className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2">
                                  {response.status === "approved" && <ThumbsUp className="w-4 h-4 text-green-600" />}
                                  {response.status === "declined" && <ThumbsDown className="w-4 h-4 text-red-600" />}
                                  {response.status === "pending" && <div className="w-4 h-4 border-2 border-yellow-400 rounded-full" />}
                                  <span className={`font-medium ${response.roommate === "You" ? "text-purple-600" : "text-gray-700"}`}>
                                    {response.roommate}
                                  </span>
                                  <span className="text-xs text-gray-500 capitalize">{response.status}</span>
                                </div>
                                {response.comment && (
                                  <span className="flex items-center gap-1 text-xs text-gray-400">
                                    <MessageSquare className="w-3 h-3" />
                                    <span className="italic">"{response.comment}"</span>
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      
      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-800">
          💡 <strong>Pro tip:</strong> Guest requests need approval from all roommates. Be respectful and give advance notice!
        </p>
      </div>
    </div>
  );
}