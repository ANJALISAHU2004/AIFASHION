import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowLeft, Mail, KeyRound, CheckCircle2 } from "lucide-react";

export const ForgotPassword: React.FC = () => {
  const [step, setStep] = useState<'email' | 'code' | 'reset' | 'success'>('email');
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // Mock sending code to email
    setStep('code');
  };

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code) return;
    // Mock verifying code
    setStep('reset');
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    // Mock reset password
    setStep('success');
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
        <div className="w-full max-w-[480px] px-6 py-12 z-10 relative">
          <div
            className="rounded-xl p-8 md:p-12 shadow-2xl border border-[#c6a85d]/20 relative"
            style={{
              background: "rgba(30, 27, 20, 0.6)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)"
            }}
          >
            {/* Back Button */}
            {step !== 'success' && (
              <button
                onClick={() => navigate("/auth")}
                className="absolute top-6 left-6 text-[#a0a0a0] hover:text-[#c6a85d] transition-colors flex items-center gap-2 cursor-pointer"
              >
                <ArrowLeft size={18} />
                <span className="text-xs uppercase tracking-widest font-semibold">Back</span>
              </button>
            )}

            {/* Header */}
            <div className="mb-10 mt-6 text-center">
              {step === 'email' && (
                <>
                  <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-[#1C1C1C] border border-[#333] flex items-center justify-center text-[#c6a85d]">
                      <Mail size={28} />
                    </div>
                  </div>
                  <h2 className="text-3xl font-serif mb-3 text-[#F5F5F5]">Forgot Password</h2>
                  <p className="text-[#a0a0a0] text-sm tracking-wide">
                    Enter your email to receive a reset code
                  </p>
                </>
              )}
              {step === 'code' && (
                <>
                  <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-[#1C1C1C] border border-[#333] flex items-center justify-center text-[#c6a85d]">
                      <KeyRound size={28} />
                    </div>
                  </div>
                  <h2 className="text-3xl font-serif mb-3 text-[#F5F5F5]">Enter Code</h2>
                  <p className="text-[#a0a0a0] text-sm tracking-wide">
                    We've sent a 6-digit code to <br /><span className="text-white">{email}</span>
                  </p>
                </>
              )}
              {step === 'reset' && (
                <>
                  <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-[#1C1C1C] border border-[#333] flex items-center justify-center text-[#c6a85d]">
                      <KeyRound size={28} />
                    </div>
                  </div>
                  <h2 className="text-3xl font-serif mb-3 text-[#F5F5F5]">New Password</h2>
                  <p className="text-[#a0a0a0] text-sm tracking-wide">
                    Enter your new secure password
                  </p>
                </>
              )}
              {step === 'success' && (
                <>
                  <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-[#c6a85d]/20 border border-[#c6a85d]/50 flex items-center justify-center text-[#c6a85d]">
                      <CheckCircle2 size={32} />
                    </div>
                  </div>
                  <h2 className="text-3xl font-serif mb-3 text-[#F5F5F5]">Password Reset</h2>
                  <p className="text-[#a0a0a0] text-sm tracking-wide">
                    Your password has been successfully updated. You can now sign in.
                  </p>
                </>
              )}
            </div>

            {/* Forms */}
            {step === 'email' && (
              <form className="space-y-6" onSubmit={handleEmailSubmit}>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-[#c6a85d] mb-2">Email Address</label>
                  <input
                    className="w-full bg-[#1C1C1C] border border-[#333] rounded-lg py-4 px-4 text-white focus:border-[#c6a85d] focus:ring-1 focus:ring-[#c6a85d] outline-none transition-all placeholder:text-[#a0a0a0] [&:-webkit-autofill]:text-white [&:-webkit-autofill]:bg-[#1C1C1C]"
                    placeholder="alexander@couture.com"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <button
                  className="w-full bg-[#c6a85d] hover:bg-[#c6a85d]/90 text-[#0b0b0b] font-bold py-4 rounded-lg uppercase tracking-[0.2em] shadow-lg shadow-[#c6a85d]/10 transition-all transform active:scale-[0.98] cursor-pointer"
                  type="submit"
                >
                  Send Code
                </button>
              </form>
            )}

            {step === 'code' && (
              <form className="space-y-6" onSubmit={handleCodeSubmit}>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-[#c6a85d] mb-2">Verification Code</label>
                  <input
                    className="w-full bg-[#1C1C1C] border border-[#333] rounded-lg py-4 px-4 text-center text-2xl tracking-[0.5em] text-white focus:border-[#c6a85d] focus:ring-1 focus:ring-[#c6a85d] outline-none transition-all placeholder:text-[#a0a0a0]"
                    placeholder="••••••"
                    type="text"
                    maxLength={6}
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    required
                  />
                </div>
                <button
                  className="w-full bg-[#c6a85d] hover:bg-[#c6a85d]/90 text-[#0b0b0b] font-bold py-4 rounded-lg uppercase tracking-[0.2em] shadow-lg shadow-[#c6a85d]/10 transition-all transform active:scale-[0.98] cursor-pointer"
                  type="submit"
                >
                  Verify Code
                </button>
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => { alert("Code resent!"); }}
                    className="text-xs text-[#a0a0a0] hover:text-[#c6a85d] transition-colors"
                  >
                    Didn't receive the code? Resend
                  </button>
                </div>
              </form>
            )}

            {step === 'reset' && (
              <form className="space-y-6" onSubmit={handlePasswordSubmit}>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-[#c6a85d] mb-2">New Password</label>
                  <div className="relative">
                    <input
                      className="w-full bg-[#1C1C1C] border border-[#333] rounded-lg py-4 pl-4 pr-12 text-white focus:border-[#c6a85d] focus:ring-1 focus:ring-[#c6a85d] outline-none transition-all placeholder:text-[#a0a0a0]"
                      placeholder="••••••••••••"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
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
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-[#c6a85d] mb-2">Confirm Password</label>
                  <div className="relative">
                    <input
                      className="w-full bg-[#1C1C1C] border border-[#333] rounded-lg py-4 pl-4 pr-12 text-white focus:border-[#c6a85d] focus:ring-1 focus:ring-[#c6a85d] outline-none transition-all placeholder:text-[#a0a0a0]"
                      placeholder="••••••••••••"
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                    <button
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#a0a0a0] hover:text-[#c6a85d] transition-colors cursor-pointer"
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>
                <button
                  className="w-full bg-[#c6a85d] hover:bg-[#c6a85d]/90 text-[#0b0b0b] font-bold py-4 rounded-lg uppercase tracking-[0.2em] shadow-lg shadow-[#c6a85d]/10 transition-all transform active:scale-[0.98] cursor-pointer mt-4"
                  type="submit"
                >
                  Reset Password
                </button>
              </form>
            )}

            {step === 'success' && (
              <div className="space-y-6">
                <button
                  onClick={() => navigate("/auth")}
                  className="w-full bg-[#c6a85d] hover:bg-[#c6a85d]/90 text-[#0b0b0b] font-bold py-4 rounded-lg uppercase tracking-[0.2em] shadow-lg shadow-[#c6a85d]/10 transition-all transform active:scale-[0.98] cursor-pointer"
                >
                  Back to Login
                </button>
              </div>
            )}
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
