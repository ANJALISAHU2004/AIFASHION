import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useStore } from "../store/useStore";

export const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const login = useStore((state) => state.login);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login();
    navigate("/");
  };

  const handleGoogleSignIn = () => {
    login();
    navigate("/");
  };

  const handleAppleSignIn = () => {
    login();
    navigate("/");
  };

  return (
    <div className="bg-[#0b0b0b] font-sans text-white antialiased min-h-screen">
      <div
        className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden"
        style={{
          backgroundImage: "linear-gradient(rgba(11, 11, 11, 0.8), rgba(11, 11, 11, 0.8)), url(https://lh3.googleusercontent.com/aida-public/AB6AXuDVUjtoE6uh1JtAmgg9zGDBgNGnnp1Rq2pCcOgg8lXw-hAO1er0KgIbCIjHro6vb1K0S0uobPJalnizg8rTDLYzyOF3gYxN0QQB7AxZ83gB8Vqs-MMf5jMTppkl-UfwgGOeVNnRXSh_K7aiY7_liPXi71rM4aimwt2Bv_aJfY3A9qCWlTM3cxOelnlcAL9iors8PiB2Brh6hGCfiJCu9pRiE4mm9Yo78Dr3fRmf2-1SjeO7OyOOLmVYubjCWGBTF5Alv38PWzpLPwM)",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        {/* Removed Top Navigation as requested */}

        {/* Auth Container */}
        <div className="w-full max-w-[480px] px-6 py-12 z-10 relative">
          <div
            className="rounded-xl p-8 md:p-12 shadow-2xl border border-[#c6a85d]/20"
            style={{
              background: "rgba(30, 27, 20, 0.6)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)"
            }}
          >
            {/* Header */}
            <div className="mb-10 text-center">
              <h2 className="text-4xl font-serif mb-3 text-[#F5F5F5]">
                {isLogin ? "Welcome Back" : "Create Account"}
              </h2>
              <p className="text-[#a0a0a0] text-sm tracking-wide uppercase">
                {isLogin ? "Enter your credentials to access the maison" : "Join the exclusive community"}
              </p>
            </div>

            {/* Auth Form */}
            <form className="space-y-6" onSubmit={handleSubmit}>
              {!isLogin && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-[#c6a85d] mb-2">Full Name</label>
                  <div className="relative">
                    {/* <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#a0a0a0] text-lg">person</span> */}
                    <input
                      className="w-full bg-[#1C1C1C] border border-[#333] rounded-lg py-4 pl-12 pr-4 text-white focus:border-[#c6a85d] focus:ring-1 focus:ring-[#c6a85d] outline-none transition-all placeholder:text-[#a0a0a0]"
                      placeholder="Alexander Wang"
                      type="text"
                    />
                  </div>
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-[#c6a85d] mb-2">Email Address</label>
                <div className="relative">
                  {/* <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#a0a0a0] text-lg">mail</span> */}
                  <input
                    className="w-full bg-[#1C1C1C] border border-[#333] rounded-lg py-4 pl-12 pr-4 text-white focus:border-[#c6a85d] focus:ring-1 focus:ring-[#c6a85d] outline-none transition-all placeholder:text-[#a0a0a0] [&:-webkit-autofill]:text-white [&:-webkit-autofill]:bg-[#1C1C1C]"
                    placeholder="alexander@couture.com"
                    type="email"
                    required
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-semibold uppercase tracking-widest text-[#c6a85d]">Password</label>
                  {isLogin && (
                    <Link className="text-xs text-[#a0a0a0] hover:text-[#c6a85d] transition-colors uppercase tracking-tighter" to="/forgot-password">Forgot Password?</Link>
                  )}
                </div>
                <div className="relative">
                  {/* <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#a0a0a0] text-lg">lock</span> */}
                  <input
                    className="w-full bg-[#1C1C1C] border border-[#333] rounded-lg py-4 pl-12 pr-12 text-white focus:border-[#c6a85d] focus:ring-1 focus:ring-[#c6a85d] outline-none transition-all placeholder:text-[#a0a0a0] [&:-webkit-autofill]:text-white [&:-webkit-autofill]:bg-[#1C1C1C]"
                    placeholder="••••••••••••"
                    type={showPassword ? "text" : "password"}
                    required
                  />
                  <button
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#a0a0a0] hover:text-[#c6a85d] transition-colors cursor-pointer"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>
              <button
                className="w-full bg-[#c6a85d] hover:bg-[#c6a85d]/90 text-[#0b0b0b] font-bold py-4 rounded-lg uppercase tracking-[0.2em] shadow-lg shadow-[#c6a85d]/10 transition-all transform active:scale-[0.98] cursor-pointer"
                type="submit"
              >
                {isLogin ? "Sign In" : "Sign Up"}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-10">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#333]"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-[#1e1b14] px-4 text-[#a0a0a0] tracking-widest leading-none" style={{ background: 'rgba(30, 27, 20, 1)' }}>Or continue with</span>
              </div>
            </div>

            {/* Social Logins */}
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={handleGoogleSignIn}
                className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-[#333] py-3 rounded-lg transition-all cursor-pointer"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#ffffff"></path>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#ffffff"></path>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.26c.81.58 1.69.96 2.66 1.18z" fill="#ffffff"></path>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#ffffff"></path>
                </svg>
                <span className="text-xs font-bold uppercase tracking-widest text-[#F5F5F5]">Google</span>
              </button>
              <button
                onClick={handleAppleSignIn}
                className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-[#333] py-3 rounded-lg transition-all cursor-pointer"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path d="M17.05 20.28c-.96.95-2.11 2.22-3.83 2.22-1.66 0-2.18-1.02-4.14-1.02-1.96 0-2.58 1.02-4.13 1.02-1.61 0-2.86-1.28-3.83-2.22-3.57-3.48-3.07-8.91-1.01-11.83 1.02-1.44 2.5-2.35 4.13-2.35 1.28 0 2.22.68 3.2 1.1 1.08-.42 2.1-.88 3.4-.88 1.48 0 2.82.78 3.65 1.95-3.02 1.63-2.54 5.92.51 7.32-.59 1.44-1.28 2.87-2.45 4.68zM12.03 5.35c-.06-1.89 1.58-3.66 3.35-3.85.22 2.14-1.96 4.02-3.35 3.85z" fill="#ffffff"></path>
                </svg>
                <span className="text-xs font-bold uppercase tracking-widest text-[#F5F5F5]">Apple</span>
              </button>
            </div>

            {/* Footer */}
            <div className="mt-10 text-center">
              <p className="text-sm text-[#a0a0a0]">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button
                  className="text-[#c6a85d] font-bold hover:underline transition-all ml-1 underline-offset-4 cursor-pointer"
                  onClick={() => setIsLogin(!isLogin)}
                  type="button"
                >
                  {isLogin ? "Create an Account" : "Sign In"}
                </button>
              </p>
            </div>
          </div>

          {/* Bottom Links */}
          <div className="mt-8 flex justify-center gap-6 text-[10px] uppercase tracking-[0.25em] text-[#a0a0a0]">
            <a className="hover:text-[#c6a85d]" href="#">Privacy Policy</a>
            <span className="text-[#333]">|</span>
            <a className="hover:text-[#c6a85d]" href="#">Terms of Service</a>
            <span className="text-[#333]">|</span>
            <a className="hover:text-[#c6a85d]" href="#">Cookie Preferences</a>
          </div>
        </div>

        {/* Decorative Corner Element */}
        <div className="hidden lg:block absolute bottom-12 right-12 z-0 pointer-events-none">
          <div className="flex flex-col items-end">
            <span className="text-[#c6a85d]/30 font-serif italic text-6xl opacity-50">Elegance</span>
            <span className="text-[#c6a85d]/30 font-serif italic text-6xl opacity-50 -mt-4">Defined</span>
          </div>
        </div>
      </div>
    </div>
  );
};
