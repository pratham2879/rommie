import { useState } from "react";
import { UserPlus, Trash2, Mail, AlertTriangle, X, Users } from "lucide-react";
import { useRoommates } from "../context/RoommateContext";

export function RoommateManagement() {
  const { roommates, addRoommate, removeRoommate } = useRoommates();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [removingId, setRemovingId] = useState<string | null>(null);

  const handleAdd = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    addRoommate(trimmed, newEmail.trim() || undefined);
    setNewName("");
    setNewEmail("");
    setShowAddForm(false);
  };

  const confirmRemove = (id: string) => setRemovingId(id);
  const cancelRemove = () => setRemovingId(null);
  const executeRemove = () => {
    if (removingId) {
      removeRoommate(removingId);
      setRemovingId(null);
    }
  };

  const removingRoommate = roommates.find((r) => r.id === removingId);

  return (
    <div className="p-6 space-y-6 pb-24">
      {/* Confirm Remove Modal */}
      {removingId && removingRoommate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <h3 className="font-bold text-gray-900">Remove Roommate?</h3>
            </div>
            <p className="text-gray-600 text-sm mb-6">
              Remove <strong>{removingRoommate.name}</strong> from your household? They'll be
              removed from chores, expenses splits, and group chat.
            </p>
            <div className="flex gap-3">
              <button
                onClick={cancelRemove}
                className="flex-1 bg-gray-100 text-gray-700 rounded-xl py-3 font-medium hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={executeRemove}
                className="flex-1 bg-red-600 text-white rounded-xl py-3 font-medium hover:bg-red-700 transition-colors"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-1">
          <Users className="w-6 h-6 text-purple-600" />
          <h2 className="text-2xl font-bold text-gray-900">Manage Roommates</h2>
        </div>
        <p className="text-gray-600 text-sm">
          Changes sync across Chores, Expenses, and Group Chat
        </p>
      </div>

      {/* Current Roommates */}
      <div>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
          Current Household ({roommates.length})
        </h3>
        <div className="space-y-3">
          {roommates.map((roommate) => {
            const isYou = roommate.id === "you";
            return (
              <div
                key={roommate.id}
                className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm flex items-center gap-4"
              >
                <div
                  className={`w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0 ${
                    isYou ? "bg-purple-500" : "bg-gray-400"
                  }`}
                >
                  {roommate.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-gray-900">{roommate.name}</p>
                    {isYou && (
                      <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                        You
                      </span>
                    )}
                  </div>
                  {roommate.email && (
                    <p className="text-sm text-gray-500 truncate flex items-center gap-1 mt-0.5">
                      <Mail className="w-3 h-3" />
                      {roommate.email}
                    </p>
                  )}
                </div>
                {!isYou && (
                  <button
                    onClick={() => confirmRemove(roommate.id)}
                    className="p-2 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors flex-shrink-0"
                    title={`Remove ${roommate.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Roommate */}
      {!showAddForm ? (
        <button
          onClick={() => setShowAddForm(true)}
          className="w-full bg-purple-600 text-white rounded-xl py-4 font-medium flex items-center justify-center gap-2 hover:bg-purple-700 transition-colors shadow-md"
        >
          <UserPlus className="w-5 h-5" />
          Add Roommate
        </button>
      ) : (
        <div className="bg-white rounded-xl p-6 border-2 border-purple-200 shadow-md space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-gray-900">New Roommate</h3>
            <button
              onClick={() => {
                setShowAddForm(false);
                setNewName("");
                setNewEmail("");
              }}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g., Jordan"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <input
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="e.g., jordan@example.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => {
                setShowAddForm(false);
                setNewName("");
                setNewEmail("");
              }}
              className="flex-1 bg-gray-100 text-gray-700 rounded-xl py-3 font-medium hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAdd}
              disabled={!newName.trim()}
              className="flex-1 bg-purple-600 text-white rounded-xl py-3 font-medium hover:bg-purple-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Add Roommate
            </button>
          </div>
        </div>
      )}

      {/* Info box */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-800">
          💡 <strong>Tip:</strong> "You" is always the logged-in user and cannot be removed.
          New roommates will appear in chore assignments, expense splits, and group chat.
        </p>
      </div>
    </div>
  );
}
