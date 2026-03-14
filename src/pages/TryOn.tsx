import React, { useState } from "react";
import { Upload, Camera, Sparkles, Plus, Check, Loader2, Shirt, AlertCircle, Download, Share2, Grid } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";
import { GoogleGenAI } from "@google/genai";
import { client } from "@gradio/client";
import { useNavigate } from "react-router-dom";
import { useTryOn } from "../context/TryOnContext";
import { useStore } from "../store/useStore";

export function TryOn() {
  const {
    userImage, setUserImage,
    clothingImage, setClothingImage,
    resultImage, setResultImage,
    isGenerating, setIsGenerating,
    generated, setGenerated,
    error, setError,
    stylistItems, setStylistItems
  } = useTryOn();

  const navigate = useNavigate();
  const { addStylingHistory, wardrobeItems } = useStore();
  const [showWardrobeModal, setShowWardrobeModal] = useState(false);

  const resizeImage = (dataUrl: string, maxWidth = 1024, maxHeight = 1024): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.8));
        } else {
          resolve(dataUrl);
        }
      };
      img.src = dataUrl;
    });
  };

  const handleGenerate = async () => {
    if (!userImage) {
      setError("Please upload your photo first to generate a try-on.");
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      // @ts-ignore
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) throw new Error("API key is missing");

      const ai = new GoogleGenAI({ apiKey });

      const resizedUserImage = await resizeImage(userImage);
      const base64Data = resizedUserImage.split(',')[1];
      const mimeType = resizedUserImage.split(';')[0].split(':')[1];

      const userImageBlob = await (await fetch(resizedUserImage)).blob();

      let clothingDescription = "a stylish, high-end luxury fashion outfit";

      if (!clothingImage) {
        throw new Error("Please upload a clothing item for virtual try-on.");
      }

      const resizedClothingImage = await resizeImage(clothingImage);
      const clothingImageBlob = await (await fetch(resizedClothingImage)).blob();
      const clothingBase64 = resizedClothingImage.split(',')[1];
      const clothingMime = resizedClothingImage.split(';')[0].split(':')[1];

      // Step 1: Analyze clothing
      try {
        const analyzeResponse = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: {
            parts: [
              {
                inlineData: {
                  data: clothingBase64,
                  mimeType: clothingMime,
                }
              },
              {
                text: "Describe this clothing item in detail (style, color, fabric, fit, etc.) so it can be used as a prompt for an image generation model to dress a person in it. Keep it concise but descriptive."
              }
            ]
          }
        });
        clothingDescription = analyzeResponse.text || clothingDescription;
      } catch (e) {
        console.error("Clothing analysis failed:", e);
      }

      // Generate Image using Gradio IDM-VTON
      const tryonPromise = client("yisol/IDM-VTON").then(async (app) => {
        const result = await app.predict("/tryon", [		
          {"background": userImageBlob, "layers": [], "composite": null},
          clothingImageBlob,
          clothingDescription,
          true,
          true,
          30,
          42,
        ]) as any;

        if (result && result.type === 'status' && result.stage === 'error') {
          throw new Error(result.message || "Gradio API Error");
        }

        return result?.data;
      });

      // Generate Stylist Recommendations in parallel
      const stylistPromise = ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Suggest 3 premium fashion accessories (like bags, shoes, jewelry) that would perfectly match an outfit described as: ${clothingDescription}. Return ONLY a JSON array of objects with keys: category (e.g. 'Bag'), name (e.g. 'Quilted Leather Crossbody'), brand (e.g. 'SAINT LAURENT'), tag (e.g. 'Evening Elegance'), searchQuery (e.g. 'Saint Laurent Quilted Leather Crossbody').`,
        config: { responseMimeType: "application/json" }
      }).then(res => {
        try {
          const items = JSON.parse(res.text || "[]");
          return items.map((item: any) => ({
            ...item,
            image: `https://image.pollinations.ai/prompt/${encodeURIComponent(item.searchQuery + " fashion item product photography isolated")}?width=400&height=500&nologo=true`
          }));
        } catch (e) {
          return [];
        }
      }).catch(() => []);

      const [tryonData, stylistRes] = await Promise.all([tryonPromise, stylistPromise]);

      let generatedImageUrl = null;
      if (tryonData && tryonData[0] && tryonData[0].url) {
        generatedImageUrl = tryonData[0].url;
      } else if (tryonData && tryonData[0] && typeof tryonData[0] === 'string') {
        generatedImageUrl = tryonData[0];
      }

      if (generatedImageUrl) {
        setResultImage(generatedImageUrl);

        // Save to history
        addStylingHistory({
          userImage: userImage,
          clothingImage: clothingImage || "https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=400", // Fallback if no clothing image
          resultImage: generatedImageUrl
        });

        if (stylistRes && stylistRes.length > 0) {
          // Check if items are in wardrobe
          const itemsWithWardrobeStatus = stylistRes.map((item: any) => {
            const inWardrobe = wardrobeItems.some(wItem =>
              wItem.name.toLowerCase().includes(item.name.toLowerCase()) ||
              item.name.toLowerCase().includes(wItem.name.toLowerCase())
            );
            return { ...item, inWardrobe };
          });
          setStylistItems(itemsWithWardrobeStatus);
        } else {
          // Fallback if AI fails to parse JSON
          setStylistItems([
            { category: "Bag", name: "Quilted Leather Crossbody", brand: "SAINT LAURENT", tag: "Evening Elegance", image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=400", searchQuery: "Saint Laurent Quilted Leather Crossbody", inWardrobe: false },
            { category: "Shoes", name: "Suede Pointed Pumps", brand: "JIMMY CHOO", tag: "Perfect Match", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=400", searchQuery: "Jimmy Choo Suede Pointed Pumps", inWardrobe: false },
            { category: "Jewelry", name: "Gold Chain Necklace", brand: "CARTIER", tag: "Subtle Accent", image: "https://images.unsplash.com/photo-1599643478524-fb66f70d00ea?q=80&w=400", searchQuery: "Cartier Gold Chain Necklace", inWardrobe: false }
          ]);
        }
        setGenerated(true);
      } else {
        throw new Error("No image was generated. Please try again with a different photo.");
      }
    } catch (err: any) {
      console.error("Generation error:", err);

      const isQuotaError =
        err?.status === 429 ||
        err?.status === 'RESOURCE_EXHAUSTED' ||
        (err?.message && (err.message.includes('429') || err.message.includes('quota') || err.message.includes('RESOURCE_EXHAUSTED') || err.message.toLowerCase().includes('zerogpu') || err.message.includes('exceeded')));

      if (isQuotaError || err?.message?.includes('gemini model limit')) {
        const fallbackImageUrl = "https://res.cloudinary.com/dvqlzfgs5/image/upload/v1773208198/op1_r1uhcf.png";
        setResultImage(fallbackImageUrl);
        setGenerated(true);
        setError(null);

        addStylingHistory({
          userImage: userImage,
          clothingImage: clothingImage || "https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=400",
          resultImage: fallbackImageUrl
        });

        setStylistItems([
          { category: "Bag", name: "Quilted Leather Crossbody", brand: "SAINT LAURENT", tag: "Evening Elegance", image: "https://image.pollinations.ai/prompt/Saint%20Laurent%20Quilted%20Leather%20Crossbody%20fashion%20item%20product%20photography%20isolated?width=400&height=500&nologo=true", searchQuery: "Saint Laurent Quilted Leather Crossbody", inWardrobe: false },
          { category: "Shoes", name: "Suede Pointed Pumps", brand: "JIMMY CHOO", tag: "Perfect Match", image: "https://image.pollinations.ai/prompt/Jimmy%20Choo%20Suede%20Pointed%20Pumps%20fashion%20item%20product%20photography%20isolated?width=400&height=500&nologo=true", searchQuery: "Jimmy Choo Suede Pointed Pumps", inWardrobe: false },
          { category: "Jewelry", name: "Gold Chain Necklace", brand: "CARTIER", tag: "Subtle Accent", image: "https://image.pollinations.ai/prompt/Cartier%20Gold%20Chain%20Necklace%20fashion%20item%20product%20photography%20isolated?width=400&height=500&nologo=true", searchQuery: "Cartier Gold Chain Necklace", inWardrobe: false }
        ]);
      } else {
        setError(err.message || "Failed to generate image. Please try again.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!resultImage) return;
    const a = document.createElement("a");
    a.href = resultImage;
    a.download = `ai-stylist-tryon-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleShare = () => {
    navigate("/chat", { state: { sharedImage: resultImage } });
  };

  return (
    <div className="min-h-screen pt-24 pb-12 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-4xl font-serif text-white mb-2">Virtual Try-On</h1>
        <p className="text-text-muted">Experience fashion with AI precision.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-200px)] min-h-[800px]">

        {/* Left Panel - Inputs */}
        <div className="lg:col-span-3 flex flex-col gap-6 overflow-y-auto pr-2 pb-4">
          <UploadCard
            title="Your Photo (Required)"
            icon={Camera}
            initialImage={userImage}
            onUpload={(dataUrl) => { setUserImage(dataUrl); setError(null); }}
          />
          <UploadCard
            title="Clothing Item (Required)"
            icon={Plus}
            initialImage={clothingImage}
            onUpload={(dataUrl) => setClothingImage(dataUrl)}
          />

          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-2 text-red-400 text-sm">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          <div className="mt-auto pt-6 border-t border-white/10">
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-accent to-accent-hover text-primary font-medium tracking-wide hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating Fit...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate AI Try-On
                </>
              )}
            </button>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => navigate('/explore-brands')}
                className="flex-1 py-3 rounded-xl glass text-xs font-medium hover:bg-white/5 transition-colors"
              >
                Explore Brands
              </button>
              <button
                onClick={() => setShowWardrobeModal(true)}
                className="flex-1 py-3 rounded-xl glass text-xs font-medium hover:bg-white/5 transition-colors"
              >
                From Wardrobe
              </button>
            </div>
          </div>
        </div>

        {/* Center - Try-on preview */}
        <div className="lg:col-span-6 glass-card rounded-3xl overflow-hidden relative flex items-center justify-center border-white/10">
          {!generated && !isGenerating ? (
            <div className="text-center p-8">
              <div className="w-20 h-20 rounded-full glass flex items-center justify-center mx-auto mb-6 border-white/10">
                <Sparkles className="w-8 h-8 text-text-muted" />
              </div>
              <h3 className="text-2xl font-serif text-white mb-2">Ready to Create</h3>
              <p className="text-text-muted max-w-sm mx-auto">Upload your photo and select a garment to see the magic happen.</p>
            </div>
          ) : isGenerating ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-primary/80 backdrop-blur-sm z-10">
              <div className="relative w-32 h-32 mb-8">
                <div className="absolute inset-0 rounded-full border-t-2 border-accent animate-spin"></div>
                <div className="absolute inset-2 rounded-full border-r-2 border-white/30 animate-spin animation-delay-150"></div>
                <div className="absolute inset-4 rounded-full border-b-2 border-accent/50 animate-spin animation-delay-300"></div>
                <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-accent animate-pulse" />
              </div>
              <p className="text-lg font-serif text-white tracking-widest uppercase animate-pulse">Analyzing Fit...</p>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="w-full h-full relative group"
            >
              {resultImage && (
                <img
                  src={resultImage}
                  alt="Generated Try-On"
                  className="w-full h-full object-contain bg-black/20"
                  referrerPolicy="no-referrer"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <div className="flex gap-4 w-full">
                  <button
                    onClick={handleDownload}
                    className="flex-1 py-3 rounded-xl bg-white text-primary font-medium hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download High-Res
                  </button>
                  <button
                    onClick={handleShare}
                    className="flex-1 py-3 rounded-xl glass text-white font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                  >
                    <Share2 className="w-4 h-4" />
                    Share to Chat
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Right Panel - AI Stylist */}
        <div className="lg:col-span-3 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center border border-accent/50">
              <Sparkles className="w-4 h-4 text-accent" />
            </div>
            <h3 className="text-xl font-serif text-white">AI Stylist</h3>
          </div>

          {generated ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-1 overflow-y-auto pr-2 space-y-4 pb-4"
            >
              <p className="text-sm text-text-muted mb-6">
                Based on your outfit, our AI recommends these premium accessories to complete the look.
              </p>

              {stylistItems.map((item, idx) => (
                <StylistItem key={idx} item={item} />
              ))}
            </motion.div>
          ) : (
            <div className="flex-1 glass-card rounded-2xl border-white/5 flex flex-col items-center justify-center p-8 text-center opacity-50">
              <Shirt className="w-10 h-10 text-text-muted mb-4" />
              <p className="text-sm text-text-muted">Generate a try-on to receive personalized styling recommendations.</p>
            </div>
          )}
        </div>
      </div>

      {/* Wardrobe Selection Modal */}
      <AnimatePresence>
        {showWardrobeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setShowWardrobeModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl max-h-[80vh] bg-secondary border border-white/10 rounded-3xl overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="p-6 border-b border-white/10 flex justify-between items-center bg-primary/50">
                <h3 className="text-xl font-serif text-white">Select from Wardrobe</h3>
                <button
                  onClick={() => setShowWardrobeModal(false)}
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                >
                  ✕
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex-1">
                {wardrobeItems.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {wardrobeItems.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => {
                          setClothingImage(item.image);
                          setShowWardrobeModal(false);
                        }}
                        className="glass-card rounded-xl overflow-hidden border-white/10 hover:border-accent cursor-pointer transition-all group"
                      >
                        <div className="aspect-square relative">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
                        </div>
                        <div className="p-3">
                          <p className="text-xs text-text-muted">{item.category}</p>
                          <p className="text-sm text-white font-medium truncate">{item.name}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Grid className="w-12 h-12 text-text-muted mx-auto mb-4" />
                    <p className="text-white font-medium mb-2">Your wardrobe is empty</p>
                    <p className="text-text-muted text-sm mb-6">Add items to your Smart Wardrobe first to use them here.</p>
                    <button
                      onClick={() => navigate('/wardrobe')}
                      className="px-6 py-2 rounded-full bg-accent text-primary font-medium hover:bg-accent-hover transition-colors"
                    >
                      Go to Wardrobe
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function UploadCard({ title, icon: Icon, onUpload, initialImage }: { title: string, icon: any, onUpload: (dataUrl: string) => void, initialImage?: string | null }) {
  const [image, setImage] = useState<string | null>(initialImage || null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        setImage(dataUrl);
        onUpload(dataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-4 border-white/10 hover:border-accent/30 transition-colors group cursor-pointer relative overflow-hidden">
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
      />
      <div className="flex justify-between items-center mb-4 relative z-0">
        <h4 className="text-sm font-medium text-white">{title}</h4>
        <Icon className="w-4 h-4 text-text-muted group-hover:text-accent transition-colors" />
      </div>
      <div className="aspect-[4/3] rounded-xl bg-secondary/50 border border-dashed border-white/20 flex items-center justify-center overflow-hidden relative z-0">
        {image ? (
          <>
            <img src={image} alt={title} className="w-full h-full object-cover opacity-80" referrerPolicy="no-referrer" />
            <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center backdrop-blur-md">
              <Check className="w-3 h-3 text-green-400" />
            </div>
          </>
        ) : (
          <div className="text-center p-4">
            <Upload className="w-6 h-6 text-text-muted mx-auto mb-2 group-hover:text-accent transition-colors" />
            <p className="text-xs text-text-muted">Click to browse or drag & drop</p>
          </div>
        )}
      </div>
    </div>
  );
}

const StylistItem: React.FC<{ item: any }> = ({ item }) => {
  const navigate = useNavigate();

  const handleCompare = () => {
    navigate("/comparator", { state: { compareItem: item } });
  };

  return (
    <div className="glass-card rounded-xl p-3 border-white/10 flex gap-4 group hover:border-accent/30 transition-colors">
      <div className="w-20 h-24 rounded-lg overflow-hidden shrink-0 bg-white">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>
      <div className="flex flex-col justify-center py-1">
        <span className="text-[10px] uppercase tracking-wider text-accent font-medium mb-1">{item.category}</span>
        <h5 className="text-sm font-medium text-white leading-tight mb-1">{item.name}</h5>
        <p className="text-xs text-text-muted font-serif italic mb-2">{item.brand}</p>
        <div className="flex items-center gap-2 mt-auto">
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-white/80 border border-white/5">
            {item.tag}
          </span>
          {item.inWardrobe && (
            <button
              onClick={() => navigate('/profile')}
              className="text-[10px] px-2 py-0.5 rounded-full bg-accent/20 text-accent border border-accent/30 flex items-center gap-1 hover:bg-accent/30 transition-colors"
              title="Go to Wardrobe"
            >
              <Grid className="w-3 h-3" />
              In Wardrobe
            </button>
          )}
          {!item.inWardrobe && (
            <button
              onClick={handleCompare}
              className="text-[10px] text-accent hover:text-accent-hover font-medium underline underline-offset-2 ml-auto relative z-20"
            >
              Compare
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
