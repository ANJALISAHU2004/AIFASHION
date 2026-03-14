import { Link } from "react-router-dom";
import { Sparkles, Instagram, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t border-white/5 pt-16 pb-8 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-accent" />
              <span className="font-serif text-2xl font-semibold tracking-wider text-white">AI-Stylist</span>
            </Link>
            <p className="text-text-muted max-w-md text-sm leading-relaxed">
              A premium AI-powered fashion platform. Try on outfits virtually, receive personalized styling suggestions, and elevate your wardrobe with intelligent fashion technology.
            </p>
          </div>
          
          <div>
            <h4 className="font-serif text-lg text-white mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-text-muted">
              <li><Link to="/try-on" className="hover:text-accent transition-colors">Virtual Try-On</Link></li>
              <li><Link to="/comparator" className="hover:text-accent transition-colors">Price Compare</Link></li>
              <li><Link to="/wardrobe" className="hover:text-accent transition-colors">Smart Wardrobe</Link></li>
              <li><Link to="/chat" className="hover:text-accent transition-colors">Social Styling</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-white mb-6">Connect</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="w-10 h-10 rounded-full bg-primary flex items-center justify-center border border-white/10 hover:border-accent/50 hover:text-accent transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary flex items-center justify-center border border-white/10 hover:border-accent/50 hover:text-accent transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-primary flex items-center justify-center border border-white/10 hover:border-accent/50 hover:text-accent transition-all">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
            <ul className="space-y-4 text-sm text-text-muted">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-muted">
          <p>&copy; {new Date().getFullYear()} AI-Stylist Fashion Tech. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
