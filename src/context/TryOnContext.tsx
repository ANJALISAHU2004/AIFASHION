import React, { createContext, useState, useContext } from 'react';

export type StylistItemType = {
  category: string;
  name: string;
  brand: string;
  tag: string;
  image: string;
  searchQuery: string;
  inWardrobe?: boolean;
};

interface TryOnState {
  userImage: string | null;
  setUserImage: (val: string | null) => void;
  clothingImage: string | null;
  setClothingImage: (val: string | null) => void;
  resultImage: string | null;
  setResultImage: (val: string | null) => void;
  isGenerating: boolean;
  setIsGenerating: (val: boolean) => void;
  generated: boolean;
  setGenerated: (val: boolean) => void;
  error: string | null;
  setError: (val: string | null) => void;
  stylistItems: StylistItemType[];
  setStylistItems: (val: StylistItemType[]) => void;
}

const TryOnContext = createContext<TryOnState | undefined>(undefined);

export const TryOnProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [userImage, setUserImage] = useState<string | null>(null);
  const [clothingImage, setClothingImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stylistItems, setStylistItems] = useState<StylistItemType[]>([]);

  return (
    <TryOnContext.Provider value={{
      userImage, setUserImage, clothingImage, setClothingImage,
      resultImage, setResultImage, isGenerating, setIsGenerating,
      generated, setGenerated, error, setError,
      stylistItems, setStylistItems
    }}>
      {children}
    </TryOnContext.Provider>
  );
};

export const useTryOn = () => {
  const context = useContext(TryOnContext);
  if (!context) throw new Error("useTryOn must be used within TryOnProvider");
  return context;
};
