import { Settings, Edit3, Grid, Heart, Clock, LogOut, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import { WardrobeCard } from "../components/wardrobe/WardrobeCard";

import { Wardrobe } from "./Wardrobe";

export function Profile() {
  const [activeTab, setActiveTab] = useState("wardrobe");
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const navigate = useNavigate();
  const { wardrobeItems, savedOutfits, stylingHistory, removeSavedOutfit, logout } = useStore();

  // Calculate style score based on wardrobe size and history
  const styleScore = Math.min(9.9, 7.5 + (wardrobeItems.length * 0.1) + (stylingHistory.length * 0.2)).toFixed(1);

  const tabs = [
    { id: "wardrobe", label: "Smart Wardrobe", icon: Grid },
    { id: "saved", label: "Saved Outfits", icon: Heart },
    { id: "history", label: "Styling History", icon: Clock },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Profile Header */}
      <div className="glass-card rounded-3xl p-8 md:p-12 border-white/10 mb-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white/10">
              <img
                src="https://picsum.photos/seed/user-profile/400/400"
                alt="Profile"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-accent text-primary flex items-center justify-center hover:bg-accent-hover transition-colors shadow-lg"
            >
              <Edit3 className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-serif text-white mb-2">Anjali Sahu</h1>
            <p className="text-text-muted mb-6">Premium Member since 2024</p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-8">
              <div className="text-center md:text-left">
                <p className="text-2xl font-serif text-white">{wardrobeItems.length}</p>
                <p className="text-xs text-text-muted uppercase tracking-wider">Items</p>
              </div>
              <div className="w-px h-12 bg-white/10 hidden md:block"></div>
              <div className="text-center md:text-left">
                <p className="text-2xl font-serif text-white">{savedOutfits.length}</p>
                <p className="text-xs text-text-muted uppercase tracking-wider">Saved Outfits</p>
              </div>
              <div className="w-px h-12 bg-white/10 hidden md:block"></div>
              <div className="text-center md:text-left">
                <p className="text-2xl font-serif text-white">{styleScore}</p>
                <p className="text-xs text-text-muted uppercase tracking-wider">Style Score</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 w-full md:w-auto mt-6 md:mt-0">
            <button
              onClick={() => setIsSettingsModalOpen(true)}
              className="px-6 py-3 rounded-xl glass text-white font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2 border-white/10"
            >
              <Settings className="w-4 h-4" />
              Settings
            </button>
            <button
              onClick={() => {
                logout();
                navigate("/auth");
              }}
              className="px-6 py-3 rounded-xl bg-red-500/10 text-red-400 font-medium hover:bg-red-500/20 transition-colors flex items-center justify-center gap-2 border border-red-500/20"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10 mb-8 overflow-x-auto hide-scrollbar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative whitespace-nowrap",
                isActive ? "text-accent" : "text-text-muted hover:text-white"
              )}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="mt-8">
        {activeTab === "wardrobe" && (
          <div className="-mx-4 sm:-mx-6 lg:-mx-8">
            <Wardrobe isProfileView={true} />
          </div>
        )}

        {activeTab === "saved" && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {savedOutfits.length > 0 ? savedOutfits.map((outfit, index) => (
              <motion.div
                key={outfit.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="aspect-[3/4] rounded-2xl overflow-hidden glass-card border-white/10 relative group"
              >
                <img
                  src={outfit.image}
                  alt="Saved Outfit"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
                  <div className="flex justify-end">
                    <button
                      onClick={() => removeSavedOutfit(outfit.id)}
                      className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-red-500 transition-colors border border-white/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="w-full">
                    <p className="text-xs font-serif italic text-accent mb-1">Suggested by</p>
                    <h4 className="text-sm font-medium text-white">{outfit.suggestedBy}</h4>
                    <p className="text-[10px] text-text-muted mt-1">{new Date(outfit.timestamp).toLocaleDateString()}</p>
                  </div>
                </div>
              </motion.div>
            )) : (
              <div className="col-span-full text-center py-12 text-text-muted">
                No saved outfits yet. Like outfits shared by friends in Chat!
              </div>
            )}
          </div>
        )}

        {activeTab === "history" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stylingHistory.length > 0 ? stylingHistory.map((history, index) => (
              <motion.div
                key={history.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass-card rounded-2xl p-4 border-white/10"
              >
                <div className="flex gap-2 mb-4">
                  <div className="flex-1 aspect-[3/4] rounded-xl overflow-hidden relative">
                    <img src={history.userImage} alt="You" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute bottom-2 left-2 text-[10px] bg-black/50 px-2 py-1 rounded text-white backdrop-blur-md">Original</div>
                  </div>
                  <div className="flex-1 aspect-[3/4] rounded-xl overflow-hidden relative">
                    <img src={history.clothingImage} alt="Garment" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute bottom-2 left-2 text-[10px] bg-black/50 px-2 py-1 rounded text-white backdrop-blur-md">Garment</div>
                  </div>
                </div>
                <div className="aspect-square rounded-xl overflow-hidden relative">
                  <img src={history.resultImage} alt="Result" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute bottom-2 left-2 text-[10px] bg-accent text-primary px-2 py-1 rounded font-medium">Result</div>
                </div>
                <p className="text-xs text-text-muted mt-4 text-center">{new Date(history.timestamp).toLocaleString()}</p>
              </motion.div>
            )) : (
              <div className="col-span-full text-center py-12 text-text-muted">
                No styling history yet. Try on some clothes in the Virtual Try-On!
              </div>
            )}
          </div>
        )}
      </div>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-[#1C1C1C] rounded-2xl border border-white/10 p-6"
          >
            <h2 className="text-2xl font-serif text-white mb-6">Edit Profile</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-[#c6a85d] mb-2">Display Name</label>
                <input
                  type="text"
                  defaultValue="Eleanor Vance"
                  className="w-full bg-[#0b0b0b] border border-[#333] rounded-lg py-3 px-4 text-white focus:border-[#c6a85d] focus:ring-1 focus:ring-[#c6a85d] outline-none transition-all placeholder:text-[#a0a0a0]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-[#c6a85d] mb-2">Bio</label>
                <textarea
                  defaultValue="Fashion enthusiast and digital styling aficionado."
                  className="w-full bg-[#0b0b0b] border border-[#333] rounded-lg py-3 px-4 text-white focus:border-[#c6a85d] focus:ring-1 focus:ring-[#c6a85d] outline-none transition-all placeholder:text-[#a0a0a0] min-h-[100px]"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="flex-1 py-3 rounded-lg border border-[#333] text-white hover:bg-white/5 transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => setIsEditModalOpen(false)}
                className="flex-1 py-3 rounded-lg bg-[#c6a85d] text-[#0b0b0b] hover:bg-[#c6a85d]/90 transition-colors font-bold uppercase tracking-wider text-sm"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Settings Modal */}
      {isSettingsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md bg-[#1C1C1C] rounded-2xl border border-white/10 p-6"
          >
            <h2 className="text-2xl font-serif text-white mb-6">Settings</h2>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-white font-medium">Public Profile</h4>
                  <p className="text-xs text-text-muted">Allow others to see your wardrobe</p>
                </div>
                <div className="w-12 h-6 bg-[#c6a85d] rounded-full relative cursor-pointer">
                  <div className="absolute right-1 top-1 bottom-1 w-4 bg-[#0b0b0b] rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-white font-medium">Email Notifications</h4>
                  <p className="text-xs text-text-muted">Receive styling suggestions</p>
                </div>
                <div className="w-12 h-6 bg-[#333] rounded-full relative cursor-pointer">
                  <div className="absolute left-1 top-1 bottom-1 w-4 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="pt-4 border-t border-[#333]">
                <button className="text-red-400 text-sm hover:underline">Delete Account</button>
              </div>
            </div>
            <div className="mt-8">
              <button
                onClick={() => setIsSettingsModalOpen(false)}
                className="w-full py-3 rounded-lg bg-[#c6a85d] text-[#0b0b0b] hover:bg-[#c6a85d]/90 transition-colors font-bold uppercase tracking-wider text-sm"
              >
                Done
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};
