import React from "react";
import { Share2, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

export interface WardrobeItem {
  id: string;
  name: string;
  category: string;
  brand: string;
  color: string;
  description: string;
  image: string;
}

interface WardrobeCardProps {
  item: WardrobeItem;
  onDelete?: (id: string) => void;
  onClick?: (item: WardrobeItem) => void;
}

export const WardrobeCard: React.FC<WardrobeCardProps> = ({ item, onDelete, onClick }) => {
  const navigate = useNavigate();

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate("/chat", { state: { sharedImage: item.image, message: `Hey! What do you think of this ${item.name} from my wardrobe?` } });
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDelete) {
      onDelete(item.id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => onClick && onClick(item)}
      className="glass-card rounded-2xl overflow-hidden border-white/10 group hover:border-accent/30 transition-all duration-300 flex flex-col relative cursor-pointer"
    >
      <div className="relative aspect-square bg-white overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"></div>
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <button
            onClick={handleShare}
            className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-accent hover:text-primary transition-colors border border-white/10"
            title="Share for review"
          >
            <Share2 className="w-4 h-4" />
          </button>
          {onDelete && (
            <button
              onClick={handleDelete}
              className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:bg-red-500 transition-colors border border-white/10"
              title="Delete item"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 translate-y-2 group-hover:translate-y-0 text-white">
          <p className="text-xs font-medium">Click to see details</p>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs font-serif italic text-text-muted mb-1">{item.brand}</p>
        <h3 className="text-sm font-medium text-white mb-1 line-clamp-1">{item.name}</h3>
        <p className="text-xs text-text-muted line-clamp-2">{item.description}</p>
        <div className="mt-auto pt-3 flex items-center gap-2">
          <span className="w-3 h-3 rounded-full border border-white/20" style={{ backgroundColor: item.color }}></span>
          <span className="text-[10px] text-text-muted uppercase tracking-wider">{item.color}</span>
        </div>
      </div>
    </motion.div>
  );
}
