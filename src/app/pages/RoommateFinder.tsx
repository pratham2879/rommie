import { useState } from "react";
import { Search, MapPin, DollarSign, Home, Heart, X, MessageCircle, CheckCircle2, BookmarkCheck } from "lucide-react";

interface RoommateProfile {
  id: string;
  name: string;
  age: number;
  occupation: string;
  location: string;
  budget: string;
  moveInDate: string;
  bio: string;
  interests: string[];
  lifestyle: {
    cleanliness: number;
    noise: number;
    socializing: number;
  };
  compatibility: number;
  image: string;
}

const ALL_PROFILES: RoommateProfile[] = [
  {
    id: "1",
    name: "Emma",
    age: 22,
    occupation: "Software Engineer",
    location: "Downtown",
    budget: "$600-800",
    moveInDate: "March 2026",
    bio: "Clean, respectful, and love cooking. Looking for someone who values a tidy space and good conversations.",
    interests: ["Cooking", "Reading", "Yoga", "Movies"],
    lifestyle: { cleanliness: 9, noise: 3, socializing: 6 },
    compatibility: 95,
    image: "👩‍💻",
  },
  {
    id: "2",
    name: "James",
    age: 24,
    occupation: "Grad Student",
    location: "University District",
    budget: "$500-700",
    moveInDate: "April 2026",
    bio: "Night owl studying architecture. Quiet, organized, and respectful of shared spaces.",
    interests: ["Architecture", "Coffee", "Gaming", "Hiking"],
    lifestyle: { cleanliness: 8, noise: 4, socializing: 5 },
    compatibility: 88,
    image: "👨‍🎓",
  },
  {
    id: "3",
    name: "Sophia",
    age: 23,
    occupation: "Marketing Coordinator",
    location: "Midtown",
    budget: "$700-900",
    moveInDate: "March 2026",
    bio: "Work from home 2 days a week. Love plants, organization, and keeping things peaceful.",
    interests: ["Plants", "Fitness", "Photography", "Travel"],
    lifestyle: { cleanliness: 9, noise: 2, socializing: 7 },
    compatibility: 92,
    image: "👩‍💼",
  },
];

