import React, { useState, useRef } from "react";
import { X, Upload, Edit3, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { WardrobeItem } from "./WardrobeCard";
import { useStore } from "../../store/useStore";

interface ItemDetailsModalProps {
  item: WardrobeItem | null;
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORIES = ["Tops", "Bottoms", "Dresses", "Outerwear", "Shoes", "Accessories"];

export const ItemDetailsModal: React.FC<ItemDetailsModalProps> = ({ item, isOpen, onClose }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedItem, setEditedItem] = useState<WardrobeItem | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const { updateWardrobeItem, deleteWardrobeItem } = useStore();

  // Reset editing state when modal opens
  React.useEffect(() => {
    if (isOpen && item) {
      setEditedItem({ ...item });
      setIsEditing(false);
    }
  }, [isOpen, item]);

  if (!isOpen || !item || !editedItem) return null;

  const handleSave = () => {
    if (editedItem) {
      updateWardrobeItem(editedItem.id, editedItem);
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      deleteWardrobeItem(item.id);
      onClose();
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditedItem({ ...editedItem, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="w-full max-w-3xl bg-[#1C1C1C] rounded-3xl border border-white/10 overflow-hidden flex flex-col md:flex-row shadow-2xl relative"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Left: Image Side */}
          <div className="w-full md:w-1/2 relative bg-white aspect-square md:aspect-auto">
            <img
              src={isEditing ? editedItem.image : item.image}
              alt={editedItem.name}
              className="w-full h-full object-cover mix-blend-multiply transition-all"
            />
            {isEditing && (
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center group">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-6 py-3 rounded-xl glass text-white font-medium hover:bg-white/20 transition-all flex items-center gap-2 transform group-hover:scale-105"
                >
                  <Upload className="w-5 h-5" />
                  Upgrade Picture
                </button>
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept="image/*"
                  onChange={handleImageUpload}
                />
              </div>
            )}
            {!isEditing && (
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full bg-black/50 text-white text-xs backdrop-blur-md border border-white/10 uppercase tracking-wider">
                  {item.category}
                </span>
              </div>
            )}
          </div>

          {/* Right: Info / Edit Side */}
          <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col max-h-[80vh] overflow-y-auto hide-scrollbar">
            {!isEditing ? (
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-start mb-2">
                  <p className="font-serif italic text-text-muted text-lg">{item.brand}</p>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="p-2 rounded-full hover:bg-white/5 text-text-muted hover:text-accent transition-colors"
                  >
                    <Edit3 className="w-5 h-5" />
                  </button>
                </div>
                <h2 className="text-3xl font-serif text-white mb-6 leading-tight">{item.name}</h2>
                <div className="bg-[#0b0b0b] rounded-2xl p-6 border border-[#333] mb-6 shadow-inner">
                  <h4 className="text-xs uppercase tracking-widest text-accent mb-2">Color</h4>
                  <div className="flex items-center gap-3 mb-6">
                    <span
                      className="w-6 h-6 rounded-full border border-white/20 shadow-md"
                      style={{ backgroundColor: item.color }}
                    ></span>
                    <span className="text-white capitalize">{item.color}</span>
                  </div>

                  <h4 className="text-xs uppercase tracking-widest text-accent mb-2">Description</h4>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-auto pt-6 border-t border-white/10 flex justify-end">
                  <button
                    onClick={handleDelete}
                    className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition-colors px-4 py-2 hover:bg-red-500/10 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Item
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col h-full space-y-5 animate-in fade-in zoom-in-95 duration-300">
                <h3 className="text-2xl font-serif text-white mb-4">Edit Details</h3>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-[#c6a85d] mb-1">Name</label>
                  <input
                    type="text"
                    value={editedItem.name}
                    onChange={(e) => setEditedItem({ ...editedItem, name: e.target.value })}
                    className="w-full bg-[#0b0b0b] border border-[#333] rounded-lg py-3 px-4 text-white focus:border-[#c6a85d] outline-none transition-all placeholder:text-[#a0a0a0]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-[#c6a85d] mb-1">Brand</label>
                    <input
                      type="text"
                      value={editedItem.brand}
                      onChange={(e) => setEditedItem({ ...editedItem, brand: e.target.value })}
                      className="w-full bg-[#0b0b0b] border border-[#333] rounded-lg py-3 px-4 text-white focus:border-[#c6a85d] outline-none transition-all placeholder:text-[#a0a0a0]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-widest text-[#c6a85d] mb-1">Color</label>
                    <div className="flex items-center bg-[#0b0b0b] border border-[#333] rounded-lg pr-4 overflow-hidden focus-within:border-[#c6a85d] transition-all">
                      <input
                        type="color"
                        value={editedItem.color.startsWith('#') ? editedItem.color : '#000000'} // Basic fallback for color names
                        onChange={(e) => setEditedItem({ ...editedItem, color: e.target.value })}
                        className="w-12 h-12 p-1 bg-transparent cursor-pointer border-none outline-none"
                      />
                      <input
                        type="text"
                        value={editedItem.color}
                        onChange={(e) => setEditedItem({ ...editedItem, color: e.target.value })}
                        className="flex-1 bg-transparent text-white outline-none pl-2 text-sm"
                        placeholder="e.g. Navy, #0A192F"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-[#c6a85d] mb-1">Category</label>
                  <select
                    value={editedItem.category}
                    onChange={(e) => setEditedItem({ ...editedItem, category: e.target.value })}
                    className="w-full bg-[#0b0b0b] border border-[#333] rounded-lg py-3 px-4 text-white focus:border-[#c6a85d] outline-none transition-all appearance-none"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-[#c6a85d] mb-1">Description</label>
                  <textarea
                    value={editedItem.description}
                    onChange={(e) => setEditedItem({ ...editedItem, description: e.target.value })}
                    className="w-full bg-[#0b0b0b] border border-[#333] rounded-lg py-3 px-4 text-white focus:border-[#c6a85d] outline-none transition-all placeholder:text-[#a0a0a0] min-h-[100px] resize-y"
                  />
                </div>

                <div className="mt-auto pt-6 flex gap-3">
                  <button
                    onClick={() => {
                      setEditedItem({ ...item });
                      setIsEditing(false);
                    }}
                    className="flex-1 py-3 rounded-lg border border-[#333] text-white hover:bg-white/5 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex-1 py-3 rounded-lg bg-accent text-primary hover:bg-accent-hover transition-colors font-bold uppercase tracking-wider text-sm shadow-[0_0_15px_rgba(212,175,55,0.2)]"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
