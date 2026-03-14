import { useState, useEffect } from "react";
import { Search, Filter, Star, AlertTriangle, ExternalLink, ChevronDown, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";
import { useLocation, useNavigate } from "react-router-dom";

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Classic Leather Tote",
    brand: "Michael Kors",
    price: 298,
    rating: 4.8,
    reviews: 1240,
    source: "Amazon",
    image: "https://picsum.photos/seed/bag-2/400/400",
    category: "Bags",
    rank: "top", // top, premium, lower
  },
  {
    id: 2,
    name: "Quilted Crossbody",
    brand: "Guess",
    price: 125,
    rating: 4.5,
    reviews: 850,
    source: "Myntra",
    image: "https://picsum.photos/seed/bag-3/400/400",
    category: "Bags",
    rank: "top",
  },
  {
    id: 3,
    name: "Designer Monogram Bag",
    brand: "Gucci",
    price: 1850,
    rating: 4.9,
    reviews: 320,
    source: "Farfetch",
    image: "https://picsum.photos/seed/bag-4/400/400",
    category: "Bags",
    rank: "premium",
  },
  {
    id: 4,
    name: "Faux Leather Satchel",
    brand: "Generic",
    price: 45,
    rating: 3.2,
    reviews: 120,
    source: "Flipkart",
    image: "https://picsum.photos/seed/bag-5/400/400",
    category: "Bags",
    rank: "lower",
  },
  {
    id: 5,
    name: "Suede Ankle Boots",
    brand: "Steve Madden",
    price: 140,
    rating: 4.6,
    reviews: 540,
    source: "Amazon",
    image: "https://picsum.photos/seed/shoes-2/400/400",
    category: "Shoes",
    rank: "top",
  },
  {
    id: 6,
    name: "Crystal Drop Earrings",
    brand: "Swarovski",
    price: 185,
    rating: 4.7,
    reviews: 890,
    source: "Ajio",
    image: "https://picsum.photos/seed/jewelry-2/400/400",
    category: "Jewelry",
    rank: "top",
  },
];

export function Comparator() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const categories = ["All", "Bags", "Shoes", "Jewelry", "Watches"];
  
  const location = useLocation();
  const navigate = useNavigate();
  const compareItem = location.state?.compareItem;

  useEffect(() => {
    if (compareItem) {
      // Generate mock comparison data for the specific item
      const basePrice = Math.floor(Math.random() * 1000) + 500;
      const mockComparisons = [
        { id: 101, name: compareItem.name, brand: compareItem.brand, price: basePrice, rating: 4.9, reviews: 128, source: "Farfetch", rank: "top", image: compareItem.image, category: compareItem.category },
        { id: 102, name: compareItem.name, brand: compareItem.brand, price: Math.floor(basePrice * 1.05), rating: 4.8, reviews: 84, source: "Mytheresa", rank: "premium", image: compareItem.image, category: compareItem.category },
        { id: 103, name: compareItem.name, brand: compareItem.brand, price: Math.floor(basePrice * 0.95), rating: 4.6, reviews: 42, source: "Net-a-Porter", rank: "top", image: compareItem.image, category: compareItem.category },
        { id: 104, name: compareItem.name, brand: compareItem.brand, price: Math.floor(basePrice * 1.1), rating: 5.0, reviews: 215, source: "SSENSE", rank: "top", image: compareItem.image, category: compareItem.category },
        { id: 105, name: compareItem.name, brand: compareItem.brand, price: Math.floor(basePrice * 0.8), rating: 3.5, reviews: 12, source: "Amazon", rank: "lower", image: compareItem.image, category: compareItem.category },
      ];
      setProducts(mockComparisons);
    } else {
      setProducts(MOCK_PRODUCTS);
    }
  }, [compareItem]);

  return (
    <div className="min-h-screen pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          {compareItem && (
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-text-muted hover:text-white transition-colors mb-4 text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Try-On
            </button>
          )}
          <h1 className="text-4xl font-serif text-white mb-2">
            {compareItem ? "Price Comparison" : "Price Comparator"}
          </h1>
          <p className="text-text-muted">
            {compareItem 
              ? `Comparing prices across retailers for ${compareItem.name}`
              : "Find the best deals across premium retailers."}
          </p>
        </div>
        
        {!compareItem && (
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input 
                type="text" 
                placeholder="Search accessories..." 
                className="w-full pl-10 pr-4 py-2 rounded-full glass border-white/10 text-sm text-white focus:outline-none focus:border-accent/50 transition-colors"
              />
            </div>
            <button className="w-10 h-10 rounded-full glass flex items-center justify-center border-white/10 hover:border-accent/50 hover:text-accent transition-colors shrink-0">
              <Filter className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Filters */}
      {!compareItem && (
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border",
                activeCategory === cat 
                  ? "bg-accent text-primary border-accent" 
                  : "glass border-white/10 text-text-muted hover:text-white hover:border-white/30"
              )}
            >
              {cat}
            </button>
          ))}
          
          <div className="ml-auto flex items-center gap-2 text-sm text-text-muted">
            <span>Sort by:</span>
            <button className="flex items-center gap-1 font-medium text-white hover:text-accent transition-colors">
              Smart Ranking <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.filter(p => activeCategory === "All" || p.category === activeCategory || compareItem).map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card rounded-2xl overflow-hidden border-white/10 group hover:border-accent/30 transition-all duration-300 flex flex-col"
          >
            <div className="relative aspect-square bg-white overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              
              {/* Ranking Badge */}
              <div className="absolute top-3 left-3">
                {product.rank === "top" && (
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-green-500/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider shadow-lg">
                    <Star className="w-3 h-3 fill-white" /> Top Pick
                  </div>
                )}
                {product.rank === "premium" && (
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent/90 backdrop-blur-md text-primary text-[10px] font-bold uppercase tracking-wider shadow-lg">
                    <Star className="w-3 h-3 fill-primary" /> Premium
                  </div>
                )}
                {product.rank === "lower" && (
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-500/90 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider shadow-lg">
                    <AlertTriangle className="w-3 h-3" /> Caution
                  </div>
                )}
              </div>
              
              <div className="absolute top-3 right-3 px-2 py-1 rounded bg-black/50 backdrop-blur-md text-white text-[10px] font-medium border border-white/10">
                {product.source}
              </div>
            </div>
            
            <div className="p-5 flex flex-col flex-1">
              <p className="text-xs font-serif italic text-text-muted mb-1">{product.brand}</p>
              <h3 className="text-base font-medium text-white mb-2 line-clamp-2 leading-tight">{product.name}</h3>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1 text-accent">
                  <Star className="w-3.5 h-3.5 fill-accent" />
                  <span className="text-sm font-medium text-white">{product.rating}</span>
                </div>
                <span className="text-xs text-text-muted">({product.reviews})</span>
              </div>
              
              <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/10">
                <span className="text-xl font-serif font-medium text-white">${product.price}</span>
                <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