export function RoommateFinder() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showSaved, setShowSaved] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState<RoommateProfile | null>(null);
  const [savedProfiles, setSavedProfiles] = useState<string[]>([]);
  const [messageText, setMessageText] = useState("");
  const [messageSent, setMessageSent] = useState(false);

  const handleSaveProfile = (profileId: string) => {
    setSavedProfiles((prev) =>
      prev.includes(profileId) ? prev.filter((id) => id !== profileId) : [...prev, profileId]
    );
  };

  const handleSendMessage = () => {
    if (!messageText.trim()) return;
    setSelectedProfile(null);
    setMessageText("");
    setMessageSent(true);
  };

  const filteredProfiles = ALL_PROFILES.filter((p) => {
    const matchesSaved = showSaved ? savedProfiles.includes(p.id) : true;
    if (!matchesSaved) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.occupation.toLowerCase().includes(q) ||
      p.interests.some((i) => i.toLowerCase().includes(q)) ||
      p.budget.toLowerCase().includes(q)
    );
  });

  return (
    <div className="pb-6">
      {/* Search Bar */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, location, interests..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Saved Profiles Toggle */}
      <div className="px-4 pt-4">
        <button
          onClick={() => setShowSaved(!showSaved)}
          className={`w-full py-3 rounded-xl font-bold transition-all shadow-sm flex items-center justify-center gap-3 text-base ${
            showSaved
              ? "bg-gradient-to-r from-pink-500 to-pink-600 text-white hover:from-pink-600 hover:to-pink-700"
              : savedProfiles.length > 0
              ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white hover:from-purple-600 hover:to-purple-700"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          <BookmarkCheck className="w-5 h-5" />
          {showSaved ? "Show All Profiles" : `View Saved (${savedProfiles.length})`}
        </button>
      </div>

      {/* Profile Cards */}
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">
            {showSaved
              ? `Saved Profiles (${filteredProfiles.length})`
              : searchQuery
              ? `Results for "${searchQuery}" (${filteredProfiles.length})`
              : `Potential Roommates (${filteredProfiles.length})`}
          </h2>
        </div>

        {filteredProfiles.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center border border-gray-200">
            <Heart className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">
              {searchQuery ? "No profiles match your search" : "No saved profiles yet"}
            </p>
            <p className="text-sm text-gray-400 mt-1">
              {searchQuery ? "Try a different keyword" : "Tap the heart icon to save profiles"}
            </p>
          </div>
        ) : (
          filteredProfiles.map((profile) => (
            <div
              key={profile.id}
              className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden"
            >
              <div className="p-5">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">{profile.image}</div>
                    <div>
                      <h3 className="font-bold text-gray-900">
                        {profile.name}, {profile.age}
                      </h3>
                      <p className="text-sm text-gray-600">{profile.occupation}</p>
                    </div>
                  </div>
                  <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    {profile.compatibility}% Match
                  </div>
                </div>

                {/* Bio */}
                <p className="text-sm text-gray-700 mb-3">{profile.bio}</p>

                {/* Details */}
                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4" />
                    {profile.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <DollarSign className="w-4 h-4" />
                    {profile.budget}/month
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Home className="w-4 h-4" />
                    Available {profile.moveInDate}
                  </div>
                </div>

                {/* Interests */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {profile.interests.map((interest) => (
                    <span
                      key={interest}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        searchQuery && interest.toLowerCase().includes(searchQuery.toLowerCase())
                          ? "bg-purple-200 text-purple-800"
                          : "bg-purple-50 text-purple-700"
                      }`}
                    >
                      {interest}
                    </span>
                  ))}
                </div>

                {/* Lifestyle Indicators */}
                <div className="bg-gray-50 rounded-lg p-3 mb-3 space-y-2">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">Cleanliness</span>
                      <span className="font-medium">{profile.lifestyle.cleanliness}/10</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-600 rounded-full" style={{ width: `${profile.lifestyle.cleanliness * 10}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">Quiet Lifestyle</span>
                      <span className="font-medium">{10 - profile.lifestyle.noise}/10</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: `${(10 - profile.lifestyle.noise) * 10}%` }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600">Socializing</span>
                      <span className="font-medium">{profile.lifestyle.socializing}/10</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-green-600 rounded-full" style={{ width: `${profile.lifestyle.socializing * 10}%` }} />
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => { setSelectedProfile(profile); setMessageText(""); }}
                    className="bg-purple-600 text-white rounded-lg py-3 font-medium hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Message
                  </button>
                  <button
                    onClick={() => handleSaveProfile(profile.id)}
                    className={`rounded-lg py-3 font-medium transition-colors flex items-center justify-center gap-2 ${
                      savedProfiles.includes(profile.id)
                        ? "bg-pink-500 text-white hover:bg-pink-600"
                        : "bg-pink-100 text-pink-700 hover:bg-pink-200"
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${savedProfiles.includes(profile.id) ? "fill-current" : ""}`} />
                    {savedProfiles.includes(profile.id) ? "Saved" : "Save"}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Message Modal */}
      {selectedProfile && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-900">Message {selectedProfile.name}</h3>
              <button onClick={() => setSelectedProfile(null)} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>
            <textarea
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Introduce yourself and explain what you're looking for in a roommate..."
              rows={5}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none mb-4"
            />
            <button
              onClick={handleSendMessage}
              disabled={!messageText.trim()}
              className="w-full bg-purple-600 text-white rounded-lg py-3 font-medium hover:bg-purple-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              Send Message
            </button>
          </div>
        </div>
      )}

      {/* Message Sent Confirmation */}
      {messageSent && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-2">Message Sent!</h3>
            <p className="text-gray-600 text-sm mb-6">
              Your message was sent successfully. They'll get back to you soon.
            </p>
            <button
              onClick={() => setMessageSent(false)}
              className="w-full bg-purple-600 text-white rounded-xl py-3 font-medium hover:bg-purple-700 transition-colors"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
