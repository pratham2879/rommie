import { useState } from "react";
import {
  Trash2,
  Utensils,
  Droplets,
  Sparkles,
  RotateCw,
  Plus,
  X,
  Edit2,
  Save,
  CheckCircle2,
  AlertTriangle,
  Undo,
} from "lucide-react";
import { useRoommates } from "../context/RoommateContext";

// Filters — future improvement

interface Chore {
  id: string;
  name: string;
  location: string;
  assignedTo: string;
  assignedMembers: string[];
  icon: string;
  nextAssignee: string;
  rotationSchedule: "weekly" | "biweekly" | "monthly";
  lockedDone?: boolean;
}

const AVATAR_COLORS: Record<string, string> = {
  You: "bg-purple-500",
  Sarah: "bg-pink-400",
  Mike: "bg-blue-400",
};

function getAvatarColor(name: string) {
  return AVATAR_COLORS[name] || "bg-indigo-400";
}

function MemberAvatars({ members, assignedTo }: { members: string[]; assignedTo: string }) {
  return (
    <div className="flex gap-1 flex-wrap mt-1">
      {members.map((m) => (
        <div
          key={m}
          title={m}
          className={`w-6 h-6 rounded-full ${getAvatarColor(m)} text-white text-xs flex items-center justify-center font-bold ${
            m === assignedTo ? "ring-2 ring-white ring-offset-1 ring-offset-purple-200" : "opacity-60"
          }`}
        >
          {m[0]}
        </div>
      ))}
    </div>
  );
}

