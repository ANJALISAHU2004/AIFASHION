import { Link } from "react-router-dom";
import { Sparkles, Camera, Search, MessageSquare, Shirt, ArrowRight, ChevronRight, Play } from "lucide-react";
import { motion } from "motion/react";

export function Home() {
  const features = [
    {
      title: "AI Stylist",
      description: "Get personalized accessory and shoe recommendations for any outfit.",
      icon: Sparkles,
      link: "/try-on",
      image: "https://picsum.photos/seed/fashion-ai/600/800",
    },
    {
      title: "Price Comparator",
      description: "Find the best deals across premium e-commerce platforms instantly.",
      icon: Search,
      link: "/comparator",
      image: "https://picsum.photos/seed/fashion-compare/600/800",
    },
    {
      title: "Social Styling",
      description: "Share looks and get feedback from friends in real-time.",
      icon: MessageSquare,
      link: "/chat",
      image: "https://picsum.photos/seed/fashion-social/600/800",
    },
    {
      title: "Smart Wardrobe",
      description: "Digitize your closet with AI-powered tagging and outfit generation.",
      icon: Shirt,
      link: "/wardrobe",
      image: "https://picsum.photos/seed/fashion-wardrobe/600/800",
    },
  ];

  const steps = [
    { title: "Upload Photo", desc: "Start with a clear photo of yourself.", icon: Camera },
    { title: "Choose Outfit", desc: "Select any garment from our catalog or upload your own.", icon: Shirt },
    { title: "Generate Try-On", desc: "Watch our AI seamlessly fit the garment to your body.", icon: Sparkles },
  ];

  const brands = ["GUCCI", "PRADA", "BALENCIAGA", "SAINT LAURENT", "BOTTEGA VENETA", "VALENTINO", "DIOR", "CELINE"];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/fashion-hero/1920/1080?blur=2" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/50 to-primary"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-medium tracking-widest uppercase mb-6">
              The Future of Fashion
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium tracking-tight text-white mb-6 leading-tight">
              Try Any Outfit. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-hover italic">Instantly.</span>
            </h1>
            <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto mb-10 font-light">
              Experience the world's most advanced AI-powered virtual styling and wardrobe assistant. Elevate your personal style with unprecedented precision.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/try-on" 
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-accent to-accent-hover text-primary font-medium tracking-wide hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all duration-300 flex items-center justify-center gap-2"
              >
                Start Virtual Try-On
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link 
                to="/comparator" 
                className="w-full sm:w-auto px-8 py-4 rounded-full glass text-white font-medium tracking-wide hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Explore Brands
                <Play className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Brand Carousel */}
      <section className="py-12 border-y border-white/5 bg-secondary/30 overflow-hidden">
        <div className="flex space-x-16 animate-[marquee_30s_linear_infinite] whitespace-nowrap opacity-50">
          {[...brands, ...brands].map((brand, i) => (
            <span key={i} className="text-2xl font-serif tracking-[0.2em] text-white">
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">The Process</h2>
          <div className="w-24 h-1 bg-accent mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent z-0"></div>
          
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 rounded-full glass-card flex items-center justify-center mb-8 relative group">
                  <div className="absolute inset-0 rounded-full bg-accent/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <Icon className="w-8 h-8 text-accent relative z-10" />
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary border border-accent/50 flex items-center justify-center text-xs font-mono text-accent">
                    0{index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-serif text-white mb-3">{step.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed max-w-[250px]">{step.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-32 bg-secondary/20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div>
              <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">Platform Features</h2>
              <div className="w-24 h-1 bg-accent rounded-full"></div>
            </div>
            <p className="text-text-muted max-w-md mt-6 md:mt-0 text-sm">
              Discover a suite of intelligent tools designed to revolutionize how you interact with fashion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-2xl glass-card border-white/10 hover:border-accent/30 transition-colors duration-500"
                >
                  <div className="absolute inset-0 z-0">
                    <img 
                      src={feature.image} 
                      alt={feature.title} 
                      className="w-full h-full object-cover opacity-20 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
                  </div>
                  
                  <div className="relative z-10 p-8 md:p-12 h-full flex flex-col justify-end min-h-[400px]">
                    <div className="w-12 h-12 rounded-full glass flex items-center justify-center mb-6 border-accent/30">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <h3 className="text-3xl font-serif text-white mb-4">{feature.title}</h3>
                    <p className="text-text-muted mb-8 max-w-sm">{feature.description}</p>
                    <Link 
                      to={feature.link}
                      className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-accent transition-colors w-fit"
                    >
                      Explore Feature <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
