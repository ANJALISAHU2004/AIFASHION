import React from "react";
import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { WardrobeItem, WardrobeCard } from "./WardrobeCard";

interface CategoryViewProps {
  category: string;
  items: WardrobeItem[];
  onBack: () => void;
  onDelete: (id: string) => void;
}

export const CategoryView: React.FC<CategoryViewProps> = ({ category, items, onBack, onDelete }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="w-full"
    >
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-text-muted hover:text-white transition-colors mb-8 text-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Categories
      </button>
      
      <div className="mb-8">
        <h2 className="text-3xl font-serif text-white mb-2">{category}</h2>
        <p className="text-text-muted">You have {items.length} item{items.length !== 1 ? 's' : ''} in this category.</p>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((item, index) => (
            <WardrobeCard key={item.id} item={item} onDelete={onDelete} />
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-2xl p-12 text-center border-white/10">
          <p className="text-text-muted">No items in this category yet. Add some to get started!</p>
        </div>
      )}
    </motion.div>
  );
}
