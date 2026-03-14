import { Link, useLocation } from "react-router-dom";
import { Camera, Search, MessageSquare, ShoppingBag, User, Sparkles } from "lucide-react";
import { cn } from "../lib/utils";
import { useStore } from "../store/useStore";

export function Navbar() {
  const location = useLocation();
  const { isAuthenticated } = useStore();

  const navItems = [
    { name: "Try-On", path: "/try-on", icon: Camera },
    { name: "Compare", path: "/comparator", icon: Search },
    { name: "Chat", path: "/chat", icon: MessageSquare },
    { name: "Explore Brands", path: "/explore-brands", icon: ShoppingBag },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center border border-accent/50 group-hover:bg-accent/30 transition-colors">
              <Sparkles className="w-5 h-5 text-accent" />
            </div>
            <span className="font-serif text-2xl font-semibold tracking-wider text-white">AI-Stylist</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-2 text-sm font-medium transition-all duration-300",
                    isActive
                      ? "text-accent"
                      : "text-text-muted hover:text-white"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <Link
                to="/profile"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center border border-white/10 hover:border-accent/50 transition-colors"
                title="Profile"
              >
                <User className="w-5 h-5 text-text-light" />
              </Link>
            ) : (
              <Link
                to="/auth"
                className="px-6 py-2 rounded-xl bg-accent text-primary font-bold hover:bg-accent-hover transition-colors shadow-lg"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
