import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

interface RatingContextType {
  ratings: Record<number, number>;
  rateProduct: (id: number, value: number) => void;
}

const RatingContext = createContext<RatingContextType | undefined>(undefined);

export function RatingProvider({ children }: { children: ReactNode }) {
  const [ratings, setRatings] = useState<Record<number, number>>(() => {
    const saved = localStorage.getItem("ratings");
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem("ratings", JSON.stringify(ratings));
  }, [ratings]);

  const rateProduct = (id: number, value: number) => {
    setRatings(prev => ({ ...prev, [id]: value }));
  };

  return (
    <RatingContext.Provider value={{ ratings, rateProduct }}>
      {children}
    </RatingContext.Provider>
  );
}

export const useRating = () => {
  const context = useContext(RatingContext);
  if (!context) {
    throw new Error("useRating must be used inside RatingProvider");
  }
  return context;
};
