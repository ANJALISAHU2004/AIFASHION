/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { TryOn } from "./pages/TryOn";
import { Comparator } from "./pages/Comparator";
import { Chat } from "./components/chat/Chat";
import { Wardrobe } from "./pages/Wardrobe";
import { Profile } from "./pages/Profile";
import { ExploreBrands } from "./pages/ExploreBrands";
import { TryOnProvider } from "./context/TryOnContext";
import { Auth } from "./pages/Auth";
import { ForgotPassword } from "./pages/ForgotPassword";

function AppContent() {
  const location = useLocation();
  const isAuthPage = location.pathname === "/auth" || location.pathname === "/forgot-password";

  return (
    <div className="min-h-screen bg-primary text-text-light font-sans selection:bg-accent/30 selection:text-accent">
      {!isAuthPage && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/try-on" element={<TryOn />} />
          <Route path="/comparator" element={<Comparator />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/wardrobe" element={<Wardrobe />} />
          <Route path="/explore-brands" element={<ExploreBrands />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Routes>
      </main>
      {!isAuthPage && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <TryOnProvider>
      <Router>
        <AppContent />
      </Router>
    </TryOnProvider>
  );
}