export function Chores() {
  const { roommateNames } = useRoommates();

  const [chores, setChores] = useState<Chore[]>([
    {
      id: "1",
      name: "Take out trash",
      location: "Kitchen",
      assignedTo: "You",
      assignedMembers: ["You", "Sarah", "Mike"],
      icon: "trash",
      nextAssignee: "Sarah",
      rotationSchedule: "weekly",
    },
    {
      id: "2",
      name: "Clean dishes",
      location: "Kitchen",
      assignedTo: "Sarah",
      assignedMembers: ["You", "Sarah", "Mike"],
      icon: "dishes",
      nextAssignee: "Mike",
      rotationSchedule: "weekly",
    },
    {
      id: "3",
      name: "Clean bathroom",
      location: "Bathroom",
      assignedTo: "You",
      assignedMembers: ["You", "Sarah", "Mike"],
      icon: "bathroom",
      nextAssignee: "Mike",
      rotationSchedule: "weekly",
    },
    {
      id: "4",
      name: "Vacuum living room",
      location: "Living Room",
      assignedTo: "Mike",
      assignedMembers: ["You", "Sarah", "Mike"],
      icon: "vacuum",
      nextAssignee: "You",
      rotationSchedule: "biweekly",
    },
    {
      id: "5",
      name: "Mop floors",
      location: "Kitchen & Hallway",
      assignedTo: "You",
      assignedMembers: ["You", "Mike"],
      icon: "mop",
      nextAssignee: "Mike",
      rotationSchedule: "monthly",
    },
  ]);

  const [confirmingDoneId, setConfirmingDoneId] = useState<string | null>(null);
  const [processingDone, setProcessingDone] = useState<string[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingChoreId, setEditingChoreId] = useState<string | null>(null);
  const [editedChore, setEditedChore] = useState<Chore | null>(null);

  const defaultAssignedMembers = roommateNames;

  const [newChore, setNewChore] = useState({
    name: "",
    location: "",
    assignedTo: roommateNames[0] || "You",
    assignedMembers: defaultAssignedMembers,
    icon: "sparkles",
    rotationSchedule: "weekly" as "weekly" | "biweekly" | "monthly",
  });

  const getNextInRotation = (current: string, members: string[]): string => {
    if (!members || members.length === 0) return current;
    const idx = members.indexOf(current);
    if (idx === -1) return members[0];
    return members[(idx + 1) % members.length];
  };

  // Step 1: Tap Complete → show confirm modal
  const handleCompleteClick = (choreId: string) => {
    setConfirmingDoneId(choreId);
  };

  // Step 2: Confirm → lock as done (undoable anytime via the Done button)
  const confirmMarkAsDone = () => {
    if (!confirmingDoneId) return;
    const choreId = confirmingDoneId;
    setConfirmingDoneId(null);
    setProcessingDone((prev) => [...prev, choreId]);
    setTimeout(() => {
      setChores((prev) =>
        prev.map((c) => c.id === choreId ? { ...c, lockedDone: true } : c)
      );
      setProcessingDone((prev) => prev.filter((id) => id !== choreId));
    }, 800);
  };

  const handleUndoChore = (choreId: string) => {
    setChores((prev) =>
      prev.map((c) => c.id === choreId ? { ...c, lockedDone: false } : c)
    );
  };

  const handleAddChore = () => {
    if (newChore.name && newChore.location && newChore.assignedMembers.length > 0) {
      const members = newChore.assignedMembers;
      const assignTo = members.includes(newChore.assignedTo) ? newChore.assignedTo : members[0];
      const nextAssignee = getNextInRotation(assignTo, members);
      const chore: Chore = {
        id: Date.now().toString(),
        name: newChore.name,
        location: newChore.location,
        assignedTo: assignTo,
        assignedMembers: members,
        icon: newChore.icon,
        nextAssignee,
        rotationSchedule: newChore.rotationSchedule,
      };
      setChores([...chores, chore]);
      setNewChore({
        name: "",
        location: "",
        assignedTo: roommateNames[0] || "You",
        assignedMembers: defaultAssignedMembers,
        icon: "sparkles",
        rotationSchedule: "weekly",
      });
      setShowAddForm(false);
    }
  };

  const handleEditChore = (chore: Chore) => {
    setEditingChoreId(chore.id);
    setEditedChore({ ...chore });
  };

  const handleSaveEdit = () => {
    if (editedChore && editedChore.name && editedChore.location && editedChore.assignedMembers.length > 0) {
      const members = editedChore.assignedMembers;
      const assignTo = members.includes(editedChore.assignedTo) ? editedChore.assignedTo : members[0];
      const nextAssignee = getNextInRotation(assignTo, members);
      setChores(
        chores.map((c) =>
          c.id === editingChoreId
            ? { ...editedChore, assignedTo: assignTo, nextAssignee, lockedDone: false }
            : c
        )
      );
      setEditingChoreId(null);
      setEditedChore(null);
    }
  };

  const handleCancelEdit = () => {
    setEditingChoreId(null);
    setEditedChore(null);
  };

  const updateEditedChore = (updates: Partial<Chore>) => {
    if (editedChore) {
      setEditedChore({ ...editedChore, ...updates });
    }
  };

  const toggleMemberInNew = (name: string) => {
    const current = newChore.assignedMembers;
    if (current.includes(name)) {
      if (current.length === 1) return; // must have at least one
      const updated = current.filter((m) => m !== name);
      setNewChore({
        ...newChore,
        assignedMembers: updated,
        assignedTo: updated.includes(newChore.assignedTo) ? newChore.assignedTo : updated[0],
      });
    } else {
      setNewChore({ ...newChore, assignedMembers: [...current, name] });
    }
  };

  const toggleMemberInEdit = (name: string) => {
    if (!editedChore) return;
    const current = editedChore.assignedMembers;
    if (current.includes(name)) {
      if (current.length === 1) return;
      const updated = current.filter((m) => m !== name);
      setEditedChore({
        ...editedChore,
        assignedMembers: updated,
        assignedTo: updated.includes(editedChore.assignedTo) ? editedChore.assignedTo : updated[0],
      });
    } else {
      setEditedChore({ ...editedChore, assignedMembers: [...current, name] });
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "trash":
        return <Trash2 className="w-6 h-6" />;
      case "dishes":
        return <Utensils className="w-6 h-6" />;
      case "bathroom":
        return <Droplets className="w-6 h-6" />;
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  const getRotationBadgeColor = (schedule: string) => {
    switch (schedule) {
      case "weekly": return "bg-green-100 text-green-700";
      case "biweekly": return "bg-blue-100 text-blue-700";
      case "monthly": return "bg-purple-100 text-purple-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const myChores = chores.filter((c) => c.assignedTo === "You");
  const othersChores = chores.filter((c) => c.assignedTo !== "You");
  const confirmingChore = chores.find((c) => c.id === confirmingDoneId);

  // Shared edit form component
  const EditForm = ({ forMine }: { forMine: boolean }) => {
    if (!editedChore) return null;
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h4 className="font-bold text-gray-900">Edit Chore</h4>
          <button onClick={handleCancelEdit} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Chore Name</label>
          <input
            type="text"
            value={editedChore.name}
            onChange={(e) => updateEditedChore({ name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
          <input
            type="text"
            value={editedChore.location}
            onChange={(e) => updateEditedChore({ location: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Icon</label>
          <select
            value={editedChore.icon}
            onChange={(e) => updateEditedChore({ icon: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="sparkles">✨ Sparkles</option>
            <option value="trash">🗑️ Trash</option>
            <option value="dishes">🍽️ Dishes</option>
            <option value="bathroom">💧 Bathroom</option>
          </select>
        </div>

        {/* Assign Members multi-select */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Rotation Pool (Assign To)
          </label>
          <div className="flex flex-wrap gap-2">
            {roommateNames.map((name) => {
              const selected = editedChore.assignedMembers.includes(name);
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => toggleMemberInEdit(name)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border-2 transition-colors ${
                    selected
                      ? "border-purple-500 bg-purple-50 text-purple-700"
                      : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full ${getAvatarColor(name)} text-white text-xs flex items-center justify-center font-bold`}>
                    {name[0]}
                  </div>
                  {name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Starts With (current assignee) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Currently Assigned To
          </label>
          <select
            value={editedChore.assignedTo}
            onChange={(e) => updateEditedChore({ assignedTo: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            {editedChore.assignedMembers.map((roommate) => (
              <option key={roommate} value={roommate}>
                {roommate}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Rotation Schedule</label>
          <div className="grid grid-cols-3 gap-2">
            {(["weekly", "biweekly", "monthly"] as const).map((s) => (
              <button
                key={s}
                onClick={() => updateEditedChore({ rotationSchedule: s })}
                className={`p-2 rounded-lg border-2 transition-colors ${
                  editedChore.rotationSchedule === s
                    ? s === "weekly" ? "border-green-500 bg-green-50 text-green-700"
                    : s === "biweekly" ? "border-blue-500 bg-blue-50 text-blue-700"
                    : "border-purple-500 bg-purple-50 text-purple-700"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="font-medium text-xs capitalize">{s}</div>
                <div className="text-xs text-gray-500 mt-0.5">
                  {s === "weekly" ? "Every week" : s === "biweekly" ? "Every 2 weeks" : "Every month"}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            onClick={handleCancelEdit}
            className="bg-gray-200 text-gray-700 rounded-lg py-2 font-medium hover:bg-gray-300 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSaveEdit}
            disabled={!editedChore.name || !editedChore.location || editedChore.assignedMembers.length === 0}
            className="bg-green-600 text-white rounded-lg py-2 font-medium hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6">
      {/* Confirm Done Modal */}
      {confirmingDoneId && confirmingChore && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
              </div>
              <h3 className="font-bold text-gray-900">Mark as Done?</h3>
            </div>
            <p className="text-gray-600 text-sm mb-1">
              Mark <strong>{confirmingChore.name}</strong> as complete?
            </p>
            <p className="text-gray-500 text-xs mb-6">
              You can still undo this anytime by clicking the Done button.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmingDoneId(null)}
                className="flex-1 bg-gray-100 text-gray-700 rounded-xl py-3 font-medium hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmMarkAsDone}
                className="flex-1 bg-green-600 text-white rounded-xl py-3 font-medium hover:bg-green-700 transition-colors"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Chore Management</h2>
          <p className="text-gray-600 mt-1">Clear ownership, no excuses</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Add Chore
        </button>
      </div>

      {/* Add Chore Form */}
      {showAddForm && (
        <div className="bg-white rounded-xl p-6 border-2 border-purple-200 shadow-md space-y-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-bold text-gray-900">Create New Chore</h3>
            <button onClick={() => setShowAddForm(false)} className="text-gray-400 hover:text-gray-600">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Chore Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={newChore.name}
              onChange={(e) => setNewChore({ ...newChore, name: e.target.value })}
              placeholder="e.g., Clean kitchen counters"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={newChore.location}
              onChange={(e) => setNewChore({ ...newChore, location: e.target.value })}
              placeholder="e.g., Kitchen, Bathroom"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Icon</label>
            <select
              value={newChore.icon}
              onChange={(e) => setNewChore({ ...newChore, icon: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="sparkles">✨ Sparkles</option>
              <option value="trash">🗑️ Trash</option>
              <option value="dishes">🍽️ Dishes</option>
              <option value="bathroom">💧 Bathroom</option>
            </select>
          </div>

          {/* Assign Members multi-select */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rotation Pool (select who takes turns)
            </label>
            <div className="flex flex-wrap gap-2">
              {roommateNames.map((name) => {
                const selected = newChore.assignedMembers.includes(name);
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => toggleMemberInNew(name)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border-2 transition-colors ${
                      selected
                        ? "border-purple-500 bg-purple-50 text-purple-700"
                        : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full ${getAvatarColor(name)} text-white text-xs flex items-center justify-center font-bold`}>
                      {name[0]}
                    </div>
                    {name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Starts With */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Starts With
            </label>
            <select
              value={newChore.assignedTo}
              onChange={(e) => setNewChore({ ...newChore, assignedTo: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              {newChore.assignedMembers.map((roommate) => (
                <option key={roommate} value={roommate}>
                  {roommate}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Rotation Schedule</label>
            <div className="grid grid-cols-3 gap-3">
              {(["weekly", "biweekly", "monthly"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setNewChore({ ...newChore, rotationSchedule: s })}
                  className={`p-3 rounded-lg border-2 transition-colors ${
                    newChore.rotationSchedule === s
                      ? s === "weekly" ? "border-green-500 bg-green-50 text-green-700"
                      : s === "biweekly" ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-purple-500 bg-purple-50 text-purple-700"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="font-medium text-sm capitalize">{s}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {s === "weekly" ? "Every week" : s === "biweekly" ? "Every 2 weeks" : "Every month"}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAddChore}
            disabled={!newChore.name || !newChore.location || newChore.assignedMembers.length === 0}
            className="w-full bg-purple-600 text-white rounded-lg py-3 font-medium hover:bg-purple-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Create Chore
          </button>
        </div>
      )}

      {/* My Chores */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
          Your Chores
          <span className="bg-purple-100 text-purple-700 text-sm font-medium px-2.5 py-0.5 rounded-full">
            {myChores.filter(c => !c.lockedDone).length}
          </span>
        </h3>
        <div className="space-y-3">
          {myChores.length === 0 ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
              <Sparkles className="w-12 h-12 text-green-500 mx-auto mb-2" />
              <p className="text-green-800 font-medium">All done!</p>
              <p className="text-green-600 text-sm mt-1">No chores assigned to you right now</p>
            </div>
          ) : (
            myChores.map((chore) => {
              const isProcessing = processingDone.includes(chore.id);
              return (
                <div
                  key={chore.id}
                  className={`bg-white rounded-xl p-4 border shadow-sm transition-all ${
                    chore.lockedDone
                      ? "border-green-200 bg-green-50"
                      : isProcessing
                      ? "border-green-200 bg-green-50 opacity-60 scale-95"
                      : "border-purple-200 border-2"
                  }`}
                >
                  {editingChoreId === chore.id ? (
                    <EditForm forMine={true} />
                  ) : (
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg ${chore.lockedDone ? "bg-green-100 text-green-600" : "bg-purple-100 text-purple-600"}`}>
                        {chore.lockedDone ? <CheckCircle2 className="w-6 h-6" /> : getIcon(chore.icon)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className={`font-medium ${chore.lockedDone ? "text-gray-400 line-through" : "text-gray-900"}`}>
                            {chore.name}
                          </h4>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getRotationBadgeColor(chore.rotationSchedule)}`}>
                            {chore.rotationSchedule}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500">📍 {chore.location}</p>
                        {/* Member avatars */}
                        <MemberAvatars members={chore.assignedMembers} assignedTo={chore.assignedTo} />
                        {!chore.lockedDone && (
                          <p className="text-xs text-purple-600 mt-2 font-medium">
                            Assigned to You · Next: {chore.nextAssignee}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        {!chore.lockedDone && (
                          <button
                            onClick={() => handleEditChore(chore)}
                            className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors"
                            title="Edit chore"
                          >
                            <Edit2 className="w-5 h-5" />
                          </button>
                        )}

                        {chore.lockedDone ? (
                          <button
                            onClick={() => handleUndoChore(chore.id)}
                            className="flex items-center gap-1 px-3 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-medium border border-green-200 hover:bg-yellow-50 hover:border-yellow-300 hover:text-yellow-700 transition-colors"
                            title="Click to undo"
                          >
                            <Undo className="w-4 h-4" />
                            Undo
                          </button>
                        ) : isProcessing ? (
                          <div className="p-3 rounded-lg bg-green-500 text-white">
                            <RotateCw className="w-6 h-6 animate-spin" />
                          </div>
                        ) : (
                          <button
                            onClick={() => handleCompleteClick(chore.id)}
                            className="p-3 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-all"
                          >
                            <div className="w-6 h-6 border-2 border-white rounded" />
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Other Roommates' Chores */}
      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-3">Other Roommates</h3>
        <div className="space-y-3">
          {othersChores.map((chore) => (
            <div
              key={chore.id}
              className={`bg-white rounded-xl p-4 border shadow-sm ${
                chore.lockedDone ? "border-green-200 bg-green-50 opacity-70" : "border-gray-200 opacity-80"
              }`}
            >
              {editingChoreId === chore.id ? (
                <EditForm forMine={false} />
              ) : (
                <div className="flex items-start gap-4">
                  <div className="bg-gray-100 p-3 rounded-lg text-gray-600">
                    {chore.lockedDone ? <CheckCircle2 className="w-6 h-6 text-green-600" /> : getIcon(chore.icon)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className={`font-medium ${chore.lockedDone ? "text-gray-400 line-through" : "text-gray-900"}`}>
                        {chore.name}
                      </h4>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getRotationBadgeColor(chore.rotationSchedule)}`}>
                        {chore.rotationSchedule}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500">📍 {chore.location}</p>
                    {/* Member avatars */}
                    <MemberAvatars members={chore.assignedMembers} assignedTo={chore.assignedTo} />
                    {!chore.lockedDone && (
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs font-medium text-gray-700">
                          Assigned to {chore.assignedTo}
                        </span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-500">Next: {chore.nextAssignee}</span>
                      </div>
                    )}
                    {chore.lockedDone && (
                      <span className="inline-flex items-center gap-1 text-xs text-green-700 font-medium mt-2">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Completed by {chore.assignedTo}
                      </span>
                    )}
                  </div>
                  {!chore.lockedDone && (
                    <button
                      onClick={() => handleEditChore(chore)}
                      className="p-2 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200 transition-colors"
                      title="Edit chore"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-800">
          💡 <strong>How it works:</strong> Complete a chore to lock it as done. Rotation is based on
          each chore's assigned member pool — only assigned members take turns!
        </p>
      </div>
    </div>
  );
}
