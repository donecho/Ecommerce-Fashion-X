export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
   rating: number;     // ⭐ ADD
  reviews: number; 
}

export const products: Product[] = [
  {
    id: 1,
    name: "Premium Sneakers",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop",
     rating: 4.5,
    reviews: 120,
      
  },
  {
    id: 2,
    name: "Luxury Watch",
    price: 250,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop",
     rating: 4.5,
    reviews: 120,
  },
  {
    id: 3,
    name: "Premium Sneakers",
    price: 120,
    image:
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop",
     rating: 1.5,
    reviews: 10,
  },
  {
    id: 4,
    name: "Luxury Watch",
    price: 250,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop", 
      rating: 5.5,
    reviews: 110,
  },
   {
    id: 5,
    name: "Luxury Watch",
    price: 250,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop", 
      rating: 5.5,
    reviews: 110,
  },
   {
    id: 6,
    name: "Luxury Watch",
    price: 250,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop", 
      rating: 5.5,
    reviews: 110,
  },
   {
    id: 7,
    name: "Luxury Watch",
    price: 250,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop", 
      rating: 5.5,
    reviews: 110,
  },
];
