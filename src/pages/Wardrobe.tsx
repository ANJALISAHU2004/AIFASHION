import { useState } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AddItemModal } from "../components/wardrobe/AddItemModal";
import { CategoryView } from "../components/wardrobe/CategoryView";
import { WardrobeItem, WardrobeCard } from "../components/wardrobe/WardrobeCard";
import { ItemDetailsModal } from "../components/wardrobe/ItemDetailsModal";
import { useStore } from "../store/useStore";

const INITIAL_CATEGORIES = [
  { name: "Tops", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=800" },
  { name: "Bottoms", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800" },
  { name: "Dresses", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800" },
  { name: "Shoes", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=800" },
  { name: "Watches", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=800" },
  { name: "Jewelry", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800" },
  { name: "Bags", image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=800" },
  { name: "Accessories", image: "https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=800" },
];

const MOCK_ITEMS: WardrobeItem[] = [
  {
    id: "1",
    name: "White Silk Blouse",
    category: "Tops",
    brand: "Everlane",
    color: "White",
    description: "A classic white silk blouse, perfect for office or evening wear.",
    image: "https://picsum.photos/seed/top-1/400/400"
  },
  {
    id: "2",
    name: "Black Tailored Trousers",
    category: "Bottoms",
    brand: "Theory",
    color: "Black",
    description: "High-waisted black tailored trousers with a straight leg fit.",
    image: "https://picsum.photos/seed/bottom-1/400/400"
  }
];

export function Wardrobe({ isProfileView = false }: { isProfileView?: boolean }) {
  const [isUploading, setIsUploading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<WardrobeItem | null>(null);

  const { wardrobeItems: items, addWardrobeItems, deleteWardrobeItem } = useStore();

  const handleAddItems = (newItems: Omit<WardrobeItem, "id">[]) => {
    addWardrobeItems(newItems);
  };

  const handleDeleteItem = (id: string) => {
    deleteWardrobeItem(id);
  };

  const getCategoryCount = (categoryName: string) => {
    return items.filter(item => item.category === categoryName).length;
  };

  return (
    <div className={isProfileView ? "w-full px-4 sm:px-6 lg:px-8 relative" : "min-h-screen pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative"}>
      {!isProfileView && (
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-serif text-white mb-2">Smart Wardrobe</h1>
            <p className="text-text-muted">Digitize and organize your closet with AI.</p>
          </div>

          <button
            onClick={() => setIsUploading(true)}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-accent to-accent-hover text-primary font-medium tracking-wide hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add New Item
          </button>
        </div>
      )}

      {isProfileView && (
        <div className="flex justify-end mb-6">
          <button
            onClick={() => setIsUploading(true)}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-accent to-accent-hover text-primary font-medium tracking-wide hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add New Item
          </button>
        </div>
      )}

      <AnimatePresence mode="wait">
        {isProfileView ? (
          <div className="space-y-12">
            {INITIAL_CATEGORIES.map(category => {
              const categoryItems = items.filter(item => item.category === category.name);
              if (categoryItems.length === 0) return null;
              return (
                <div key={category.name} className="flex flex-col">
                  <h2 className="text-2xl font-serif text-white mb-4 pl-2 border-l-4 border-accent">{category.name}</h2>
                  <div className="flex overflow-x-auto pb-6 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 snap-x snap-mandatory hide-scrollbar gap-6">
                    {categoryItems.map(item => (
                      <div key={item.id} className="min-w-[240px] max-w-[280px] snap-center shrink-0">
                        <WardrobeCard item={item} onDelete={handleDeleteItem} onClick={setSelectedItem} />
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
            {items.length === 0 && (
              <div className="text-center py-12">
                <p className="text-text-muted mb-4">Your wardrobe is empty.</p>
                <button
                  onClick={() => setIsUploading(true)}
                  className="px-6 py-2 rounded-lg border border-accent text-accent hover:bg-accent hover:text-primary transition-colors inline-block"
                >
                  Add Your First Item
                </button>
              </div>
            )}
          </div>
        ) : selectedCategory ? (
          <CategoryView
            key="category-view"
            category={selectedCategory}
            items={items.filter(item => item.category === selectedCategory)}
            onBack={() => setSelectedCategory(null)}
            onDelete={handleDeleteItem}
          />
        ) : (
          <motion.div
            key="category-grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {INITIAL_CATEGORIES.map((cat, index) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedCategory(cat.name)}
                className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent"></div>

                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <h3 className="text-xl font-serif text-white mb-1">{cat.name}</h3>
                  <p className="text-sm text-accent font-medium">{getCategoryCount(cat.name)} Items</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AddItemModal
        isOpen={isUploading}
        onClose={() => setIsUploading(false)}
        onAddItems={handleAddItems}
      />

      <ItemDetailsModal
        item={selectedItem}
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
