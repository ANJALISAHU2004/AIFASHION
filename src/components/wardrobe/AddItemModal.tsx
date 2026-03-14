import React, { useState, useRef } from "react";
import { X, Upload, Sparkles, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GoogleGenAI } from "@google/genai";
import { WardrobeItem } from "./WardrobeCard";

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddItems: (items: Omit<WardrobeItem, "id">[]) => void;
}

export const AddItemModal: React.FC<AddItemModalProps> = ({ isOpen, onClose, onAddItems }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzedItems, setAnalyzedItems] = useState<Omit<WardrobeItem, "id">[] | null>(null);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      setUploadedImage(base64String);
      analyzeImage(base64String);
    };
    reader.readAsDataURL(file);
  };

  const cropImage = async (base64Image: string, box2d: [number, number, number, number]): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve(base64Image);
            return;
          }

          const [ymin, xmin, ymax, xmax] = box2d;
          
          // Convert normalized coordinates (0-1000) to pixels
          const sx = (xmin / 1000) * img.width;
          const sy = (ymin / 1000) * img.height;
          const sw = ((xmax - xmin) / 1000) * img.width;
          const sh = ((ymax - ymin) / 1000) * img.height;

          const finalW = Math.max(1, sw);
          const finalH = Math.max(1, sh);

          canvas.width = finalW;
          canvas.height = finalH;

          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, finalW, finalH);
          resolve(canvas.toDataURL("image/jpeg", 0.9));
        } catch (e) {
          console.error("Cropping error:", e);
          resolve(base64Image);
        }
      };
      img.onerror = () => resolve(base64Image);
      img.src = base64Image;
    });
  };

  const analyzeImage = async (base64Image: string) => {
    setIsAnalyzing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const base64Data = base64Image.split(",")[1];
      const mimeType = base64Image.split(";")[0].split(":")[1];

      const prompt = `Analyze this image of clothing/outfit. Identify each distinct item (e.g., top, pants, shoes, accessories). 
      For each item, provide:
      - category: Must be exactly one of ["Tops", "Bottoms", "Dresses", "Shoes", "Watches", "Jewelry", "Bags", "Accessories"]
      - name: A descriptive name
      - brand: If identifiable, else "Generic"
      - color: The primary color
      - description: A short description
      - box_2d: A bounding box for the item in the format [ymin, xmin, ymax, xmax] where values are integers between 0 and 1000.
      
      Return ONLY a valid JSON array of these items. Do not include markdown formatting like \`\`\`json.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: {
          parts: [
            { inlineData: { data: base64Data, mimeType } },
            { text: prompt }
          ]
        },
        config: {
          responseMimeType: "application/json",
        }
      });

      const text = response.text;
      if (text) {
        // Clean up markdown formatting if present
        const jsonStr = text.replace(/```json\n?|\n?```/g, '').trim();
        let parsedItems = JSON.parse(jsonStr);
        
        // Ensure we have an array
        if (!Array.isArray(parsedItems)) {
          if (parsedItems.items && Array.isArray(parsedItems.items)) {
            parsedItems = parsedItems.items;
          } else {
            parsedItems = [parsedItems];
          }
        }
        
        const itemsWithImage = await Promise.all(parsedItems.map(async (item: any) => {
          let croppedImage = base64Image;
          const box = item.box_2d || item.box2d;
          if (box && Array.isArray(box) && box.length === 4) {
            croppedImage = await cropImage(base64Image, box as [number, number, number, number]);
          }
          
          // Ensure category is valid
          const validCategories = ["Tops", "Bottoms", "Dresses", "Shoes", "Watches", "Jewelry", "Bags", "Accessories"];
          const category = validCategories.includes(item.category) ? item.category : "Accessories";

          return {
            category,
            name: item.name || "Unknown Item",
            brand: item.brand || "Generic",
            color: item.color || "Unknown",
            description: item.description || "",
            image: croppedImage
          };
        }));
        
        setAnalyzedItems(itemsWithImage);
      }
    } catch (error) {
      console.error("Analysis failed:", error);
      setAnalyzedItems([{
        name: "Uploaded Item",
        category: "Tops",
        brand: "Generic",
        color: "Unknown",
        description: "Could not analyze image.",
        image: base64Image
      }]);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSave = () => {
    if (analyzedItems) {
      onAddItems(analyzedItems);
      handleClose();
    }
  };

  const handleClose = () => {
    setAnalyzedItems(null);
    setUploadedImage(null);
    setIsAnalyzing(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/80 backdrop-blur-md"
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="w-full max-w-3xl glass-card rounded-3xl overflow-hidden border-white/10 relative max-h-[90vh] flex flex-col"
          >
            <button 
              onClick={handleClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-text-muted hover:text-white hover:bg-white/10 transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>

            {!uploadedImage ? (
              <div className="p-16 flex flex-col items-center justify-center text-center min-h-[400px]">
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-32 h-32 rounded-full border-2 border-dashed border-white/20 flex flex-col items-center justify-center cursor-pointer hover:border-accent hover:bg-white/5 transition-all mb-6 group"
                >
                  <Upload className="w-8 h-8 text-text-muted group-hover:text-accent mb-2" />
                  <span className="text-xs text-text-muted group-hover:text-white">Upload Photo</span>
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*"
                  onChange={handleFileChange}
                />
                <h3 className="text-2xl font-serif text-white mb-2">Add to Wardrobe</h3>
                <p className="text-text-muted max-w-sm">Upload a photo of your outfit or item. Our AI will automatically categorize and separate the pieces.</p>
              </div>
            ) : isAnalyzing ? (
              <div className="p-16 flex flex-col items-center justify-center text-center min-h-[400px]">
                <div className="relative w-24 h-24 mb-8">
                  <div className="absolute inset-0 rounded-full border-t-2 border-accent animate-spin"></div>
                  <div className="absolute inset-2 rounded-full border-r-2 border-white/30 animate-spin animation-delay-150"></div>
                  <Sparkles className="absolute inset-0 m-auto w-8 h-8 text-accent animate-pulse" />
                </div>
                <h3 className="text-2xl font-serif text-white mb-2">AI is analyzing your item...</h3>
                <p className="text-text-muted max-w-sm">Detecting categories, generating tags, and separating pieces.</p>
              </div>
            ) : analyzedItems ? (
              <div className="flex flex-col h-full overflow-hidden">
                <div className="p-6 border-b border-white/10 flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                  <h2 className="text-2xl font-serif text-white">Analysis Complete</h2>
                </div>
                
                <div className="flex-1 overflow-y-auto p-6">
                  <p className="text-text-muted mb-6">We found {analyzedItems.length} item{analyzedItems.length !== 1 ? 's' : ''} in your photo.</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {analyzedItems.map((item, idx) => (
                      <div key={idx} className="glass rounded-xl p-4 border border-white/10 flex gap-4">
                        <div className="w-20 h-24 rounded-lg overflow-hidden shrink-0 bg-white">
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                        </div>
                        <div className="flex flex-col justify-center">
                          <span className="text-[10px] uppercase tracking-wider text-accent font-medium mb-1">{item.category}</span>
                          <h5 className="text-sm font-medium text-white leading-tight mb-1">{item.name}</h5>
                          <p className="text-xs text-text-muted font-serif italic mb-2">{item.brand}</p>
                          <p className="text-xs text-text-muted line-clamp-2">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="p-6 border-t border-white/10 bg-primary/50">
                  <button 
                    onClick={handleSave}
                    className="w-full py-4 rounded-xl bg-white text-primary font-medium hover:bg-gray-200 transition-colors"
                  >
                    Save to Wardrobe
                  </button>
                </div>
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
