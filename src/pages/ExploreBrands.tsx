import React from "react";
import { Search, ShoppingBag, ExternalLink, Filter, Star } from "lucide-react";
import { motion } from "motion/react";

const brands = [
  {
    id: 1,
    name: "SAINT LAURENT",
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800",
    description: "Iconic French luxury fashion house known for modern elegance.",
    tags: ["Bags", "Shoes", "Ready-to-wear"]
  },
  {
    id: 2,
    name: "GUCCI",
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1558769132-cb1fac0840c2?q=80&w=800",
    description: "Italian luxury brand of fashion and leather goods.",
    tags: ["Accessories", "Apparel", "Footwear"]
  },
  {
    id: 3,
    name: "PRADA",
    category: "Designer",
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=800",
    description: "Italian luxury fashion house specializing in leather handbags, travel accessories, shoes, ready-to-wear, perfumes and other fashion accessories.",
    tags: ["Handbags", "Shoes", "Accessories"]
  },
  {
    id: 4,
    name: "ZARA",
    category: "High Street",
    image: "https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=800",
    description: "Spanish apparel retailer specializing in fast fashion.",
    tags: ["Trendy", "Affordable", "Everyday"]
  },
  {
    id: 5,
    name: "NIKE",
    category: "Sportswear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800",
    description: "American multinational corporation that is engaged in the design, development, manufacturing, and worldwide marketing and sales of footwear, apparel, equipment, accessories, and services.",
    tags: ["Sneakers", "Activewear", "Athletic"]
  },
  {
    id: 6,
    name: "EVERLANE",
    category: "Sustainable",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=800",
    description: "American clothing retailer that focuses on pricing transparency and ethical factories.",
    tags: ["Basics", "Ethical", "Minimalist"]
  }
];

export function ExploreBrands() {
  return (
    <div className="min-h-screen pt-24 pb-12 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-serif text-white mb-2">Explore Brands</h1>
          <p className="text-text-muted">Discover new collections from your favorite designers.</p>
        </div>
        
        <div className="flex gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input 
              type="text" 
              placeholder="Search brands..." 
              className="w-full md:w-64 pl-10 pr-4 py-2 rounded-full bg-secondary border border-white/10 text-white focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <button className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
            <Filter className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {brands.map((brand, idx) => (
          <motion.div 
            key={brand.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card rounded-3xl overflow-hidden border-white/10 hover:border-accent/30 transition-all group cursor-pointer flex flex-col"
          >
            <div className="h-48 relative overflow-hidden">
              <img 
                src={brand.image} 
                alt={brand.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-accent font-medium mb-1 block">{brand.category}</span>
                  <h3 className="text-xl font-serif text-white">{brand.name}</h3>
                </div>
                <button className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-accent hover:text-primary transition-colors text-white">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <p className="text-sm text-text-muted mb-6 flex-1">{brand.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {brand.tags.map(tag => (
                  <span key={tag} className="text-[10px] px-2 py-1 rounded-full bg-white/5 text-white/70 border border-white/10">
                    {tag}
                  </span>
                ))}
              </div>
              
              <button className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-colors flex items-center justify-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                View Collection
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
