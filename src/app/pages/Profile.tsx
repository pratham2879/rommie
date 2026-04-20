import { useState } from "react";
import { Link } from "react-router";
import { User, MapPin, DollarSign, Calendar, Sparkles, Edit2, Save, Users, ChevronRight, Bell } from "lucide-react";

export function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Alex",
    age: 23,
    occupation: "UX Designer",
    location: "Downtown",
    budget: "$600-800",
    moveInDate: "Already Living Here",
    bio: "Clean, organized, and love a peaceful home environment. Work from home occasionally and enjoy cooking.",
    interests: ["Cooking", "Design", "Hiking", "Music"],
    lifestyle: {
      cleanliness: 9,
      noise: 3,
      socializing: 6,
    },
  });

  const [editedProfile, setEditedProfile] = useState(profile);

  const handleSave = () => {
    setProfile(editedProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  const updateLifestyle = (key: keyof typeof profile.lifestyle, value: number) => {
    setEditedProfile({
      ...editedProfile,
      lifestyle: {
        ...editedProfile.lifestyle,
        [key]: value,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors flex items-center gap-2"
          >
            <Edit2 className="w-4 h-4" />
            Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Save
            </button>
          </div>
        )}
      </div>

      {/* Quick Links */}
      <div className="mb-6 space-y-2">
        <Link
          to="/roommate-management"
          className="flex items-center justify-between bg-white rounded-xl px-4 py-3 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-purple-100 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900 text-sm">Manage Roommates</p>
              <p className="text-xs text-gray-500">Add or remove household members</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </Link>

        <Link
          to="/guests"
          className="flex items-center justify-between bg-white rounded-xl px-4 py-3 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-amber-100 rounded-full flex items-center justify-center">
              <Bell className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900 text-sm">Guest Notifications</p>
              <p className="text-xs text-gray-500">Post & view guest visit notices</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </Link>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl shadow-md border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-24"></div>
        
        <div className="p-6">
          {/* Avatar and Basic Info */}
          <div className="flex items-start gap-4 -mt-16 mb-6">
            <div className="bg-white rounded-full p-2 shadow-lg">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-4xl">
                👤
              </div>
            </div>
            <div className="mt-16 flex-1">
              {isEditing ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={editedProfile.name}
                    onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent font-bold text-xl"
                    placeholder="Name"
                  />
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={editedProfile.age}
                      onChange={(e) => setEditedProfile({ ...editedProfile, age: parseInt(e.target.value) })}
                      className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Age"
                    />
                    <input
                      type="text"
                      value={editedProfile.occupation}
                      onChange={(e) => setEditedProfile({ ...editedProfile, occupation: e.target.value })}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Occupation"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {profile.name}, {profile.age}
                  </h2>
                  <p className="text-gray-600">{profile.occupation}</p>
                </>
              )}
            </div>
          </div>

          {/* Bio */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-900 mb-2">About Me</h3>
            {isEditing ? (
              <textarea
                value={editedProfile.bio}
                onChange={(e) => setEditedProfile({ ...editedProfile, bio: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                placeholder="Tell others about yourself..."
              />
            ) : (
              <p className="text-gray-700">{profile.bio}</p>
            )}
          </div>

          {/* Details */}
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-400" />
              {isEditing ? (
                <input
                  type="text"
                  value={editedProfile.location}
                  onChange={(e) => setEditedProfile({ ...editedProfile, location: e.target.value })}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Location"
                />
              ) : (
                <span className="text-gray-700">{profile.location}</span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <DollarSign className="w-5 h-5 text-gray-400" />
              {isEditing ? (
                <input
                  type="text"
                  value={editedProfile.budget}
                  onChange={(e) => setEditedProfile({ ...editedProfile, budget: e.target.value })}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Budget (e.g., $600-800)"
                />
              ) : (
                <span className="text-gray-700">{profile.budget}/month</span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-gray-400" />
              {isEditing ? (
                <input
                  type="text"
                  value={editedProfile.moveInDate}
                  onChange={(e) => setEditedProfile({ ...editedProfile, moveInDate: e.target.value })}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="Move-in date"
                />
              ) : (
                <span className="text-gray-700">{profile.moveInDate}</span>
              )}
            </div>
          </div>

          {/* Interests */}
          <div className="mb-6">
            <h3 className="font-bold text-gray-900 mb-2">Interests</h3>
            {isEditing ? (
              <input
                type="text"
                value={editedProfile.interests.join(", ")}
                onChange={(e) => setEditedProfile({ 
                  ...editedProfile, 
                  interests: e.target.value.split(",").map(i => i.trim()) 
                })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Separate with commas"
              />
            ) : (
              <div className="flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm font-medium"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Lifestyle Preferences */}
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <h3 className="font-bold text-gray-900">Lifestyle Preferences</h3>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Cleanliness</span>
                  <span className="font-medium">{isEditing ? editedProfile.lifestyle.cleanliness : profile.lifestyle.cleanliness}/10</span>
                </div>
                {isEditing ? (
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={editedProfile.lifestyle.cleanliness}
                    onChange={(e) => updateLifestyle("cleanliness", parseInt(e.target.value))}
                    className="w-full accent-purple-600"
                  />
                ) : (
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-purple-600 rounded-full"
                      style={{ width: `${profile.lifestyle.cleanliness * 10}%` }}
                    />
                  </div>
                )}
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Quiet Lifestyle</span>
                  <span className="font-medium">{isEditing ? 10 - editedProfile.lifestyle.noise : 10 - profile.lifestyle.noise}/10</span>
                </div>
                {isEditing ? (
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={10 - editedProfile.lifestyle.noise}
                    onChange={(e) => updateLifestyle("noise", 10 - parseInt(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                ) : (
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: `${(10 - profile.lifestyle.noise) * 10}%` }}
                    />
                  </div>
                )}
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Socializing</span>
                  <span className="font-medium">{isEditing ? editedProfile.lifestyle.socializing : profile.lifestyle.socializing}/10</span>
                </div>
                {isEditing ? (
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={editedProfile.lifestyle.socializing}
                    onChange={(e) => updateLifestyle("socializing", parseInt(e.target.value))}
                    className="w-full accent-green-600"
                  />
                ) : (
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-600 rounded-full"
                      style={{ width: `${profile.lifestyle.socializing * 10}%` }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}